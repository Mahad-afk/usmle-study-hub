CREATE TABLE university_pilots (
  receipt_hash TEXT PRIMARY KEY,
  institution TEXT NOT NULL,
  email TEXT NOT NULL,
  cohort TEXT NOT NULL,
  source TEXT NOT NULL,
  consent_version TEXT NOT NULL,
  requested_at TEXT NOT NULL
);
