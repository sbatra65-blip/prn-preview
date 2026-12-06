// LabelDesk Pro licensing: ₹6,999 + GST per user (seat) per year, paid on the website through Razorpay
// or by bank transfer, plus printer-box codes (see auth.js /api/company/redeem).
//
// - The server is the only source of truth. A company's plan, seats and end date change only when a payment
//   Razorpay has signed arrives (checkout callback or webhook, whichever comes first; the second does nothing),
//   or when the owner of LabelDesk records a bank payment with the ADMIN_KEY.
// - Seats added mid-year are charged for the days left, so every seat renews on the same date.
// - After the end date a paid plan keeps working for GRACE_DAYS ("grace"), then the company is on Free.
//   Nothing is deleted.
// - Apps get a pass signed with Ed25519 (key derived from DESIGN_KEY) that says which plan the company is on and
//   until when (at most 30 days ahead), so the Windows app and the offline phone copy know their plan offline.
//
// Secrets / variables: LICENSING = "on" switches licensing on (until then everything works as before).
// RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET (secrets). SELLER_NAME, SELLER_GSTIN,
// SELLER_STATE (2-digit code, default 07 Delhi), SELLER_ADDRESS (variables) for invoices.

import { J, session, isAdmin, audit, limited, companyInfo, planOf, PRICE_PAISE, ERP_PAISE, SETUP_PAISE, GRACE_DAYS, today, addMonths, rid_, sha256hex } from "./auth.js";

const enc = new TextEncoder();
const MANAGE = ["owner", "admin"];
const GST_RATE = 18, SAC = "997331", SAC_SETUP = "998313"; // software licence · IT consulting and support
export const STATES = { "01": "Jammu and Kashmir", "02": "Himachal Pradesh", "03": "Punjab", "04": "Chandigarh", "05": "Uttarakhand", "06": "Haryana", "07": "Delhi", "08": "Rajasthan", "09": "Uttar Pradesh",
  "10": "Bihar", "11": "Sikkim", "12": "Arunachal Pradesh", "13": "Nagaland", "14": "Manipur", "15": "Mizoram", "16": "Tripura", "17": "Meghalaya", "18": "Assam", "19": "West Bengal", "20": "Jharkhand",
  "21": "Odisha", "22": "Chhattisgarh", "23": "Madhya Pradesh", "24": "Gujarat", "26": "Dadra and Nagar Haveli and Daman and Diu", "27": "Maharashtra", "29": "Karnataka", "30": "Goa", "31": "Lakshadweep",
  "32": "Kerala", "33": "Tamil Nadu", "34": "Puducherry", "35": "Andaman and Nicobar Islands", "36": "Telangana", "37": "Andhra Pradesh", "38": "Ladakh", "97": "Other territory" };
