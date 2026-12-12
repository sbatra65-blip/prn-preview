"""Writes the search and sharing tags into every public page listed in pages.py.

For each page it puts one block between <!-- seo --> and <!-- /seo --> before </head>:
  - robots meta (index, large image previews)
  - Apple home-screen icon and title, theme colour and manifest where the page has none
  - Open Graph and Twitter/X card tags (title, description, share picture)
  - JSON-LD: breadcrumbs on inner pages; Organization and WebSite on the home page;
    FAQPage built from the page's <details><summary> questions where listed in FAQ_PAGES
    and the page has no FAQPage of its own.
Older og:/twitter: tags outside the block are removed so nothing is doubled.
Safe to run again: the block is replaced each time.

Run after adding or changing a public page (make_sitemap.py runs it for you):
    python3 scripts/seo/seo_tags.py
"""
import html, json, os, re, sys

sys.path.insert(0, os.path.dirname(__file__))
from pages import PAGES, SITE, CRUMBS, FAQ_PAGES, NOINDEX

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
IMG = SITE + "/img/og.jpg"

ORG = {
    "@type": "Organization", "@id": SITE + "/#org",
    "name": "Infinite Solutions",
    "url": "https://infinitesolutions.co.in/",
    "logo": SITE + "/icons/icon-512.png",
    "email": "sales@infinitesolutions.co.in",
    "telephone": "+91-98110-11467",
    "address": {"@type": "PostalAddress",
                "streetAddress": "312, Plot No. 4, Vishwadeep Building, Janakpuri District Centre, Janakpuri",
                "addressLocality": "New Delhi", "postalCode": "110058", "addressCountry": "IN"},
    "sameAs": ["https://infinitesolutions.co.in/", "https://buytscprinters.com/"],
}
WEBSITE = {"@type": "WebSite", "@id": SITE + "/#site", "name": "LabelDesk", "url": SITE + "/",
           "inLanguage": "en-IN", "publisher": {"@id": SITE + "/#org"}}


def text(s):
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s))).strip()


def faq(src):
    qs = re.findall(r"<details[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>", src, re.S)
    items = [{"@type": "Question", "name": text(q),
              "acceptedAnswer": {"@type": "Answer", "text": text(a)}} for q, a in qs if text(a)]
    return {"@type": "FAQPage", "mainEntity": items} if items else None


def block(url, src):
    title = text(re.search(r"<title>(.*?)</title>", src, re.S).group(1))
    m = re.search(r'<meta name="description" content="([^"]*)"', src)
    desc = html.unescape(m.group(1)) if m else ""
    a = lambda v: html.escape(v, quote=True)
    full = SITE + url
    tags = [
        '<meta name="robots" content="%s">' % ("noindex" if url in NOINDEX else "index, follow, max-image-preview:large, max-snippet:-1"),
        '<meta property="og:site_name" content="LabelDesk">',
        '<meta property="og:type" content="website">',
        '<meta property="og:locale" content="en_IN">',
        '<meta property="og:url" content="%s">' % a(full),
        '<meta property="og:title" content="%s">' % a(title),
        '<meta property="og:description" content="%s">' % a(desc),
        '<meta property="og:image" content="%s">' % IMG,
        '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="LabelDesk: an industrial label printer printing asset tags">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="%s">' % a(title),
        '<meta name="twitter:description" content="%s">' % a(desc),
        '<meta name="twitter:image" content="%s">' % IMG,
    ]
    # Apple and Google app/browser look: home-screen icon, address-bar colour, web app manifest
    if "apple-touch-icon" not in src:
        tags.append('<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">')
    if 'name="theme-color"' not in src:
        tags.append('<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">'
                    '<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">')
    if 'rel="manifest"' not in src:
        tags.append('<link rel="manifest" href="/manifest.webmanifest">')
    if "apple-mobile-web-app-title" not in src:
        tags.append('<meta name="apple-mobile-web-app-title" content="LabelDesk">')
    graph = []
    if url == "/":
        graph += [ORG, WEBSITE]
    else:
        name = CRUMBS.get(url) or title.split(" · ")[0].split(":")[0]
        parts = [("LabelDesk", "/")]
        if url.startswith("/help/"):
            parts.append(("Help", "/help/guides"))
        parts.append((name, url))
        graph.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(parts)]})
    if url in FAQ_PAGES and '"FAQPage"' not in src.replace(" ", ""):
        f = faq(src)
        if f:
            graph.append(f)
    if graph:
        ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, separators=(",", ":"))
        tags.append('<script type="application/ld+json">%s</script>' % ld.replace("</", "<\\/"))
    return "<!-- seo -->\n" + "\n".join(tags) + "\n<!-- /seo -->\n"


def main():
    os.chdir(ROOT)
    for url, path, _ in PAGES:
        if not os.path.exists(path):
            continue
        src = open(path, encoding="utf-8").read()
        src = re.sub(r"<!-- seo -->.*?<!-- /seo -->\n?", "", src, flags=re.S)
        src = re.sub(r'[ \t]*<meta (?:property="og:[^"]*"|name="twitter:[^"]*"|name="robots")[^>]*>[ \t]*\n?', "", src)
        i = src.lower().index("</head>")
        src = src[:i] + block(url, src) + src[i:]
        open(path, "w", encoding="utf-8").write(src)
        print("tags:", url)


if __name__ == "__main__":
    main()
