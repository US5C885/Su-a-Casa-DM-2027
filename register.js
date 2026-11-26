import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { pool } from './shared/db.js';
import { json, preflight } from './shared/http.js';
import { canonicalFullName, isValidFullName, nameKey } from './shared/validation.js';

const hashToken = (token) => createHash('sha256').update(token).digest('hex');

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') return preflight;
  if (event.httpMethod !== 'POST') return json(405, { code: 'METHOD_NOT_ALLOWED' });

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { return json(400, { code: 'INVALID_REQUEST' }); }

  const fullName = canonicalFullName(body.fullName);
  const slotId = typeof body.slotId === 'string' ? body.slotId : '';
  const deviceId = typeof body.deviceId === 'string' ? body.deviceId.slice(0, 80) : null;
  if (!isValidFullName(fullName) || !slotId) return json(400, { code: 'INVALID_REQUEST' });

  const client = await pool.connect().catch((error) => {
    console.error('db_connect_error', error);
    return null;
  });
  if (!client) return json(500, { code: 'DATABASE_UNAVAILABLE' });

  try {
    await client.query('BEGIN');
    const slotResult = await client.query(`
      SELECT s.id AS slot_id, s.start_time, s.capacity,
             a.name_es, a.name_pt, a.name_en
      FROM activity_slots s JOIN activities a ON a.id = s.activity_id
      WHERE s.id = $1 FOR UPDATE OF s
    `, [slotId]);
    const slot = slotResult.rows[0];
    if (!slot) {
      await client.query('ROLLBACK');
      return json(404, { code: 'SLOT_NOT_FOUND' });
    }

    const countResult = await client.query(`
      SELECT COUNT(*)::int AS count FROM registrations
      WHERE slot_id = $1 AND cancelled_at IS NULL
    `, [slotId]);
    if (countResult.rows[0].count >= slot.capacity) {
      await client.query('ROLLBACK');
      return json(409, { code: 'SLOT_FULL' });
    }

    const id = randomUUID();
    const cancelToken = randomBytes(32).toString('base64url');
    const createdAt = new Date().toISOString();
    await client.query(`
      INSERT INTO registrations
        (id, slot_id, slot_time, full_name, name_key, device_id, cancel_token_hash, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `, [id, slotId, slot.start_time, fullName, nameKey(fullName), deviceId, hashToken(cancelToken), createdAt]);
    await client.query('COMMIT');

    return json(201, { registration: {
      id, cancelToken, fullName, slotId, startTime: slot.start_time,
      activityName: { es: slot.name_es, pt: slot.name_pt, en: slot.name_en }, createdAt,
    }});
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    if (error?.code === '23505') return json(409, { code: 'SCHEDULE_CONFLICT' });
    console.error('registration_error', error);
    return json(500, { code: 'DATABASE_UNAVAILABLE' });
  } finally {
    client.release();
  }
}
