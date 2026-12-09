#!/bin/bash
# LabelDesk backup for Mac: runs when you log in (installed by install-mac.sh).
# 1. Gets the latest code from GitHub into  ~/LabelDesk-Backup/repo
# 2. Saves a dated zip of the code (once a day) and the rebuild guide next to it
# 3. Saves a copy of the database when Cloudflare's wrangler is signed in on this Mac
# Keeps the newest 14 of each. Log: ~/LabelDesk-Backup/backup-log.txt

REPO="https://github.com/sbatra65-blip/prn-preview.git"
DEST="$HOME/LabelDesk-Backup"; CODE="$DEST/repo"; ZIPS="$DEST/code"; DB="$DEST/database"; LOG="$DEST/backup-log.txt"
DAY=$(date +%Y-%m-%d); STAMP=$(date +%Y-%m-%d_%H-%M); KEEP=14
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
mkdir -p "$ZIPS" "$DB"
say() { echo "$(date '+%Y-%m-%d %H:%M')  $1" | tee -a "$LOG"; }
trim() { ls -1 "$1"/$2 2>/dev/null | sort -r | tail -n +$((KEEP + 1)) | while read -r f; do rm -f "$f"; done; }
note() { osascript -e "display notification \"$1\" with title \"LabelDesk backup\"" >/dev/null 2>&1; }

command -v git >/dev/null || { say "Git is not installed: run 'xcode-select --install' once."; note "Git is missing"; exit 1; }

# wait up to 2 minutes for the internet after login
for i in $(seq 1 12); do curl -s --max-time 5 -o /dev/null https://github.com && break; sleep 10; done

# 1. latest code
if [ -d "$CODE/.git" ]; then
  git -C "$CODE" fetch --quiet origin main && git -C "$CODE" reset --quiet --hard origin/main
else
  git clone --quiet "$REPO" "$CODE"
fi
[ -d "$CODE/.git" ] || { say "Could not get the code from GitHub (offline, or Git is not signed in: run the backup once by hand)."; note "Backup failed: see backup-log.txt"; exit 1; }
COMMIT=$(git -C "$CODE" log -1 --format="%h %cd %s" --date=short)
say "Code is up to date: $COMMIT"

# 2. zip of the code with date and time in the name (without Git history and installed packages)
ZIP="$ZIPS/LabelDesk-source_${STAMP}.zip"
(cd "$CODE" && zip -qr -9 "$ZIP" . -x ".git/*" "*/node_modules/*" ".wrangler/*")
say "Saved $ZIP ($(du -h "$ZIP" | cut -f1))"
trim "$ZIPS" "LabelDesk-source_*.zip"
cp "$CODE/docs/REBUILD.md" "$DEST/REBUILD.md"
cp "$CODE/docs/REBUILD-PROMPT.md" "$DEST/REBUILD-PROMPT.md" 2>/dev/null
if command -v python3 >/dev/null; then mkdir -p "$DEST/complete"; python3 "$CODE/scripts/backup/make_onefile.py" "$DEST/complete/LabelDesk-complete_${STAMP}.txt" >/dev/null 2>&1 && say "Saved complete/LabelDesk-complete_${STAMP}.txt"; trim "$DEST/complete" "LabelDesk-complete_*.txt"; fi
printf "Last backup: %s\nCode: %s\nRebuild guide: REBUILD.md\nCode zips: code/\nComplete text files: complete/\nDatabase copies: database/\n" "$(date '+%Y-%m-%d %H:%M')" "$COMMIT" > "$DEST/LAST-BACKUP.txt"

# 3. database copy, once a day, only if wrangler is signed in here (npx wrangler login)
DBF="$DB/LabelDesk-database_${STAMP}.sql"
if command -v npx >/dev/null; then
  cd "$CODE"
  if npx --yes wrangler whoami 2>&1 | grep -q "You are logged in"; then
    npx --yes wrangler d1 export pic2label-leads --remote --output "$DBF" >/dev/null 2>&1
    if [ -f "$DBF" ]; then say "Saved database copy $DBF"; trim "$DB" "LabelDesk-database_*.sql"; else say "Database copy failed: run this script by hand to see wrangler's message."; fi
  else say "Database copy skipped: run 'npx wrangler login' once on this Mac to include it."; fi
fi
say "Backup finished."; note "Code and rebuild guide saved in LabelDesk-Backup"
