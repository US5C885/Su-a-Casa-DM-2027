import { createHash } from 'node:crypto';
import { pool } from './shared/db.js';
import { json, preflight } from './shared/http.js';

const hashToken = (token) => createHash('sha256').update(token).digest('hex');

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') return preflight;
  if (event.httpMethod !== 'POST') return json(405, { code: 'METHOD_NOT_ALLOWED' });

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { return json(400, { code: 'INVALID_REQUEST' }); }
  if (typeof body.id !== 'string' || typeof body.cancelToken !== 'string') {
    return json(400, { code: 'INVALID_REQUEST' });
  }

  try {
    const result = await pool.query(`
      UPDATE registrations SET cancelled_at = NOW()
      WHERE id = $1 AND cancel_token_hash = $2 AND cancelled_at IS NULL
      RETURNING id
    `, [body.id, hashToken(body.cancelToken)]);
    if (result.rowCount === 0) return json(404, { code: 'REGISTRATION_NOT_FOUND' });
    return json(200, { ok: true });
  } catch (error) {
    console.error('cancellation_error', error);
    return json(500, { code: 'DATABASE_UNAVAILABLE' });
  }
}
