BEGIN;

-- Keep the legacy column nullable for older clients during rollout, but
-- immediately remove every plaintext credential from the public profile table.
-- Supabase Auth remains the only password store and verifier.
ALTER TABLE public.accounts
  ALTER COLUMN password DROP NOT NULL;

UPDATE public.accounts
SET password = NULL
WHERE password IS NOT NULL;

COMMENT ON COLUMN public.accounts.password IS
  'Deprecated. Must remain NULL; credentials are managed by Supabase Auth.';

COMMIT;
