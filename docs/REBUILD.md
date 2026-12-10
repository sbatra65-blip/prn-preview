# Rebuilding LabelDesk from scratch

This is the complete method to bring LabelDesk (labeldesk.app) back from this repository alone: if the Cloudflare account, the domain set-up or this laptop were lost. Follow the steps in order. Nothing secret is written here: secret **names** are listed, their **values** live only in Cloudflare and in your own password manager.

---

## 1. What LabelDesk is made of

| Part | Where in this repo | What it is |
|---|---|---|
| Website and server | `src/` (Worker code), `public/` (pages, app, downloads), `wrangler.jsonc` | One Cloudflare Worker named `prn-preview`. It serves every page and answers `/api/...` |
| Designer and PRN viewer | `source/designer/page.html`, `source/designer/build.py` | The single-page app at labeldesk.app/app. `build.py` turns it into `public/app/index.html` |
| LMPC template files | `public/templates/` (with `gen.py`) | Ready PRN files that the build puts into the app |
| Database tables | `migrations/*.sql` | Cloudflare D1 database `pic2label-leads`: users, companies, designs, print queue, fonts, payments |
| LabelDesk Connect and Windows / Mac apps | `apps/agent/` | Go program for direct printing; built by GitHub Actions |
| Android and iPhone apps | `apps/mobile/` | Capacitor shells around labeldesk.app |
| Manuals | `docs/` | User manual, step-by-step guides, licensing set-up |
| App builds in the cloud | `.github/workflows/apps.yml` | GitHub → Actions → "Build apps" |

Every push to `main` on GitHub redeploys the website by itself (Cloudflare Workers Builds).

---

## 2. Accounts you need

1. **GitHub**: account `sbatra65-blip`, repository `prn-preview` (this repo).
2. **Cloudflare**: the account that holds the domain `labeldesk.app` (and `infinitesolutions.co.in` for `labels.infinitesolutions.co.in`). Workers Paid plan ($5 a month) once you have more than a few hundred active users a day.
3. **Anthropic API key** (picture to design, main AI), **Google Gemini API key** (backup AI).
4. **Razorpay** (Pro payments), only if selling Pro.
5. **Zoho** API client, only for the Zoho connector.
6. **QZ Tray** certificate and key, only if you still offer QZ Tray printing.
7. **Apple / Google developer accounts**, only to publish phone apps.

---

## 3. Tools on your computer

