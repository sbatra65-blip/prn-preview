"""Writes public/sitemap.xml from scripts/seo/pages.py, with each page's last change date taken from Git.
Run after adding or changing a public page:  python3 scripts/seo/make_sitemap.py"""
import os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from pages import PAGES, SITE
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
def lastmod(path):
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", path], capture_output=True, text=True).stdout.strip()
    return d or subprocess.run(["date", "+%Y-%m-%d"], capture_output=True, text=True).stdout.strip()
rows = [f"  <url><loc>{SITE}{u}</loc><lastmod>{lastmod(f)}</lastmod><priority>{p}</priority></url>" for u, f, p in PAGES if os.path.exists(f)]
open("public/sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(rows) + "\n</urlset>\n")
print(f"public/sitemap.xml: {len(rows)} pages")
