CREATE TABLE IF NOT EXISTS concepts (
  id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('frame', 'weapon')),
  item_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (kind, id)
);

CREATE INDEX IF NOT EXISTS concepts_kind_created_at
  ON concepts (kind, created_at, id);
