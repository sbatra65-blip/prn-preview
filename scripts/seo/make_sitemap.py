"""Writes public/sitemap.xml and public/llms.txt from scripts/seo/pages.py, after refreshing each page's
search and sharing tags (seo_tags.py). Last change dates come from Git.
Run after adding or changing a public page:  python3 scripts/seo/make_sitemap.py
(then rebuild the designer with python3 source/designer/build.py if /app/ changed)"""
import html, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from pages import PAGES, SITE, NOINDEX
import seo_tags
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
seo_tags.main()
def lastmod(path):
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", path], capture_output=True, text=True).stdout.strip()
    return d or subprocess.run(["date", "+%Y-%m-%d"], capture_output=True, text=True).stdout.strip()
rows = [f"  <url><loc>{SITE}{u}</loc><lastmod>{lastmod(f)}</lastmod><priority>{p}</priority></url>" for u, f, p in PAGES if os.path.exists(f) and u not in NOINDEX]
open("public/sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(rows) + "\n</urlset>\n")
print(f"public/sitemap.xml: {len(rows)} pages")

# llms.txt: a plain summary for AI assistants and AI search (https://llmstxt.org)
def meta(f, pat):
    m = re.search(pat, open(f, encoding="utf-8").read(), re.S)
    return html.unescape(re.sub(r"\s+", " ", m.group(1))).strip() if m else ""
intro = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "llms_intro.md"), encoding="utf-8").read().strip()
lines = [intro, "", "## Pages", ""]
for u, f, p in PAGES:
    if os.path.exists(f) and u not in NOINDEX:
        t = meta(f, r"<title>(.*?)</title>").split(" · ")[0]
        d = meta(f, r'<meta name="description" content="([^"]*)"')
        lines.append(f"- [{t}]({SITE}{u}): {d}")
open("public/llms.txt", "w", encoding="utf-8").write("\n".join(lines) + "\n")
print("public/llms.txt written")
