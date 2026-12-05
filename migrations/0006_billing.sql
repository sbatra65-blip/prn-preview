-- LabelDesk Pro billing: per-user yearly seats, Razorpay payments, GST invoices, credit from printer-box codes.
-- Run once on pic2label-leads:  npx wrangler d1 execute pic2label-leads --remote --file migrations/0006_billing.sql
ALTER TABLE companies ADD COLUMN state TEXT;                 -- 2-digit GST state code for place of supply (from GSTIN when there is one)
ALTER TABLE companies ADD COLUMN address TEXT;               -- billing address printed on invoices
ALTER TABLE companies ADD COLUMN credit INTEGER DEFAULT 0;   -- paise, before GST, taken off the next payment
ALTER TABLE companies ADD COLUMN erp_systems INTEGER DEFAULT 0; -- ERP add-on: SAP / Oracle / other ERP systems paid for, renewed with Pro
CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY, company_id TEXT NOT NULL, user_id TEXT, kind TEXT NOT NULL,  -- new | seats | renew | erp | setup
  seats INTEGER NOT NULL, erp INTEGER DEFAULT 0, days INTEGER, label TEXT, lines TEXT, gross INTEGER NOT NULL, credit_used INTEGER DEFAULT 0, taxable INTEGER NOT NULL,
  cgst INTEGER DEFAULT 0, sgst INTEGER DEFAULT 0, igst INTEGER DEFAULT 0, total INTEGER NOT NULL,
  state TEXT, gstin TEXT, bill_name TEXT, address TEXT,
  method TEXT NOT NULL,                                       -- razorpay | bank | admin
  status TEXT NOT NULL DEFAULT 'created',                     -- created | paid | failed
  rzp_order TEXT, rzp_payment TEXT, ref TEXT,
  valid_from TEXT, valid_until TEXT, invoice_no TEXT,
  created TEXT DEFAULT (datetime('now')), paid_at TEXT);
CREATE INDEX IF NOT EXISTS payments_co ON payments(company_id, created);
CREATE UNIQUE INDEX IF NOT EXISTS payments_order ON payments(rzp_order);
CREATE UNIQUE INDEX IF NOT EXISTS payments_invoice ON payments(invoice_no);
CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0);
