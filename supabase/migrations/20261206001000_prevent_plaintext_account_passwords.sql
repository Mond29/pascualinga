BEGIN;

ALTER TABLE public.accounts
  ADD CONSTRAINT accounts_password_must_remain_null
  CHECK (password IS NULL) NOT VALID;

ALTER TABLE public.accounts
  VALIDATE CONSTRAINT accounts_password_must_remain_null;

COMMIT;
