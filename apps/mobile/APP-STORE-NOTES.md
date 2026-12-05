# Submitting LabelDesk to the App Store and Google Play

What the app does beyond the website (App Store Guideline 4.2, Play "webview spam" policy), and what to fill in.

## Native features (point reviewers to these)

| Feature | Where | How it works |
|---|---|---|
| Print straight to Wi-Fi / Ethernet label printers | Print screen → **Add Wi-Fi**, or designer → Print → **Add a Wi-Fi printer** | Native `LDPrinter` plugin (Swift `Network.framework` / Java socket) sends TSPL, ZPL, EPL or DPL to the printer's port 9100. No computer needed. Local-network addresses only |
| Works offline | Shown automatically when there is no internet → **Work offline** | A full copy of the designer ships in the app (`www/app.html`, built by `npm run offline`): designing, PRN preview, PDF and Wi-Fi printing work without a connection |
| Camera | Picture to label, scanning a pairing code | Native camera permission |
| Share sheet and Files | Every Save / Download / PDF | `@capacitor/share` + `@capacitor/filesystem`: save to Files, AirDrop, WhatsApp, print |
| Touch-first editing | Designer | 44 pt controls on touch screens, bottom sheet on phones, floating toolbar on the selected object |

## Review notes to paste (App Store Connect → App Review Information)

> LabelDesk designs and prints barcode labels for small manufacturers and shops. On iPhone and iPad it prints directly to Wi-Fi and Ethernet thermal label printers (TSC, Zebra, Honeywell) using the Local Network permission, with no computer in between, and keeps working offline with a built-in copy of the designer. A demo video of printing to a TSC TE244 over Wi-Fi is attached, since review devices have no label printer. Sign-in is optional: every design and print feature works without an account. If you want to test accounts, use: [DEMO EMAIL] / [DEMO PASSWORD] (two-step sign-in is off for this demo account). Account deletion: company menu → Security → Delete my account.

Fill in the demo account and attach a short screen recording of a Wi-Fi print before submitting.

## App Store Connect answers

- **Privacy policy URL:** https://labeldesk.app/privacy.html
- **Account deletion URL / in-app:** in the app (company menu → Security → Delete my account) and https://labeldesk.app/delete-account.html
- **App Privacy ("nutrition label"):** Contact info → Name, Email address (linked, app functionality); User content → Photos (not linked, app functionality), Other user content (designs; linked, app functionality). Tracking: No. Matches `ios/App/App/PrivacyInfo.xcprivacy`.
- **Encryption:** `ITSAppUsesNonExemptEncryption = NO` (HTTPS and standard OS cryptography only). Confirm in App Store Connect.
- **Sign in with Apple:** not required while sign-in is email + password only. Required if a Google or other third-party sign-in is added.
- **Age rating:** 4+.

## Google Play Console answers

- **Target API level:** 36 (Android 16), set in `android/variables.gradle`.
- **Data safety:** same data as above; data encrypted in transit; users can request deletion; deletion URL https://labeldesk.app/delete-account.html.
- **Account type:** a personal developer account made after 13 Nov 2023 needs a closed test with 12 testers for 14 days before production. An organisation account (needs a D-U-N-S number) does not.

## Build

```bash
cd apps/mobile
npm ci
npm run offline          # copies public/index.html + libraries into www/ for offline use
npx cap sync
# Android: cd android && ./gradlew bundleRelease
# iOS: open ios/App/App.xcworkspace in Xcode on a Mac, set the team, Product → Archive
```

The GitHub Actions workflow (`.github/workflows/apps.yml`) runs the same steps.
