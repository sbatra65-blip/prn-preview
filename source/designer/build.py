"""Builds the LabelDesk designer and PRN viewer: source/designer/page.html + the LMPC
template files in public/templates  ->  public/app/index.html (what labeldesk.app/app serves).
Run from anywhere:  python3 source/designer/build.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SRC = os.path.join(ROOT, "public", "templates")
OUT = os.path.join(ROOT, "public", "app", "index.html")

R61a = "Rule 6(1)(a)"
META = {
    "LM-01": dict(w=50, h=38, short="Compact retail label for small packs; panel up to 100 cm², 1.5 mm text.", dm=False,
        check=[("Name and address of manufacturer / packer", 1, R61a, ""),
               ("Common or generic name", 1, "Rule 6(1)(b)", ""),
               ("Net quantity in standard units", 1, "Rule 6(1)(c)", "100 g"),
               ("Month and year of manufacture", 1, "Rule 6(1)(d)", ""),
               ("Best before date (perishable food)", 1, "Rule 6(1)(da)", ""),
               ("MRP inclusive of all taxes", 1, "Rule 6(1)(e)", ""),
               ("Unit sale price", 1, "Rule 6(11)", "Rs. 0.25 per g"),
               ("Consumer care name, address, phone, email", 1, "Rule 6(2)", ""),
               ("Country of origin", 0, "Rule 6(1)(aa)", "made in India, not required"),
               ("Letters at least 1.5 mm (panel 50–100 cm²)", 1, "Rule 7, Table I", "")]),
    "LM-02": dict(w=75, h=50, short="Standard retail label with EAN-13; panel up to 100 cm².", dm=False,
        check=[("Name and address of manufacturer / packer", 1, R61a, ""),
               ("Common or generic name", 1, "Rule 6(1)(b)", ""),
               ("Net quantity in standard units", 1, "Rule 6(1)(c)", "500 g"),
               ("Month and year of manufacture", 1, "Rule 6(1)(d)", ""),
               ("Best before date (perishable food)", 1, "Rule 6(1)(da)", ""),
               ("MRP inclusive of all taxes", 1, "Rule 6(1)(e)", ""),
               ("Unit sale price", 1, "Rule 6(11)", "Rs. 198.00 per kg"),
               ("Consumer care name, address, phone, email", 1, "Rule 6(2)", ""),
               ("Country of origin", 0, "Rule 6(1)(aa)", "made in India, not required"),
               ("Letters at least 1.5 mm (panel up to 100 cm²)", 1, "Rule 7, Table I", "")]),
    "LM-03": dict(w=100, h=75, short="Retail label with EAN-13 and GS1 DataMatrix for Sunrise 2027 dual marking.", dm=True,
        check=[("Name and address of manufacturer / packer", 1, R61a, ""),
               ("Common or generic name", 1, "Rule 6(1)(b)", ""),
               ("Net quantity in standard units", 1, "Rule 6(1)(c)", "1 kg"),
               ("Month and year of manufacture", 1, "Rule 6(1)(d)", ""),
               ("Best before date (perishable food)", 1, "Rule 6(1)(da)", ""),
               ("MRP inclusive of all taxes", 1, "Rule 6(1)(e)", ""),
               ("Unit sale price", 0, "Rule 6(11)", "1 kg pack: equals MRP per kg, not required"),
               ("Consumer care name, address, phone, email", 1, "Rule 6(2)", ""),
               ("Letters at least 2.5 mm (panel 100–500 cm²)", 1, "Rule 7, Table I", ""),
               ("GTIN in EAN-13 and GS1 DataMatrix (same GTIN)", 1, "GS1 Sunrise 2027", "not a legal requirement")]),
    "LM-04": dict(w=100, h=150, short="Imported product label, sold by number, with dimensions; 4 mm text.", dm=False,
        check=[("Name and address of importer", 1, R61a, ""),
               ("Country of origin", 1, "Rule 6(1)(aa)", "China"),
               ("Common or generic name", 1, "Rule 6(1)(b)", ""),
               ("Net quantity by number", 1, "Rule 6(1)(c), 13(5)", "1 Unit"),
               ("Month and year of manufacture", 1, "Rule 6(1)(d)", ""),
               ("MRP inclusive of all taxes", 1, "Rule 6(1)(e)", ""),
               ("Unit sale price", 0, "Rule 6(11)", "single unit: equals MRP, not required"),
               ("Dimensions of the commodity", 1, "Rule 6(1)(f)", ""),
               ("Consumer care name, address, phone, email", 1, "Rule 6(2)", ""),
               ("Letters at least 4 mm (panel 500–2,500 cm²)", 1, "Rule 7, Table I", "")]),
    "LM-05": dict(w=100, h=150, short="Wholesale carton label under Rule 24 with GS1-128 carton code.", dm=False,
        check=[("Name and address of manufacturer / packer", 1, "Rule 24(a)", ""),
               ("Identity of the commodity", 1, "Rule 24(b)", ""),
               ("Number of retail packages inside", 1, "Rule 24(c)", "24 packs"),
               ("Carton GTIN and count in GS1-128", 1, "GS1", "optional, for scanning"),
               ("Retail declarations on each inner pack", 0, "Rule 6", "printed on the retail packs")]),
}
KEYS = {"TSPL_203": "TSPL_203dpi", "TSPL_300": "TSPL_300dpi", "ZPL_203": "ZPL_203dpi", "ZPL_300": "ZPL_300dpi",
        "EPL2_203": "EPL2_203dpi", "PGL_203": "PGL-Printronix_203dpi", "PGL_300": "PGL-Printronix_300dpi",
        "TSPL_600": "TSPL_600dpi", "ZPL_600": "ZPL_600dpi", "PGL_600": "PGL-Printronix_600dpi"}

data = []
for code, m in META.items():
    files = {k: open(f"{SRC}/{code}/{code}_{v}.prn", encoding="utf-8").read() for k, v in KEYS.items()}
    data.append(dict(code=code, w=m["w"], h=m["h"], short=m["short"], hasDM=m["dm"], files=files,
                     checklist=[list(c) for c in m["check"]]))

html = open(os.path.join(HERE, "page.html"), encoding="utf-8").read().replace("__DATA__", json.dumps(data))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w", encoding="utf-8", newline="\n").write(html)
print(len(html), "bytes")
