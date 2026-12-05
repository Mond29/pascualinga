-- Roll back the database constraint that blocked the legacy OTP registration flow.
-- Keep the column nullable because the password-hardening migration cleared existing values.
ALTER TABLE public.accounts
  DROP CONSTRAINT IF EXISTS accounts_password_must_remain_null;
