import { pool } from './shared/db.js';
import { json, preflight } from './shared/http.js';

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') return preflight;
  if (event.httpMethod !== 'GET') return json(405, { code: 'METHOD_NOT_ALLOWED' });

  try {
    const result = await pool.query(`
      SELECT a.id AS activity_id, a.name_es, a.name_pt, a.name_en,
             a.spoken_languages, s.id AS slot_id, s.start_time, s.capacity,
             COUNT(r.id)::int AS registered
      FROM activities a
      JOIN activity_slots s ON s.activity_id = a.id
      LEFT JOIN registrations r ON r.slot_id = s.id AND r.cancelled_at IS NULL
      GROUP BY a.id, a.name_es, a.name_pt, a.name_en, a.spoken_languages,
               a.sort_order, s.id, s.start_time, s.capacity
      ORDER BY a.sort_order, s.start_time
    `);

    const activities = new Map();
    for (const row of result.rows) {
      if (!activities.has(row.activity_id)) {
        activities.set(row.activity_id, {
          id: row.activity_id,
          name: { es: row.name_es, pt: row.name_pt, en: row.name_en },
          spokenLanguages: row.spoken_languages,
          slots: [],
        });
      }
      const remaining = Math.max(0, row.capacity - row.registered);
      activities.get(row.activity_id).slots.push({
        id: row.slot_id,
        startTime: row.start_time,
        capacity: row.capacity,
        registered: row.registered,
        remaining,
        isFull: remaining === 0,
      });
    }
    return json(200, { activities: [...activities.values()] });
  } catch (error) {
    console.error('activities_error', error);
    return json(500, { code: 'DATABASE_UNAVAILABLE' });
  }
}
