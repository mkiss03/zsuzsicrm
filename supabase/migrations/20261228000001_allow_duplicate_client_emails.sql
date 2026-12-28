-- Clients may legitimately share an email address (e.g. spouses/family
-- booking through the same inbox). Drop the uniqueness constraint so the
-- manual "new client" form no longer rejects these as errors.
--
-- The plain (non-unique) idx_clients_email index stays, so lookups by email
-- (admin search, booking-form client matching) are still fast.
DROP INDEX IF EXISTS idx_clients_email_unique;
