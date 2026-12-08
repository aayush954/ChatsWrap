CREATE TABLE IF NOT EXISTS schools (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  invite_code TEXT NOT NULL UNIQUE,
  owner_user_id TEXT NOT NULL,
  trial_started_at TIMESTAMPTZ,
  trial_ends_at TIMESTAMPTZ,
  billing_status TEXT NOT NULL DEFAULT 'unconfigured',
  billing_cycle TEXT CHECK (billing_cycle IN ('monthly', 'annual')),
  monthly_plan_id TEXT,
  annual_plan_id TEXT,
  monthly_price_paise INTEGER CHECK (monthly_price_paise IS NULL OR monthly_price_paise >= 100),
  annual_price_paise INTEGER CHECK (annual_price_paise IS NULL OR annual_price_paise >= 100),
  razorpay_subscription_id TEXT UNIQUE,
  razorpay_customer_id TEXT,
  subscription_classroom_count INTEGER NOT NULL DEFAULT 0 CHECK (subscription_classroom_count >= 0),
  subscription_start_at TIMESTAMPTZ,
  subscription_short_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (trial_ends_at IS NULL OR trial_started_at IS NULL OR trial_ends_at > trial_started_at)
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 40),
  email TEXT,
  phone TEXT,
  role TEXT NOT NULL CHECK (role IN ('School Admin', 'Teacher', 'Student')),
  color TEXT NOT NULL,
  avatar TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (id, school_id),
  CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique
  ON users (LOWER(email))
  WHERE email IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS users_phone_unique
  ON users (phone)
  WHERE phone IS NOT NULL;

CREATE TABLE IF NOT EXISTS school_state (
  school_id TEXT PRIMARY KEY REFERENCES schools(id) ON DELETE CASCADE,
  state JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  school_id TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  FOREIGN KEY (user_id, school_id) REFERENCES users(id, school_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS sessions_expiry_idx ON sessions (expires_at);

CREATE TABLE IF NOT EXISTS razorpay_webhook_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  subscription_id TEXT,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
