// Builds the offline copy of LabelDesk that ships inside the phone apps (www/app.html).
// The apps open labeldesk.app when online; without internet, the "Work offline" button opens this copy:
// designing, PRN preview and Wi-Fi printing work; AI, cloud and sign-in need the internet.
// Run: npm run offline   (after building public/app/index.html)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url)), app = join(here, ".."), www = join(app, "www"), nm = join(app, "node_modules");
const vendor = {
  "https://cdn.jsdelivr.net/npm/bwip-js@4.5.1/dist/bwip-js-min.js": ["bwip-js/dist/bwip-js-min.js", "bwip-js-min.js"],
  "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js": ["jspdf/dist/jspdf.umd.min.js", "jspdf.umd.min.js"],
  "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js": ["xlsx/dist/xlsx.full.min.js", "xlsx.full.min.js"],
  "https://cdn.jsdelivr.net/npm/@zxing/browser@0.2.1/umd/zxing-browser.min.js": ["@zxing/browser/umd/zxing-browser.min.js", "zxing-browser.min.js"],
};
mkdirSync(join(www, "vendor"), { recursive: true });
let html = readFileSync(join(app, "..", "..", "public", "app", "index.html"), "utf8");
for (const [url, [src, name]] of Object.entries(vendor)) {
  copyFileSync(join(nm, src), join(www, "vendor", name));
  html = html.split(url).join("./vendor/" + name);
}
mkdirSync(join(www, "icons"), { recursive: true });
for (const f of readdirSync(join(app, "..", "..", "public", "icons"))) copyFileSync(join(app, "..", "..", "public", "icons", f), join(www, "icons", f));
copyFileSync(join(nm, "@fontsource/roboto-condensed/files/roboto-condensed-latin-700-normal.woff2"), join(www, "vendor", "roboto-condensed-700.woff2"));
const banner = `<script>window.LD_OFFLINE = true;</script>
<style>@font-face{font-family:"Roboto Condensed";font-weight:700;font-style:normal;src:url(./vendor/roboto-condensed-700.woff2) format("woff2")}
#ldOffBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));z-index:99999;display:flex;gap:10px;align-items:center;padding:4px 4px 4px 14px;border-radius:999px;background:#111827;color:#f9fafb;font:500 14px system-ui,sans-serif;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.25)}
#ldOffBar button{min-width:44px;min-height:44px;border:0;background:none;color:#9ca3af;font:600 18px system-ui;cursor:pointer}
#ldOffBar a{min-height:44px;display:inline-flex;align-items:center;padding:0 14px;border-radius:999px;background:#ea580c;color:#fff;text-decoration:none;font-weight:600}</style>`;
const bar = `<div id="ldOffBar" role="status">Working offline <a href="https://labeldesk.app/?app=1">Go online</a><button type="button" aria-label="Hide" onclick="this.parentNode.remove()">×</button></div>`;
html = html.split('"/icons/').join('"./icons/');
html = html.replace("<head>", "<head>\n" + banner).replace(/<\/body>/i, bar + "\n</body>");
writeFileSync(join(www, "app.html"), html);
console.log("www/app.html written,", Math.round(html.length / 1024), "KB, vendor libraries copied");