const on = env => env.LICENSING === "on";
const rzpOn = env => !!(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);
const sellerState = env => /^\d{2}$/.test(env.SELLER_STATE || "") ? env.SELLER_STATE : "07";
const dayDiff = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
const fy = iso => { const y = +iso.slice(0, 4), m = +iso.slice(5, 7), s = m >= 4 ? y : y - 1; return `${s}-${String((s + 1) % 100).padStart(2, "0")}`; };
const rupees = p => "₹" + (p / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
function same(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
async function hmacHex(secret, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
const b64u = u => { let s = ""; for (const x of new Uint8Array(u)) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };

/* ---------- what a payment costs ---------- */
// kind: new (start Pro, 12 months) · seats (more users to the current end date) · renew (12 more months)
//       erp (more ERP systems to the current end date) · setup (one-time ERP integration service)
// erpIn: ERP systems for new / renew (default: what the company has now), or how many to add for erp / setup.
export function quote(co, members, kind, seatsIn, stateIn, erpIn) {
  const pl = planOf(co), paidPro = co.plan === "pro" && !co.trial, st = pl.status;
  const seats = Math.floor(Number(seatsIn) || 0), lines = [];
  const erpNow = paidPro ? (co.erp_systems || 0) : 0;
  const erp = erpIn === undefined || erpIn === null || erpIn === "" ? (kind === "renew" ? erpNow : 0) : Math.floor(Number(erpIn) || 0);
  if (erp < 0 || erp > 20) return { error: "Choose between 0 and 20 ERP systems." };
  const state = co.gstin ? co.gstin.slice(0, 2) : String(stateIn || co.state || "");
  if (!STATES[state]) return { error: "Choose your state, for GST." };
  const users = n => `${n} user${n > 1 ? "s" : ""}`, systems = n => `${n} ERP system${n > 1 ? "s" : ""}`;
  let days = null, from = today(), until, useSeats = seats, useErp = erp;
  const needSeats = () => seats < 1 || seats > 500 ? "Choose between 1 and 500 users." : seats < members ? `This company has ${members} users. Choose at least ${members}, or remove users first.` : "";
  if (kind === "new") {
    if (paidPro && (st === "active" || st === "grace")) return { error: "This company already has LabelDesk Pro. Add users or renew instead." };
    const e = needSeats(); if (e) return { error: e };
    until = addMonths(from, 12);
    lines.push({ desc: `LabelDesk Pro: ${users(seats)} × 12 months, ${from} to ${until}`, sac: SAC, qty: seats, rate: PRICE_PAISE, amount: seats * PRICE_PAISE });
    if (erp) lines.push({ desc: `ERP add-on (SAP, Oracle and other ERPs): ${systems(erp)} × 12 months`, sac: SAC, qty: erp, rate: ERP_PAISE, amount: erp * ERP_PAISE });
  } else if (kind === "seats" || kind === "erp") {
    if (!(paidPro && st === "active")) return { error: st === "grace" ? "Renew the licence first." : "Buy LabelDesk Pro first." };
    days = Math.max(1, dayDiff(today(), co.valid_until)); until = co.valid_until;
    const part = (n, price) => Math.round(n * price * Math.min(days, 366) / 365 / 100) * 100;
    if (kind === "seats") { if (seats < 1 || seats > 500) return { error: "Choose between 1 and 500 users." }; useErp = 0;
      lines.push({ desc: `LabelDesk Pro: ${seats} more user${seats > 1 ? "s" : ""}, ${days} days to ${until}`, sac: SAC, qty: seats, rate: part(1, PRICE_PAISE), amount: part(seats, PRICE_PAISE) }); }
    else { if (erp < 1) return { error: "Choose at least 1 ERP system." }; useSeats = 0;
      lines.push({ desc: `ERP add-on: ${erp} more ERP system${erp > 1 ? "s" : ""}, ${days} days to ${until}`, sac: SAC, qty: erp, rate: part(1, ERP_PAISE), amount: part(erp, ERP_PAISE) }); }
  } else if (kind === "renew") {
    if (!(paidPro && (st === "active" || st === "grace"))) return { error: "Nothing to renew: buy LabelDesk Pro instead." };
    if (st === "active" && pl.days_left > 60) return { error: `Renewal opens 60 days before ${co.valid_until}.` };
    const e = needSeats(); if (e) return { error: e };
    from = co.valid_until; until = addMonths(co.valid_until, 12);
    lines.push({ desc: `LabelDesk Pro: ${users(seats)} × 12 months, ${from} to ${until}`, sac: SAC, qty: seats, rate: PRICE_PAISE, amount: seats * PRICE_PAISE });
    if (erp) lines.push({ desc: `ERP add-on: ${systems(erp)} × 12 months`, sac: SAC, qty: erp, rate: ERP_PAISE, amount: erp * ERP_PAISE });
  } else if (kind === "setup") {
    if (!(paidPro && (st === "active" || st === "grace"))) return { error: "Buy LabelDesk Pro with the ERP add-on first." };
    if (erp < 1) return { error: "Choose at least 1 ERP system." };
    useSeats = 0; from = until = null;
    lines.push({ desc: `ERP integration setup (one-time): ${systems(erp)}, field mapping and testing with your ERP team`, sac: SAC_SETUP, qty: erp, rate: SETUP_PAISE, amount: erp * SETUP_PAISE });
  } else return { error: "Unknown purchase." };
  const gross = lines.reduce((a, l) => a + l.amount, 0);
  const credit_used = kind === "setup" ? 0 : Math.min(co.credit || 0, gross), taxable = gross - credit_used, intra = state === (co._seller || "07");
  const cgst = intra ? Math.round(taxable * GST_RATE / 200) : 0, sgst = cgst, igst = intra ? 0 : Math.round(taxable * GST_RATE / 100);
  const label = lines.map(l => l.desc.replace(/^LabelDesk Pro: /, "")).join(" + ");
  return { kind, seats: useSeats, erp: useErp, days, gross, credit_used, taxable, cgst, sgst, igst, total: taxable + cgst + sgst + igst, state, state_name: STATES[state], from, until,
    price: PRICE_PAISE, erp_price: ERP_PAISE, setup_price: SETUP_PAISE, lines, label };
}

/* ---------- a payment arrives: turn it into seats and an invoice (runs once per payment) ---------- */
export async function fulfil(env, req, payId, rzpPayment) {
  const claim = await env.LEADS.prepare("UPDATE payments SET status = 'paid', paid_at = datetime('now'), rzp_payment = COALESCE(?2, rzp_payment) WHERE id = ?1 AND status = 'created'").bind(payId, rzpPayment || null).run();
  const pay = await env.LEADS.prepare("SELECT * FROM payments WHERE id = ?1").bind(payId).first();
  if (!claim.meta.changes) return pay; // already done (checkout and webhook both arrive)
  const co = await env.LEADS.prepare("SELECT * FROM companies WHERE id = ?1").bind(pay.company_id).first();
  let from = today(), until, seats, erp = co.erp_systems || 0;
  const paidPro = co.plan === "pro" && !co.trial;
  if (pay.kind === "setup") { from = null; until = null; } // a service: the plan does not change
  else if ((pay.kind === "seats" || pay.kind === "erp") && paidPro && co.valid_until >= today()) { until = co.valid_until; seats = (co.users_max || 1) + (pay.seats || 0); erp += pay.erp || 0; }
  else if (pay.kind === "renew" && paidPro && co.valid_until >= today(-GRACE_DAYS)) { from = co.valid_until; until = addMonths(co.valid_until, 12); seats = pay.seats; erp = pay.erp || 0; }
  else { until = addMonths(today(), 12); seats = Math.max(1, pay.seats || co.users_max || 1); erp = pay.kind === "erp" ? erp + (pay.erp || 0) : (pay.erp || 0); } // new (or the plan ended while paying)
  const year = fy(today()), n = await env.LEADS.prepare("INSERT INTO counters (name, n) VALUES (?1, 1) ON CONFLICT(name) DO UPDATE SET n = n + 1 RETURNING n").bind("inv:" + year).first();
  const inv = `LD/${year}/${String(n.n).padStart(5, "0")}`;
  await env.LEADS.batch([
    pay.kind === "setup" ? env.LEADS.prepare("SELECT 1") :
    env.LEADS.prepare("UPDATE companies SET plan = 'pro', trial = 0, users_max = ?1, valid_until = ?2, credit = MAX(0, COALESCE(credit, 0) - ?3), erp_systems = ?5 WHERE id = ?4").bind(seats, until, pay.credit_used || 0, co.id, erp),
    env.LEADS.prepare("UPDATE payments SET valid_from = ?1, valid_until = ?2, invoice_no = ?3 WHERE id = ?4").bind(from, until, inv, payId),
  ]);
  await audit(env, req, co.id, pay.user_id, "licence paid", `${pay.kind} · ${pay.label || ""} · ${rupees(pay.total)} · ${pay.method} · invoice ${inv}` + (until ? ` · now ${seats} user(s), ${erp} ERP system(s) to ${until}` : ""));
  return Object.assign(pay, { status: "paid", valid_from: from, valid_until: until, invoice_no: inv });
}

/* ---------- signed licence pass for offline use ---------- */
async function passKey(env) {
  if (!env.DESIGN_KEY) return null;
  const seed = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode("ld-lic-pass-v1:" + env.DESIGN_KEY)));
  const der = new Uint8Array([0x30, 0x2e, 0x02, 0x01, 0x00, 0x30, 0x05, 0x06, 0x03, 0x2b, 0x65, 0x70, 0x04, 0x22, 0x04, 0x20, ...seed]);
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "Ed25519" }, true, ["sign"]);
  return { key, pub: (await crypto.subtle.exportKey("jwk", key)).x };
}
async function makePass(env, co, pl, uid) {
  try {
    const k = await passKey(env); if (!k) return null;
    const cap = today(30), end = pl.grace_until || pl.valid_until || today();
    const body = { v: 1, co: co.id, code: co.code, u: uid, plan: pl.key, pro: pl.pro, status: pl.status, seats: pl.seats, until: pl.pro ? (end < cap ? end : cap) : today(), iat: Math.floor(Date.now() / 1000) };
    const data = b64u(enc.encode(JSON.stringify(body)));
    return { pass: data + "." + b64u(await crypto.subtle.sign({ name: "Ed25519" }, k.key, enc.encode(data))), pub: k.pub };
  } catch (e) { return null; }
}