| Tool | Why | Get it |
|---|---|---|
| Git | download and save the code | git-scm.com |
| Node.js 20 or newer | runs `wrangler` (Cloudflare's tool) | nodejs.org |
| Python 3.10 or newer | builds the designer | python.org |
| Go 1.24 or newer | only to build LabelDesk Connect yourself | go.dev |

Then, in a terminal:

```bash
git clone https://github.com/sbatra65-blip/prn-preview.git
cd prn-preview
npx wrangler login        # opens the browser; sign in to Cloudflare
```

---

## 4. Rebuild the website on a new Cloudflare account

### 4.1 Database

```bash
npx wrangler d1 create pic2label-leads
```

Copy the `database_id` it prints into `wrangler.jsonc` (`d1_databases` → `database_id`). Then create the tables, in order:

```bash
npx wrangler d1 execute pic2label-leads --remote --file migrations/0002_accounts.sql
npx wrangler d1 execute pic2label-leads --remote --file migrations/0003_integrations.sql
npx wrangler d1 execute pic2label-leads --remote --file migrations/0004_print_queue.sql
npx wrangler d1 execute pic2label-leads --remote --file migrations/0005_fonts.sql
npx wrangler d1 execute pic2label-leads --remote --file migrations/0006_billing.sql
```

If you have a database backup (see section 7), restore it instead of the empty tables:

```bash
npx wrangler d1 execute pic2label-leads --remote --file LabelDesk-database-YYYY-MM-DD.sql
```

### 4.2 Secrets (values from your password manager)

Set each with `npx wrangler secret put NAME` (it asks for the value; never put values in files or chat).

| Name | Needed for |
|---|---|
| `DESIGN_KEY` | switches sign-in on, and encrypts cloud designs, fonts, .ldl files, two-step sign-in secrets, connector logins and Pro licence passes. **Must be the same value as before**, or none of these can be opened. Never change it once set |
| `ADMIN_KEY` | admin pages |
| `ANTHROPIC_API_KEY` | AI picture to design (Claude) |
| `GEMINI_API_KEY` | backup AI |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Pro payments |
| `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET` | Zoho connector |
| `QZ_CERT`, `QZ_PRIVATE_KEY` | QZ Tray signing |
| `CF_ANALYTICS_TOKEN` | visitor stats |

Plain settings (Workers → prn-preview → Settings → Variables, not secret): `SELLER_NAME`, `SELLER_ADDRESS`, `SELLER_GSTIN`, `SELLER_STATE` (invoice details), `LICENSING` (switch Pro licensing on), and optionally `CLAUDE_MODEL`, `GEMINI_MODEL`. See `docs/LICENSING-SETUP.md` for Pro.

The Workers AI binding (`AI`) and the rate limiters are declared in `wrangler.jsonc`; nothing to set by hand.

### 4.3 Build and publish

```bash
python3 source/designer/build.py      # makes public/app/index.html
npx wrangler deploy                   # publishes the Worker and every file in public/
```

### 4.4 Domain

`wrangler.jsonc` → `routes` lists `labeldesk.app`, `www.labeldesk.app` and `labels.infinitesolutions.co.in` as custom domains. The domains must be in the same Cloudflare account; `wrangler deploy` connects them and makes the certificates.

### 4.5 Automatic deploys from GitHub

Cloudflare dashboard → Workers & Pages → prn-preview → Settings → Builds → connect the GitHub repository `prn-preview`, branch `main`. Build command: `python3 source/designer/build.py` (or leave empty, since `public/app/index.html` is committed). Deploy command: `npx wrangler deploy`.

### 4.6 Check it works

- https://labeldesk.app opens; https://labeldesk.app/app opens the designer.
- https://labeldesk.app/flipkart opens the Flipkart printing page.
- Sign up with a test e-mail, save a design to the cloud, open it again.
- File → New from picture (AI): a photo becomes a design (needs the AI keys).
- https://labeldesk.app/download/ offers LabelDesk Connect for Windows and Mac.

---

## 5. Changing the designer

1. Edit `source/designer/page.html`.
2. Run `python3 source/designer/build.py`.
3. Commit both `source/designer/page.html` and `public/app/index.html`, push to `main`. Cloudflare redeploys in about a minute.

Rules for every change are in `CLAUDE.md` (Apple design guidelines, help behind the ?, no orange buttons, secrets never in files).

---

## 6. Apps

- **LabelDesk Connect, Windows app, Mac agent, Android, iPhone:** GitHub → Actions → "Build apps" → Run workflow; results are under the run's Artifacts. Signing secrets are listed at the top of `.github/workflows/apps.yml`.
- Build on your own computer: see `apps/README.md` and `apps/agent/README.md`.
- Downloads the website offers live in `public/download/` (commit new builds there).

---

## 7. Backups

- **Every update is backed up** by `.github/workflows/offsite-backup.yml`, with the date and time (IST) and the commit in each file name:
  - `LabelDesk-complete_<date>_<time>_IST_<commit>.txt`: the rebuild prompt, this guide and every source file in one text file.
  - `LabelDesk-changes_<date>_<time>_IST_<commit>.zip`: only what changed in that update (changed files, `DELETED.txt`, `COMMITS.txt`, `changes.patch`).
  - `LabelDesk-full_<date>_<time>_IST_<commit>.zip`: the whole repository, with the first update of each day.
- **Where:** on GitHub, in a release per month, "Backups <Month YYYY>" (https://github.com/sbatra65-blip/prn-preview/releases; sign in first, the repository is private), kept for good. Also in Google Drive (`LabelDesk-Backup/complete`, `changes`, `full`) when the `RCLONE_CONFIG` secret is set, and on GitLab with full history when its secrets are set.
- **Restoring:** simplest is the newest `LabelDesk-complete_….txt`: `python3 scripts/backup/make_onefile.py --unpack <file> labeldesk` (the same code is printed at the top of the file) recreates every source file; pictures and built programs come from the newest `LabelDesk-full_….zip`. Or unzip the newest full zip and, oldest first, copy the `files/` folder of each later change set over it, deleting the files in its `DELETED.txt`. Then follow section 4.
- **Laptop:** `scripts/backup/` also saves a date-and-time-stamped zip and complete text file on your laptop each time you sign in.
- **Rebuilding with an AI assistant:** `docs/REBUILD-PROMPT.md` is a ready prompt to paste into Claude with the backup.
- **Database** (users, companies, designs): `npx wrangler d1 export pic2label-leads --remote --output LabelDesk-database-YYYY-MM-DD.sql`. The laptop backup does this too when `wrangler` is signed in. Cloudflare also keeps 30 days of database history (Time Travel): `npx wrangler d1 time-travel restore pic2label-leads --timestamp=...`.
- **Secrets:** only in Cloudflare and your password manager. Keep `DESIGN_KEY` safe above all.
- The database backup contains customers' personal data and password hashes: keep it on an encrypted disk and never e-mail it.
