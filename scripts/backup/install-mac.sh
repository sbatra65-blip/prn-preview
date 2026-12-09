#!/bin/bash
# Installs the LabelDesk backup so it runs each time you log in to the Mac.
# In Terminal:  bash install-mac.sh     (no admin needed; run again any time to update)

DEST="$HOME/LabelDesk-Backup"; TOOLS="$DEST/tools"; PLIST="$HOME/Library/LaunchAgents/app.labeldesk.backup.plist"
mkdir -p "$TOOLS" "$HOME/Library/LaunchAgents"
cp "$(dirname "$0")/labeldesk-backup.sh" "$TOOLS/labeldesk-backup.sh"; chmod +x "$TOOLS/labeldesk-backup.sh"

cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>app.labeldesk.backup</string>
  <key>ProgramArguments</key><array><string>/bin/bash</string><string>$TOOLS/labeldesk-backup.sh</string></array>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$DEST/launchd-out.txt</string>
  <key>StandardErrorPath</key><string>$DEST/launchd-err.txt</string>
</dict></plist>
EOF
launchctl bootout gui/$(id -u) "$PLIST" 2>/dev/null
launchctl bootstrap gui/$(id -u) "$PLIST"

echo "Installed: the backup runs each time you log in."
echo "Running it once now. If Git asks you to sign in to GitHub, do so: the Mac keychain remembers you after that."
bash "$TOOLS/labeldesk-backup.sh"
echo; echo "Backups are in $DEST  (open REBUILD.md for the rebuild method)."
open "$DEST"