/* ---------- Razorpay ---------- */
async function rzpOrder(env, pay, co) {
  if (env.RAZORPAY_KEY_ID.startsWith("rzp_mock_")) return { id: "order_mock" + rid_(9) }; // local tests only
  const r = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { authorization: "Basic " + btoa(env.RAZORPAY_KEY_ID + ":" + env.RAZORPAY_KEY_SECRET), "content-type": "application/json" },
    body: JSON.stringify({ amount: pay.total, currency: "INR", receipt: pay.id, notes: { company: co.code, kind: pay.kind, seats: String(pay.seats) } }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.id) throw new Error((j.error && j.error.description) || "Razorpay did not accept the order. Try again in a minute.");
  return j;
}

/* ---------- invoice (tax invoice, printable) ---------- */
function words(n) { // whole rupees in the Indian system
  const a = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const t = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const two = x => x < 20 ? a[x] : t[Math.floor(x / 10)] + (x % 10 ? " " + a[x % 10] : "");
  const three = x => (x >= 100 ? a[Math.floor(x / 100)] + " Hundred" + (x % 100 ? " " : "") : "") + (x % 100 ? two(x % 100) : "");
  if (!n) return "Zero";
  const parts = [[10000000, "Crore"], [100000, "Lakh"], [1000, "Thousand"]]; let out = [];
  for (const [d, w] of parts) if (n >= d) { out.push(three(Math.floor(n / d)) + " " + w); n %= d; }
  if (n) out.push(three(n));
  return out.join(" ");
}
function invoiceHtml(env, p, co) {
  const seller = { name: env.SELLER_NAME || "Infinite Solutions", gstin: env.SELLER_GSTIN || "", address: env.SELLER_ADDRESS || "New Delhi", state: sellerState(env) };
  let lines = []; try { lines = JSON.parse(p.lines || "[]"); } catch (e) {}
  const intra = !p.igst, desc = p.kind === "seats" ? `LabelDesk Pro: ${p.seats} additional user licence(s), ${p.days} days to ${p.valid_until}` : `LabelDesk Pro: ${p.seats} user licence(s), 12 months, ${p.valid_from} to ${p.valid_until}`;
  const rate = p.kind === "seats" ? Math.round(p.gross / p.seats) : PRICE_PAISE;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Invoice ${esc(p.invoice_no)}</title>
<style>body{font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#111827;max-width:820px;margin:24px auto;padding:0 16px}h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #d1d5db;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f3f4f6}td.n,th.n{text-align:right}.top{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap}.muted{color:#4b5563}.btn{margin-top:16px;padding:8px 14px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer;font:inherit}@media print{.btn{display:none}body{margin:0}}</style></head><body>
<div class="top"><div><h1>Tax invoice</h1><div class="muted">Original for recipient</div></div><div><b>Invoice no.</b> ${esc(p.invoice_no)}<br><b>Date</b> ${esc((p.paid_at || "").slice(0, 10))}<br><b>Paid by</b> ${p.method === "razorpay" ? "Razorpay" : p.method === "bank" ? "Bank transfer" : "Adjustment"}${p.rzp_payment || p.ref ? " · " + esc(p.rzp_payment || p.ref) : ""}</div></div>
<div class="top" style="margin-top:16px"><div><b>From</b><br>${esc(seller.name)}<br>${esc(seller.address)}<br>${seller.gstin ? "GSTIN " + esc(seller.gstin) + "<br>" : ""}State ${esc(STATES[seller.state] || seller.state)} (${esc(seller.state)})</div>
<div><b>Bill to</b><br>${esc(p.bill_name || co.name)}<br>${p.address ? esc(p.address) + "<br>" : ""}${p.gstin ? "GSTIN " + esc(p.gstin) + "<br>" : ""}State ${esc(STATES[p.state] || p.state)} (${esc(p.state)}) · place of supply<br>LabelDesk company code ${esc(co.code)}</div></div>
<table><thead><tr><th>Description</th><th>SAC</th><th class="n">Qty</th><th class="n">Rate</th><th class="n">Amount</th></tr></thead><tbody>
${lines.length ? lines.map(l => `<tr><td>${esc(l.desc)}</td><td>${esc(l.sac)}</td><td class="n">${l.qty}</td><td class="n">${rupees(l.rate)}</td><td class="n">${rupees(l.amount)}</td></tr>`).join("") : `<tr><td>${esc(desc)}</td><td>${SAC}</td><td class="n">${p.seats}</td><td class="n">${rupees(rate)}</td><td class="n">${rupees(p.gross)}</td></tr>`}
${p.credit_used ? `<tr><td colspan="4">Less: credit from licence codes</td><td class="n">−${rupees(p.credit_used)}</td></tr>` : ""}
<tr><td colspan="4"><b>Taxable value</b></td><td class="n"><b>${rupees(p.taxable)}</b></td></tr>
${intra ? `<tr><td colspan="4">CGST 9%</td><td class="n">${rupees(p.cgst)}</td></tr><tr><td colspan="4">SGST 9%</td><td class="n">${rupees(p.sgst)}</td></tr>` : `<tr><td colspan="4">IGST 18%</td><td class="n">${rupees(p.igst)}</td></tr>`}
<tr><td colspan="4"><b>Total</b></td><td class="n"><b>${rupees(p.total)}</b></td></tr></tbody></table>
<p>Amount in words: <b>Rupees ${words(Math.round(p.total / 100))} only</b></p>
<p class="muted">${p.valid_until ? `Licence valid from ${esc(p.valid_from)} to ${esc(p.valid_until)}.` : "One-time service."} Software licence for use of LabelDesk (labeldesk.app). This is a computer-generated invoice.</p>
<button class="btn" onclick="print()">Print or save as PDF</button></body></html>`;
}

/* ---------- the API ---------- */
export async function billing(request, env, url) {
  if (!env.LEADS) return J({ error: "Billing is not set up (database missing)." }, 503);
  const p = url.pathname, m = request.method;

  if (p === "/api/billing/config") return J({ on: on(env), razorpay: rzpOn(env), key: rzpOn(env) ? env.RAZORPAY_KEY_ID : null, price: PRICE_PAISE, erp_price: ERP_PAISE, setup_price: SETUP_PAISE, gst: GST_RATE, grace: GRACE_DAYS, states: STATES, seller_state: sellerState(env) });
  if (p === "/api/licence/key") { const k = await passKey(env).catch(() => null); return J({ pub: k ? k.pub : null }); }

  /* Razorpay webhook: no session, signed by Razorpay */
  if (p === "/api/billing/webhook" && m === "POST") {
    const raw = await request.text(), sig = request.headers.get("x-razorpay-signature") || "";
    if (!env.RAZORPAY_WEBHOOK_SECRET || !sig || !same(await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw), sig)) return J({ error: "Bad signature" }, 400);
    let ev = {}; try { ev = JSON.parse(raw); } catch (e) { return J({ error: "Bad body" }, 400); }
    const pe = ev.payload && ev.payload.payment && ev.payload.payment.entity, oe = ev.payload && ev.payload.order && ev.payload.order.entity;
    const orderId = (pe && pe.order_id) || (oe && oe.id);
    if (!orderId) return J({ ok: true, ignored: true });
    const pay = await env.LEADS.prepare("SELECT * FROM payments WHERE rzp_order = ?1").bind(orderId).first();
    if (!pay) return J({ ok: true, ignored: "unknown order" });
    if (ev.event === "payment.captured" || ev.event === "order.paid") {
      const amt = pe ? pe.amount : oe.amount_paid;
      if (amt !== pay.total || (pe && pe.currency && pe.currency !== "INR")) { await audit(env, request, pay.company_id, null, "payment mismatch", `${orderId}: got ${amt}, expected ${pay.total}`); return J({ ok: true, ignored: "amount" }); }
      await fulfil(env, request, pay.id, pe && pe.id);
    } else if (ev.event === "payment.failed") {
      await env.LEADS.prepare("UPDATE payments SET status = 'failed' WHERE id = ?1 AND status = 'created'").bind(pay.id).run();
    }
    return J({ ok: true });
  }

  /* owner of LabelDesk: payments, bank transfers */
  if (p.startsWith("/api/admin/")) {
    if (!env.ADMIN_KEY) return J({ error: "Set the ADMIN_KEY secret on the Worker first." }, 503);
    if (!isAdmin(request, env)) return J({ error: "Wrong admin key" }, 401);
    if (p === "/api/admin/payments" && m === "GET") {
      const { results } = await env.LEADS.prepare("SELECT p.*, c.code, c.name FROM payments p JOIN companies c ON c.id = p.company_id ORDER BY p.created DESC LIMIT 500").all();
      return J({ payments: results });
    }
    if (p === "/api/admin/bank" && m === "POST") { // a bank transfer or cheque: record it and give the seats
      let b = {}; try { b = await request.json(); } catch (e) {}
      const co = await env.LEADS.prepare("SELECT * FROM companies WHERE code = ?1").bind(String(b.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "")).first();
      if (!co) return J({ error: "Company not found" }, 404);
      const mem = await env.LEADS.prepare("SELECT COUNT(*) AS n FROM members WHERE company_id = ?1").bind(co.id).first();
      co._seller = sellerState(env);
      const q = quote(co, mem.n, b.kind, b.seats, b.state, b.erp); if (q.error) return J({ error: q.error }, 400);
      const id = rid_(12);
      await env.LEADS.prepare(`INSERT INTO payments (id, company_id, kind, seats, days, gross, credit_used, taxable, cgst, sgst, igst, total, state, gstin, bill_name, address, method, ref, erp, label, lines)
        VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,'bank',?17,?18,?19,?20)`).bind(id, co.id, q.kind, q.seats, q.days, q.gross, q.credit_used, q.taxable, q.cgst, q.sgst, q.igst, q.total, q.state, co.gstin || null, co.name, co.address || null, String(b.ref || "").slice(0, 80), q.erp, q.label, JSON.stringify(q.lines)).run();
      if (co.state !== q.state) await env.LEADS.prepare("UPDATE companies SET state = ?1 WHERE id = ?2").bind(q.state, co.id).run();
      const pay = await fulfil(env, request, id, null);
      return J({ ok: true, payment: pay });
    }
    if (p === "/api/admin/invoice" && m === "GET") {
      const pay = await env.LEADS.prepare("SELECT * FROM payments WHERE invoice_no = ?1").bind(url.searchParams.get("no") || "").first();
      if (!pay) return J({ error: "Invoice not found" }, 404);
      const co = await env.LEADS.prepare("SELECT * FROM companies WHERE id = ?1").bind(pay.company_id).first();
      return new Response(invoiceHtml(env, pay, co), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    return J({ error: "Not found" }, 404);
  }

  /* signed in, with a company open */
  if (m !== "GET" && request.headers.get("x-ld") !== "1") return J({ error: "Bad request" }, 400);
  const s = await session(env, request);
  if (!s || s.stage !== "full") return J({ error: "Please sign in.", signin: true }, 401);
  if (!s.company_id) return J({ error: "Pick a company first." }, 400);
  const me = await env.LEADS.prepare("SELECT role FROM members WHERE company_id = ?1 AND user_id = ?2").bind(s.company_id, s.user_id).first();
  if (!me) return J({ error: "You are no longer a member of this company." }, 403);
  const cid = s.company_id, manage = MANAGE.includes(me.role);
  const co = await env.LEADS.prepare("SELECT * FROM companies WHERE id = ?1").bind(cid).first(); co._seller = sellerState(env);
  const members = (await env.LEADS.prepare("SELECT COUNT(*) AS n FROM members WHERE company_id = ?1").bind(cid).first()).n;

  if (p === "/api/licence" && m === "GET") {
    const pl = planOf(co), paidPro = co.plan === "pro" && !co.trial;
    const pass = await makePass(env, co, pl, s.user_id);
    return J({ on: on(env), company: { id: co.id, code: co.code, name: co.name, gstin: co.gstin || "", state: co.state || (co.gstin ? co.gstin.slice(0, 2) : ""), address: co.address || "" },
      role: me.role, manage, plan: pl, used: members, credit: co.credit || 0, price: PRICE_PAISE, gst: GST_RATE, payments_on: rzpOn(env),
      can: { buy: !(paidPro && (pl.status === "active" || pl.status === "grace")), seats: paidPro && pl.status === "active", erp: paidPro && pl.status === "active", setup: paidPro && (pl.status === "active" || pl.status === "grace"), renew: paidPro && (pl.status === "grace" || (pl.status === "active" && pl.days_left <= 60)) },
      erp_price: ERP_PAISE, setup_price: SETUP_PAISE, erp_used: (await env.LEADS.prepare("SELECT COUNT(*) AS n FROM integrations WHERE company_id = ?1 AND kind NOT IN ('zoho', 'airtable', 'filemaker')").bind(cid).first().catch(() => ({ n: 0 }))).n,
      pass: pass && pass.pass, pub: pass && pass.pub, checked: new Date().toISOString() });
  }
  if (!manage) return J({ error: "Only the company owner or an admin can buy or see invoices." }, 403);
  if (p === "/api/billing/payments" && m === "GET") {
    const { results } = await env.LEADS.prepare("SELECT id, kind, seats, erp, label, days, total, taxable, method, status, invoice_no, valid_from, valid_until, paid_at, created FROM payments WHERE company_id = ?1 AND status = 'paid' ORDER BY paid_at DESC LIMIT 100").bind(cid).all();
    return J({ payments: results });
  }
  if (p === "/api/billing/invoice" && m === "GET") {
    const pay = await env.LEADS.prepare("SELECT * FROM payments WHERE company_id = ?1 AND invoice_no = ?2").bind(cid, url.searchParams.get("no") || "").first();
    if (!pay) return J({ error: "Invoice not found" }, 404);
    return new Response(invoiceHtml(env, pay, co), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  }
  if (m !== "POST") return J({ error: "Not found" }, 404);
  let b = {}; try { b = await request.json(); } catch (e) {}
  if (!on(env)) return J({ error: "Buying LabelDesk Pro is not open yet." }, 503);
  if (p === "/api/billing/quote") { const q = quote(co, members, b.kind, b.seats, b.state, b.erp); return q.error ? J(q, 400) : J(q); }
  if (p === "/api/billing/order") {
    if (!rzpOn(env)) return J({ error: "Online payment is not switched on yet. Ask Infinite Solutions for a bank-transfer invoice." }, 503);
    if (await limited(env, request, "pay")) return J({ error: "Too many tries; wait a minute." }, 429);
    const q = quote(co, members, b.kind, b.seats, b.state, b.erp); if (q.error) return J(q, 400);
    const address = String(b.address || co.address || "").trim().slice(0, 300), id = rid_(12);
    await env.LEADS.prepare(`INSERT INTO payments (id, company_id, user_id, kind, seats, days, gross, credit_used, taxable, cgst, sgst, igst, total, state, gstin, bill_name, address, method, erp, label, lines)
      VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17,'razorpay',?18,?19,?20)`).bind(id, cid, s.user_id, q.kind, q.seats, q.days, q.gross, q.credit_used, q.taxable, q.cgst, q.sgst, q.igst, q.total, q.state, co.gstin || null, co.name, address || null, q.erp, q.label, JSON.stringify(q.lines)).run();
    await env.LEADS.prepare("UPDATE companies SET state = ?1, address = ?2 WHERE id = ?3").bind(q.state, address || null, cid).run();
    let o; try { o = await rzpOrder(env, { id, total: q.total, kind: q.kind, seats: q.seats }, co); } catch (e) { await env.LEADS.prepare("UPDATE payments SET status = 'failed' WHERE id = ?1").bind(id).run(); return J({ error: e.message }, 502); }
    await env.LEADS.prepare("UPDATE payments SET rzp_order = ?1 WHERE id = ?2").bind(o.id, id).run();
    return J({ key: env.RAZORPAY_KEY_ID, order_id: o.id, amount: q.total, currency: "INR", name: env.SELLER_NAME || "Infinite Solutions", description: "LabelDesk Pro · " + q.label,
      prefill: { email: s.email, name: s.name }, notes: { company: co.code }, quote: q });
  }
  if (p === "/api/billing/verify") { // checkout's success callback: Razorpay signs order_id|payment_id with the key secret
    const oid = String(b.razorpay_order_id || ""), pid = String(b.razorpay_payment_id || ""), sig = String(b.razorpay_signature || "");
    const pay = await env.LEADS.prepare("SELECT * FROM payments WHERE rzp_order = ?1 AND company_id = ?2").bind(oid, cid).first();
    if (!pay) return J({ error: "Payment not found." }, 404);
    if (!rzpOn(env) || !same(await hmacHex(env.RAZORPAY_KEY_SECRET, oid + "|" + pid), sig)) return J({ error: "The payment could not be confirmed. If money left your account, it is confirmed within minutes; otherwise contact us." }, 400);
    const done = await fulfil(env, request, pay.id, pid);
    return J({ ok: true, payment: { invoice_no: done.invoice_no, valid_until: done.valid_until, seats: done.seats, kind: done.kind }, company: await companyInfo(env, cid, me.role) });
  }
  return J({ error: "Not found" }, 404);
}

// Pro-only server features, when licensing is on (AI and design counts are limited by the plan itself).
export function needsPro(env, sc) { return on(env) && !(sc && sc.plan && sc.plan.pro); }
