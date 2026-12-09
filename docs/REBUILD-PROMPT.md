# Prompt to rebuild LabelDesk with an AI assistant

Use this if LabelDesk has to be brought back from a backup. Open Claude (Claude Code, or a Claude chat that can run commands), attach or point it to the backup (a `LabelDesk-source-....zip`, the GitLab copy, or the GitHub repository), and paste the text below. Fill in the parts in [brackets]. Never paste secret values into the chat: the assistant will ask you to type them into `wrangler secret put` yourself.

---

You are rebuilding LabelDesk (labeldesk.app), a label design and printing web app owned by Sanjay Batra, Infinite Solutions, New Delhi. The complete source code is in [the attached zip / https://gitlab.com/... / https://github.com/sbatra65-blip/prn-preview].

1. Read `docs/REBUILD.md` first and follow it step by step. Read `CLAUDE.md` for the rules every change must follow, and `README.md`, `apps/README.md` and `apps/agent/README.md` for the parts.
2. What it is: one Cloudflare Worker named `prn-preview` (`src/` and `wrangler.jsonc`) serving `public/`, with a Cloudflare D1 database (`migrations/*.sql`). The designer's source is `source/designer/page.html`; `python3 source/designer/build.py` builds it into `public/app/index.html`. Apps: Go Print Agent in `apps/agent`, Capacitor phone apps in `apps/mobile`, built by `.github/workflows/apps.yml`.
3. Target: Cloudflare account [account e-mail or name], domain [labeldesk.app], GitHub repository [new or existing repository]. Put the code into the repository, then connect Cloudflare Workers Builds to it so every push to `main` deploys.
4. Database: create the D1 database, put its id in `wrangler.jsonc`, and [run the migrations in order / restore my database backup `LabelDesk-database-YYYY-MM-DD.sql`].
5. Secrets: list the secret names from `docs/REBUILD.md` and tell me the exact `npx wrangler secret put NAME` command for each, then wait while I enter the values myself. `DESIGN_KEY` must be my original value, or saved designs, .ldl files, connector logins and Pro licences cannot be opened.
6. Build, deploy, and check every item in "Check it works" in `docs/REBUILD.md`. Report what works and anything that needs me (domain, payments, app store accounts).
7. Do not change the code's behaviour while rebuilding; only fix what is needed to run on the new account, and tell me what you changed.
