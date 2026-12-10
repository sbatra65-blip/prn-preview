#!/bin/bash
# Packs the Mac LabelDesk Connect: universal binary → "LabelDesk Connect.app" → LabelDesk-Connect-Mac.zip
# Usage (from apps/agent, on a Mac):  scripts/mac-app.sh dist/labeldesk-agent-universal dist
set -e
BIN="$1"; OUT="${2:-dist}"
VER=$(sed -n 's/.*Version = "\(.*\)".*/\1/p' core/core.go)
APP="$OUT/LabelDesk Connect.app"
rm -rf "$APP"; mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
cp "$BIN" "$APP/Contents/MacOS/labeldesk-agent"; chmod +x "$APP/Contents/MacOS/labeldesk-agent"
sed "s/__VERSION__/$VER/g" res-mac/Info.plist > "$APP/Contents/Info.plist"
cp res-mac/AppIcon.icns "$APP/Contents/Resources/AppIcon.icns"
printf 'APPL????' > "$APP/Contents/PkgInfo"
codesign --force --deep --sign - "$APP" 2>/dev/null || true   # ad-hoc signature: needed to run on Apple silicon
(cd "$OUT" && rm -f LabelDesk-Connect-Mac.zip && ditto -c -k --keepParent "LabelDesk Connect.app" LabelDesk-Connect-Mac.zip)
echo "Built $OUT/LabelDesk-Connect-Mac.zip (version $VER)"
