# Public pages of labeldesk.app: address, source file, priority. Add new pages here, then run make_sitemap.py.
PAGES = [
    ("/",                        "public/index.html",                 "1.0"),
    ("/app/",                    "source/designer/page.html",         "0.9"),
    ("/flipkart",                "public/flipkart-label-printer.html", "0.9"),
    ("/download/",               "public/download/index.html",        "0.8"),
    ("/pricing",                 "public/pricing.html",               "0.8"),
    ("/prn-file-viewer",         "public/prn-file-viewer.html",       "0.8"),
    ("/gs1-sunrise-2027",        "public/gs1-sunrise-2027.html",      "0.7"),
    ("/gs1",                     "public/gs1.html",                   "0.7"),
    ("/tally-barcode-labels",    "public/tally-barcode-labels.html",  "0.7"),
    ("/labeldesk-vs-bartender",  "public/labeldesk-vs-bartender.html","0.7"),
    ("/help/manual",             "public/help/manual.html",           "0.6"),
    ("/help/guides",             "public/help/guides.html",           "0.6"),
    ("/privacy",                 "public/privacy.html",               "0.3"),
    ("/redeem",                  "public/redeem.html",                "0.2"),
]
SITE = "https://labeldesk.app"

# Short page names for breadcrumbs (search results show "LabelDesk › name").
CRUMBS = {
    "/app/": "Label designer",
    "/flipkart": "Flipkart labels",
    "/download/": "Download",
    "/pricing": "Pricing",
    "/prn-file-viewer": "PRN file viewer",
    "/gs1-sunrise-2027": "GS1 Sunrise 2027",
    "/gs1": "GS1 barcodes in India",
    "/tally-barcode-labels": "Tally barcode labels",
    "/labeldesk-vs-bartender": "LabelDesk vs BarTender",
    "/help/manual": "Manual",
    "/help/guides": "Step-by-step guides",
    "/privacy": "Privacy",
    "/redeem": "Redeem a code",
}
# Pages whose <details><summary> questions become FAQ answers for Google and AI search.
FAQ_PAGES = {"/", "/pricing", "/flipkart", "/prn-file-viewer"}
# Pages listed for people but kept out of search results.
NOINDEX = set()
