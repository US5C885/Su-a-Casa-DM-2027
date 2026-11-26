BEGIN;

CREATE TABLE IF NOT EXISTS activities (
  id TEXT PRIMARY KEY,
  name_es TEXT NOT NULL,
  name_pt TEXT NOT NULL,
  name_en TEXT NOT NULL,
  spoken_languages TEXT[] NOT NULL DEFAULT ARRAY['PT', 'ES'],
  sort_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS activity_slots (
  id TEXT PRIMARY KEY,
  activity_id TEXT NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
  start_time VARCHAR(5) NOT NULL CHECK (start_time ~ '^[0-2][0-9]:[0-5][0-9]$'),
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  UNIQUE (activity_id, start_time)
);

CREATE TABLE IF NOT EXISTS registrations (
  id UUID PRIMARY KEY,
  slot_id TEXT NOT NULL REFERENCES activity_slots(id) ON DELETE RESTRICT,
  slot_time VARCHAR(5) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  name_key VARCHAR(120) NOT NULL,
  device_id VARCHAR(80),
  cancel_token_hash CHAR(64) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  cancelled_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX IF NOT EXISTS registrations_person_time_active
  ON registrations (name_key, slot_time)
  WHERE cancelled_at IS NULL;

CREATE INDEX IF NOT EXISTS registrations_slot_active
  ON registrations (slot_id)
  WHERE cancelled_at IS NULL;

INSERT INTO activities (id, name_es, name_pt, name_en, spoken_languages, sort_order) VALUES
  ('treino-funcional', 'Entrenamiento funcional', 'Treino Funcional', 'Functional Training', ARRAY['PT','ES'], 1),
  ('workshop-coquetelaria', 'Taller de coctelería', 'Workshop - Coquetelaria', 'Mixology Workshop', ARRAY['PT','ES'], 2),
  ('consultoria-imagem', 'Consultoría de imagen personal', 'Consultoria de Imagem Pessoal', 'Personal Image Consulting', ARRAY['PT','ES'], 3),
  ('workshop-geleia', 'Taller de mermeladas', 'Workshop - Geléia', 'Jam Workshop', ARRAY['PT','ES'], 4),
  ('spa-dos-pes', 'Spa de pies', 'Spa dos Pés', 'Foot Spa', ARRAY['PT','ES'], 5)
ON CONFLICT (id) DO UPDATE SET
  name_es = EXCLUDED.name_es,
  name_pt = EXCLUDED.name_pt,
  name_en = EXCLUDED.name_en,
  spoken_languages = EXCLUDED.spoken_languages,
  sort_order = EXCLUDED.sort_order;

INSERT INTO activity_slots (id, activity_id, start_time, capacity) VALUES
  ('treino-funcional-0800', 'treino-funcional', '08:00', 20),
  ('treino-funcional-0900', 'treino-funcional', '09:00', 20),
  ('treino-funcional-1000', 'treino-funcional', '10:00', 20),
  ('treino-funcional-1100', 'treino-funcional', '11:00', 20),
  ('workshop-coquetelaria-0900', 'workshop-coquetelaria', '09:00', 20),
  ('workshop-coquetelaria-1100', 'workshop-coquetelaria', '11:00', 20),
  ('consultoria-imagem-0800', 'consultoria-imagem', '08:00', 10),
  ('consultoria-imagem-0900', 'consultoria-imagem', '09:00', 10),
  ('consultoria-imagem-1000', 'consultoria-imagem', '10:00', 10),
  ('consultoria-imagem-1100', 'consultoria-imagem', '11:00', 10),
  ('workshop-geleia-0900', 'workshop-geleia', '09:00', 10),
  ('workshop-geleia-1100', 'workshop-geleia', '11:00', 10),
  ('spa-dos-pes-0800', 'spa-dos-pes', '08:00', 15),
  ('spa-dos-pes-0900', 'spa-dos-pes', '09:00', 15),
  ('spa-dos-pes-1000', 'spa-dos-pes', '10:00', 15),
  ('spa-dos-pes-1100', 'spa-dos-pes', '11:00', 15)
ON CONFLICT (id) DO UPDATE SET capacity = EXCLUDED.capacity;

COMMIT;
