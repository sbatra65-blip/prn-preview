# Switching on LabelDesk Pro licensing

Licensing is built and deployed but **off** until the steps below are done. While it is off, LabelDesk works exactly as before (everything free, old licence keys still work).

## 1. Accounts must be on
- Cloudflare → Workers → **prn-preview** → Settings → Variables and secrets.
- Secret **DESIGN_KEY**: a long random value (keep a copy offline). **Never change it once set**: it seals cloud designs, two-step secrets and the licence passes.
- Secret **ADMIN_KEY**: a long random value. Used at https://labeldesk.app/admin.html.

## 2. Database
Run once (from the repo folder, signed in to Cloudflare):

```
npx wrangler d1 execute pic2label-leads --remote --file migrations/0006_billing.sql
```

## 3. Razorpay
1. Razorpay Dashboard → Account & Settings → **API keys** → generate (Test mode first, then Live).
2. Add to the Worker as **secrets**: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`.
3. Razorpay → **Webhooks** → Add:
   - URL: `https://labeldesk.app/api/billing/webhook`
   - Events: `payment.captured`, `order.paid`, `payment.failed`
   - Secret: a random value; add the same value to the Worker as secret `RAZORPAY_WEBHOOK_SECRET`.

Never paste these keys into a chat, an email or a file in the repo.

## 4. Seller details for invoices (Worker variables, not secrets)
- `SELLER_NAME` = Infinite Solutions
- `SELLER_GSTIN` = your GSTIN
- `SELLER_STATE` = 07 (Delhi)
- `SELLER_ADDRESS` = full address as on the GST registration

## 5. Turn it on
Worker variable **`LICENSING` = `on`**.

From then on:
- Pro features need Pro (or the 14-day trial a new company gets).
- Free companies keep their designs; Pro features show "part of LabelDesk Pro".
- Each user can be signed in on 3 devices.

Turn it off again by removing the variable; nothing is lost.

## 6. Test before customers
1. With Razorpay **Test** keys: create a company, Buy Pro for 1 user, pay with Razorpay's test UPI/card, check the invoice.
2. Add a user, check the part-year price.
3. Admin page → make a Pro code (12 months, 1 user) → redeem it.
4. Admin page → **Record a bank transfer** for a test company.
5. Switch to **Live** keys.

## What is where
| Thing | Place |
|---|---|
| Prices, GST, grace days, trial seats | `src/auth.js` (`PRICE_PAISE` ₹6,999/user/yr, `ERP_PAISE` ₹49,999/ERP system/yr, `SETUP_PAISE` ₹25,000/system once, `GRACE_DAYS`, `TRIAL_SEATS`, `PLANS.pro`) |
| Payments, invoices, webhook, licence pass | `src/billing.js` |
| Pro locks in the app | `ldPro(...)` calls in the designer (Excel/ERP data, wristbands, print station, printer tools, Sunrise) |
| Admin: codes, bank payments, invoices | https://labeldesk.app/admin.html |
| Public pages | /pricing, /redeem |

## Visitor stats (Cloudflare Web Analytics)
1. Cloudflare → **Analytics & Logs → Web Analytics → Add a site** → `labeldesk.app` → choose the manual (JavaScript) option.
2. Copy the **token** from the snippet (32 letters and numbers after `"token":`). It is not secret.
3. Worker → Settings → Variables: add **`CF_ANALYTICS_TOKEN`** = that token.
Every page (home, guides, pricing, the app) then reports visits, with no cookies.
Also submit https://labeldesk.app/sitemap.xml in Google Search Console.

## Not built yet
- Buying inside the iPhone/iPad/Mac and Google Play apps (Apple/Google in-app purchase): needs the developer accounts and store products. The apps already pick up Pro bought on the website.
- Automatic yearly charging (Razorpay subscriptions / UPI AutoPay): renewal is a payment the owner makes, with reminders in the app.
- Reminder emails (needs an email service); reminders are in the app for now.
- A waiting list when all seats are taken: the person is told to ask the owner to add users.
