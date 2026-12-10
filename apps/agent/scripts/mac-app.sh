#!/bin/bash
# Packs the Mac Print Agent: universal binary → "LabelDesk Print Agent.app" → LabelDesk-Print-Agent-Mac.zip
# Usage (from apps/agent, on a Mac):  scripts/mac-app.sh dist/labeldesk-agent-universal dist
set -e
BIN="$1"; OUT="${2:-dist}"
VER=$(sed -n 's/.*Version = "\(.*\)".*/\1/p' core/core.go)
APP="$OUT/LabelDesk Print Agent.app"
rm -rf "$APP"; mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
cp "$BIN" "$APP/Contents/MacOS/labeldesk-agent"; chmod +x "$APP/Contents/MacOS/labeldesk-agent"
sed "s/__VERSION__/$VER/g" res-mac/Info.plist > "$APP/Contents/Info.plist"
cp res-mac/AppIcon.icns "$APP/Contents/Resources/AppIcon.icns"
printf 'APPL????' > "$APP/Contents/PkgInfo"
codesign --force --deep --sign - "$APP" 2>/dev/null || true   # ad-hoc signature: needed to run on Apple silicon
(cd "$OUT" && rm -f LabelDesk-Print-Agent-Mac.zip && ditto -c -k --keepParent "LabelDesk Print Agent.app" LabelDesk-Print-Agent-Mac.zip)
echo "Built $OUT/LabelDesk-Print-Agent-Mac.zip (version $VER)"
