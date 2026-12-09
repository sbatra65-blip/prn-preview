# Laptop backup of LabelDesk

Each time you sign in to your laptop, this backup:

1. downloads the latest LabelDesk code from GitHub,
2. saves a zip of the code and a one-file copy (prompt, guide and all source), with the date and time in their names, and the rebuild guide `REBUILD.md`,
3. saves a copy of the database too, if Cloudflare's `wrangler` is signed in on the laptop.

Everything goes to a folder **LabelDesk-Backup** in your home folder. The newest 14 zips and database copies are kept.

## Install once

**Windows:** right-click `install-windows.ps1` › Run with PowerShell.
**Mac:** in Terminal, `bash install-mac.sh`.

Both run the backup once straight away. If Git asks you to sign in to GitHub, sign in: it remembers you after that, so later backups run silently at sign-in.

Needs Git (Windows: git-scm.com; Mac: `xcode-select --install`). For the database copy, also Node.js (nodejs.org) and, once, `npx wrangler login` in a terminal.

## What you get

```
LabelDesk-Backup/
  REBUILD.md                  the complete method to rebuild LabelDesk
  LAST-BACKUP.txt             when it last ran and which code version
  code/LabelDesk-source_YYYY-MM-DD_HH-MM.zip
  complete/LabelDesk-complete_YYYY-MM-DD_HH-MM.txt   prompt + guide + all source in one file
  database/LabelDesk-database_YYYY-MM-DD_HH-MM.sql   (customers' data: keep private)
  repo/                       the working copy it updates
  backup-log.txt
```

## Remove

**Windows:** Task Scheduler › delete "LabelDesk backup". **Mac:** `launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/app.labeldesk.backup.plist` and delete that file.
