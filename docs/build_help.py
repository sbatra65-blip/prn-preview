#!/usr/bin/env python3
"""Turn docs/*.md into public/help/manual.html and public/help/guides.html (run after editing the docs)."""
import re, html, pathlib, markdown
from markdown.extensions.toc import TocExtension
root = pathlib.Path(__file__).resolve().parent.parent
def slug(value, sep):  # GitHub-style ids, so manual links like #8-data-excel-databases-and-records work
    v = re.sub(r"[^\w\- ]", "", value.strip().lower())
    return re.sub(r" ", "-", v)
PAGES = [("LabelDesk-Manual.md", "manual.html", "LabelDesk manual"), ("LabelDesk-Step-by-Step-Guides.md", "guides.html", "LabelDesk step-by-step guides")]
for src, out, title in PAGES:
    md = (root / "docs" / src).read_text()
    body = markdown.markdown(md, extensions=["tables", "sane_lists", TocExtension(slugify=slug)])
    other = [p for p in PAGES if p[1] != out][0]
    page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(title)}: how to design and print labels with LabelDesk.">
<link rel="canonical" href="https://labeldesk.app/help/{out[:-5]}"><link rel="stylesheet" href="/theme.css"><script src="/theme.js"></script>
<style>
body{{margin:0;font:16px/1.6 -apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",system-ui,sans-serif;background:var(--bg,#f5f5f7);color:var(--ink,#1d1d1f)}}
header{{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:16px;padding:10px 20px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#d2d2d7)}}
header a{{color:var(--ink,#1d1d1f);text-decoration:none;font-weight:600}} header nav{{display:flex;gap:16px;margin-left:auto;align-items:center}} header nav a{{font-weight:500;color:var(--accent-ink,#0058b9)}}
main{{max-width:880px;margin:0 auto;padding:24px 20px 80px}} h1{{font-size:32px;line-height:1.2}} h2{{font-size:24px;margin-top:40px;scroll-margin-top:70px}} h3{{scroll-margin-top:70px}}
a{{color:var(--accent-ink,#0058b9)}} code{{background:var(--fill,#e8e8ed);padding:1px 5px;border-radius:5px;font-size:.92em}}
table{{border-collapse:collapse;width:100%;display:block;overflow-x:auto;font-size:14px;margin:12px 0}} th,td{{border:1px solid var(--line,#d2d2d7);padding:6px 10px;text-align:left;vertical-align:top}} th{{background:var(--fill,#e8e8ed)}}
blockquote{{margin:0;padding:8px 14px;border-radius:8px;background:var(--fill,#e8e8ed)}} hr{{border:0;border-top:1px solid var(--line,#d2d2d7);margin:32px 0}}
:target{{background:color-mix(in srgb,var(--accent,#0071e3) 12%,transparent);border-radius:6px}}
</style></head><body>
<header><a href="/"><img src="/icons/icon.svg" alt="" width="24" height="24" style="vertical-align:middle;border-radius:6px"> Label<span style="color:#0071e3">Desk</span></a>
<nav><a href="/help/{other[1]}">{'Step-by-step guides' if out == 'manual.html' else 'Manual'}</a><a href="/app/">Open LabelDesk</a></nav></header>
<main>{body}</main></body></html>"""
    (root / "public" / "help" / out).write_text(page)
    print("wrote", out)
