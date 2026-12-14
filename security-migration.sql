-- Safe to run repeatedly on an existing MARKER database.
CREATE TABLE IF NOT EXISTS limits(k TEXT PRIMARY KEY,hits INTEGER NOT NULL,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, role TEXT NOT NULL CHECK(role IN ('admin')), expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires);
CREATE INDEX IF NOT EXISTS limits_expiry ON limits(expires);
