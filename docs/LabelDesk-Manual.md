# LabelDesk User Manual

**Product:** LabelDesk, the online label designer and PRN previewer
**Website:** https://labeldesk.app
**Made by:** Infinite Solutions, New Delhi
**Manual version:** 1.37 · **Last updated:** 7 December 2026

> How to keep this manual current: add a line to the **Change log** at the end whenever a feature is added or changed, update the section it affects, and raise the version number (1.0 → 1.1 for additions, 2.0 for big changes).

---

## Contents

1. [What LabelDesk does](#1-what-labeldesk-does)
2. [Getting started](#2-getting-started)
3. [The screen](#3-the-screen)
4. [Label setup: printer, size and colours](#4-label-setup-printer-size-and-colours)
5. [Adding objects](#5-adding-objects)
6. [Editing objects](#6-editing-objects)
7. [Dates, times and serial numbers](#7-dates-times-and-serial-numbers)
8. [Data: Excel, databases and records](#8-data-excel-databases-and-records)
9. [Asked when printing (data entry form)](#9-asked-when-printing-data-entry-form)
   - [GS1 Sunrise 2027 (2D codes for retail tills)](#gs1-sunrise-2027-2d-codes-for-retail-tills)
10. [Pictures and AI](#10-pictures-and-ai)
11. [PRN files: preview, paste and convert](#11-prn-files-preview-paste-and-convert)
12. [Wristbands](#12-wristbands)
13. [Printing](#13-printing)
14. [Printing from a phone](#14-printing-from-a-phone)
15. [Saving and opening designs](#15-saving-and-opening-designs)
16. [Privacy, encryption and PIN](#16-privacy-encryption-and-pin)
17. [Phones and tablets: touch gestures](#17-phones-and-tablets-touch-gestures)
18. [Keyboard shortcuts](#18-keyboard-shortcuts)
19. [Settings](#19-settings)
20. [Accounts and companies](#20-accounts-and-companies)
    - [LabelDesk Pro: licence, users and invoices](#labeldesk-pro-licence-users-and-invoices)
21. [Troubleshooting](#21-troubleshooting)
22. [Glossary](#22-glossary)
23. [Change log](#23-change-log)

---

## 1. What LabelDesk does

LabelDesk designs and prints barcode labels from any web browser on Windows, Mac, Android or iPhone. Nothing needs to be installed except the free **LabelDesk Print Agent** (or QZ Tray) on computers that print directly to a label printer.

- Design labels to the millimetre with text, 60+ barcode types, QR codes, lines, shapes, images, dates and serial numbers.
- Print to thermal label printers in their own language (TSPL, ZPL, EPL2, DPL, SBPL, Fingerprint, CPCL), or as an image or PDF to any printer.
- Open, preview and edit existing PRN printer files.
- Turn a photo of a label into an editable design or into PRN code with AI.
- Fill labels from Excel, Numbers, CSV, JSON, XML, Google Sheets, Zoho Sheet, Airtable, FileMaker, Tally, Zoho, SAP and other ERPs, and pick which records to print.
- Print wristbands, LMPC, GS1, courier, address, pharma, jewellery, asset and bin labels.

---

## 2. Getting started

1. Open **https://labeldesk.app** in Chrome, Edge, Safari or Firefox and press **Open LabelDesk** (the designer itself is at **https://labeldesk.app/app/**). Once you have used LabelDesk on a device, labeldesk.app opens the designer straight away; **File → LabelDesk home page** shows the home page again.
   - **Apps:** https://labeldesk.app/download lists every option (browser, Windows app, Print Agent, Android, iPhone, Mac) and puts the one for your device first: on iPhone, Android and Mac that is **Open LabelDesk**; on Windows, **Download for Windows** or **Open in the browser**. Android and iPhone users can ask for early access there.
2. The welcome screen offers:
   - **Continue my last design**: reopens the draft kept in this browser.
   - **Describe it, get a design**: type or speak what the label should show.
   - **Design a new label**: pick printer and size, then add objects.
   - **Open a PRN file**: preview any printer file.
   - **Paste printer code**: paste TSPL, ZPL, EPL or other code.
   - **Turn a picture into PRN**: a logo becomes printer graphics, a label photo becomes editable code.
   - **Start from the library**: ready-made LMPC, GS1, courier, address, pharma, jewellery, asset and bin labels. Among them: **Address label (100 × 50)** (to, PIN in large type, phone, from) and **Jewellery tag with tail (100 × 16)**, shaped like a bat: a 50 × 16 mm body in two halves (item code, barcode and HUID | weights, purity, price) and a narrow 50 mm tail (shown 5 mm high) left blank; the fold line between the halves and the tag outline are **Don't print** guides (move the tail lines to match your roll). **Medicine label, 4 across (25 × 15)**: four labels on a 109 mm roll (2 mm gap, 1.5 mm edges) with name, batch, expiry, MRP, pack and a DataMatrix of the batch; it opens straight in the designer with labels across set.
   - **Recent designs**: the last 5 designs worked on in this browser.
3. To use it like an app, install it:
   - **iPhone/iPad:** Safari → Share → **Add to Home Screen**.
   - **Android:** Chrome menu → **Install app**.
   - **Windows/Mac:** Chrome or Edge address bar → **Install** icon.

   An installed app keeps its saved data more reliably, especially on iPhone.

4. **LabelDesk apps.** Native apps open the same LabelDesk, so website updates reach them at once:

   | App | Get it | Differences from the website |
   |---|---|---|
   | **Android** | Install the LabelDesk .apk (Google Play once published) | Save, Download and PDF open the share sheet: save to Files or Drive, send by WhatsApp, or print. Camera for Picture to label |
   | **iPhone / iPad** | TestFlight, then the App Store once published | Same as Android |
   | **Windows** | Download and run **LabelDesk.exe** (about 12 MB) from https://labeldesk.app/download/LabelDesk.exe | Its own window and Start-menu icon, remembers its size. **Print Agent built in**: prints straight to installed and network printers with no QZ Tray. Other websites open in your browser; files save to Downloads |

   Without internet the Android and iPhone apps offer **Work offline**: a copy of the designer built into the app. Designing, PRN preview, PDF and Wi-Fi printing work; AI, cloud designs and sign-in come back with **Go online**. The offline copy keeps its own drafts on the phone; move designs between them as .ldl files. The Windows app shows **Try again**.
   The phone apps print straight to Wi-Fi and Ethernet label printers (see [section 14](#14-printing-from-a-phone)).

---

## 3. The screen

| Area | What it holds |
|---|---|
| **Top bar** | Logo, **File** menu, ribbon tabs (Edit, Insert, Data, View, Tools); at the right your company, light / dark and the round **?** (Help) in the top-right corner |
| **Ribbon** | Buttons for the chosen tab. Buttons with ▾ open a menu; ▸ in a menu opens a sub-menu |
| **Describe bar** | Type or speak a label description (English or Hindi), then **Design it**. Tick **change current** to edit the open design instead of starting a new one. On phones it is behind the ✨ button |
| **View controls** | Show (As designed / Portrait / Landscape), Grid, Snap, Zoom −, Fit, 1:1, + |
| **Canvas** | The label on its liner, with rulers in mm. Label size, printer and dpi are in **File → Label setup** |
| **Properties panel** | Two tabs. **Properties**: a header with the object's name (repeated names are numbered: Box 1, Box 2), **Duplicate** and **Delete**, then sections you can fold: Position, the object's own settings (Text, Barcode, 2D code…), Digits under the bars, Data source, Colour and Rotation. **Objects**: every object, top first; tap one to edit it (Alt+↓ / Alt+↑ steps through them). On phones it is the bottom sheet |
| **Floating bar** | Appears above the selected object with the everyday settings: text and size for text; type, data and digit size for barcodes; turn 90°; **All settings** opens the full section in the panel. On phones it sits at the foot of the label area |

### Ribbon tabs

| Tab | Buttons |
|---|---|
| **File** (menu) | New design · New wristband ▸ · Label setup… · Open ▸ (Recent, My designs, .ldl file, paste code) · Save ▸ (cloud, .ldl, Share…, .prn, PNG) · Print label… · Print more ▸ · Settings ▸ · LabelDesk home page · Download the apps · Privacy policy |
| **Edit** (opens first) | Quick insert: **Text** · **Barcodes ▾** · **Image** · **Database ▾** (same as Data → Connect) · **Print** · Clipboard ▾ (paste, copy, duplicate, delete) · Undo · Redo · Font · Size (pt) · Bold · Italic · Curve ▾ · Don't print · Align ▾ · Order ▾ · Rotate ▾ |
| **Insert** | Text ▾ · Date & time ▾ · Barcodes ▾ · Image · Line or box ▾ · Shapes ▾ · Picture ▾ (Picture to label, Picture to PRN) · Background |
| **Data** | Connect ▾ (files, Google Sheets, Zoho Sheet, Airtable, FileMaker, Zoho Inventory, Tally, ERPs, office databases) · data source info · Records · fields · Serial number |
| **View** | Show ▾ (As designed, Portrait, Landscape, Grid) · Zoom ▾ (in, out, fit, actual size, calibrate) |
| **Tools** | Designer · Preview · Printer files ▾ · Templates · Check ▾ (LMPC check, GS1 guide) |

**On a phone** the top menu has two lines: LabelDesk and the light / dark button, then **File · Edit · Insert · Data · View · Tools** in large text. The ribbon is folded away so the label gets the screen: tap a tab to open its tools as large tiles over the label; the panel closes when you pick a tool, tap outside it, or tap the tab again. Tablets and computers show the full ribbon.

Right-click (or long-press on a phone) on an object for its menu. Right-click or double-click empty canvas for the **Insert** menu.

In every window the main button is on the right, with **Cancel** to its left; ✕ at the top right closes the window.

### Help

Every window has a round **?** button. On a Mac or PC it sits at the bottom-left of the window, and help opens as a panel beside the window's fields, so nothing is covered; **Hide** or **?** again closes it. On a phone **?** is at the top of the window, left of ✕, and help opens as a half sheet from the bottom; **Done** closes it. Help shows what the window does, the steps, tips, and **Open full guide** (this manual or the step-by-step guides, online at https://labeldesk.app/help/manual.html and https://labeldesk.app/help/guides.html). ⌘? (Ctrl+? on Windows) opens help for the window in front.

The **Help** menu (the round **?** in the top-right corner of the top bar, on every screen) has: **Search help…**, **Help for this screen**, **Step-by-step guides**, **LabelDesk manual**, **How to connect data…**, **Keyboard shortcuts** (Touch gestures on a phone) and **What's new**.

Windows show only what you fill in and real warnings, in one line with a button (for example "Print Agent isn't running on this computer · Download · Try again"). Settings you change rarely are folded under a heading with ›: click it to open them. On touch screens (iPad, phones, touch laptops) buttons and fields are at least 44 points tall and text is 16 px, so they are easy to tap and the screen does not zoom when you type.

**Light or dark:** the moon / sun button at the top right switches the designer between light and dark mode, and LabelDesk remembers the choice on this device. **File → Settings → Appearance** also offers **Automatic (match this device)**, which follows the phone or computer setting. The label itself always stays white, because it shows the paper. The website pages have the same button and share the choice.

Hover over a button to see its name and shortcut. With the keyboard, Tab to a button to see the same tip. Tips don't pop up on their own when a window opens, and phones and tablets don't show them.

---

## 4. Label setup: printer, size and colours

Open with **File → Label setup…**.

**Printer**
- **Printer:** TSC, Zebra, Honeywell, Printronix, SATO, Citizen, Godex and others, including wristband printers.
- **Language:** the printer's command language, for example TSPL for TSC or ZPL for Zebra.
- **Resolution:** 203, 300 or 600 dpi.
- The note under the printer shows its print width and what it can do.

**Label and media**
- **Stock size:** common sizes that fit the printer, grouped by labels across, plus a **Wristbands** group. Sizes a little wider than the print head are listed with "wider than the print head" (the outer edge of the last label won't print).
- **Label width** and **height** in mm, **labels across**, **gap** between labels, **edge** margin, and the **liner** width.
- Type the width of **one label** (for example 25). Changing labels across, the gap or the edge keeps each label's width and works out the liner, e.g. 25 × 15 mm, 4 across, 2 mm gap, 1.5 mm edges → 109 mm liner. Typing the liner width instead shares it between the labels.
- **Turn label 90°** switches portrait and landscape.
- The note shows how many stock sizes fit the chosen printer.

**GS1 Sunrise 2027**
- **Add a GS1 2D code (QR or DataMatrix) next to EAN and UPC barcodes:** on by default for new and generated designs. Untick it to remove the added 2D codes (Undo brings them back).
- **Digital Link domain:** the web address in the QR code, e.g. `https://id.yourbrand.in` if you run product pages; empty uses GS1's `https://id.gs1.org`. Remembered for the next designs.
- **Sunrise check** opens the check (see [GS1 Sunrise 2027](#gs1-sunrise-2027-2d-codes-for-retail-tills)).

**Colours**
- Label colour, print colour, and **Background…** (colour, gradient or picture).
- Backgrounds show on screen, in PDF and in image printing. Thermal printer commands print black only.

Out-of-range numbers are corrected automatically and a yellow note says what was used. The form updates the label as you type. **Colours and background** and **GS1 Sunrise 2027** are folded: click their name to open them. Close with **Done**, ✕ or Esc.

---

## 5. Adding objects

Use **Insert** on the ribbon, the right-click Insert menu, or double-click empty canvas.

| Object | Notes |
|---|---|
| **Text** | One line. Printer font prints sharpest; 60+ screen fonts and your own uploaded fonts are available |
| **Paragraph** | Text that wraps inside a box |
| **Date & time** | See [section 7](#7-dates-times-and-serial-numbers) |
| **Barcodes** | 1D (Code 128, Code 39, EAN-13, EAN-8, UPC-A, ITF-14 and more), 2D (QR, DataMatrix, PDF417, Aztec), GS1-128 with AI builder, Contact QR (vCard) |
| **Image** | BMP, JPG or PNG; logos print as printer graphics |
| **Line or box** | Lines, boxes, and guide lines that are not printed. A box can be **filled** (Colour section → Fill: Colour or Gradient, with From / To colours and an angle; Outline on or off). Thermal printers print a dark fill solid in the print colour and leave a light fill out; PDF and colour printers show it as set |
| **Shapes** | Rounded box, oval, star, hexagon and more; text can sit inside a shape or follow its outline |
| **Picture** | Picture to label (AI) or Picture to PRN, see [section 10](#10-pictures-and-ai) |
| **Background** | Colour, gradient or picture behind the label |

Tip: when a PRN file or picture is brought in, "MRP: 120.00" is split into two objects (label and value) so they line up neatly.

---

## 6. Editing objects

- **Select:** click or tap. Shift+click to select several, Ctrl+A for all. Tab moves to the next object. Or pick it in the **Objects** tab of the properties panel; objects under others or very small are easy to reach this way.
- **Move:** drag, or use arrow keys (Shift+arrow for bigger steps). **Snap** in View controls step size.
- **Alignment guides:** while you drag, an object that lines up with another object (left, centre or right edge; top, middle or bottom) is pulled into line and a **red** guide line shows; a **blue** line means it lines up with the label's edge or centre. Phones give a small vibration where supported. Hold **Alt** while dragging to place freely.
- **Resize:** drag any of the four round corner handles; the opposite corner stays where it is (lines have one handle, at the end). On phones and tablets the handles are large, and the bar under the label has **Size − / +** (10% a tap); pinching on the selected object also resizes it.
- **Edit text:** double-click (double-tap on phones): two quick clicks or taps without moving. Dragging an object, even straight after selecting it, only moves it and never opens the text for editing.
- **Font and size:** Edit tab → Font and pt box, or right-click → Font.
- **Bold, Italic:** work with screen fonts. Printer fonts use their own weight.
- **Curve:** Straight, Arch up, Arch down.
- **Align:** Left, Centre, Right, Top, Middle, Bottom on the label, or space several objects evenly.
- **Order:** Bring to front, Forward, Backward, Send to back.
- **Rotate:** 90° right, 90° left, Straighten, or any angle in properties.
- **Don't print:** keeps the object on screen only, for notes and guides.
- **Delete:** Del key, Clipboard → Delete, or right-click → Delete. Ctrl+Z undoes it.

### Properties panel

Shows position (X, Y), size, rotation, font, alignment and **Content comes from**:

- **Typed text:** what you type.
- **A field:** a database column or an "asked when printing" field.
- **Serial number:** counts up or down on each label.
- **Date or time:** today, expiry, clock (section 7).
- **Built from parts:** combine text, fields, dates, serials and special characters, for example `Batch-` + batch field + `-` + date.

---

## 7. Dates, times and serial numbers

### Insert a date or time

**Insert → Date & time ▾**

- **Date ▸** 15 formats, for example DD/MM/YYYY, DD-MM-YY, DDMMYY, YYYYMMDD, MM/YY, MMM-YY, DD MMM YYYY.
- **Time ▸** 7 formats, for example 19:45, 19:45:25, 07:45 PM, 1945.
- **Date and time ▸** combined formats.
- **Manufacturing date (MFG)**, **Expiry date** (today + 6 months), **Best before** (today + 30 days), **Packed on**.
- **Custom format…**

### Date and time settings (properties panel)

| Setting | Choices |
|---|---|
| Type | Date · Time · Date and time |
| Format | Pick from the list or **Custom format…** |
| Add or subtract | Days, months, years (date); minutes, hours (time). Use a minus number to go back |
| Takes the date and time | **When printing starts** (same on all labels of the job) · **Each label, when LabelDesk sends it** · **Printer's own clock** (Zebra ZPL printers with a clock) · **Fixed: taken once and kept**, with **Take now** and a date-time picker |
| Text before / after | For example `EXP: ` |

### Custom format codes

| Code | Prints | Code | Prints |
|---|---|---|---|
| YYYY / YY | 2026 / 26 | HH / H | 19 / 19 (24-hour) |
| MMMM / MMM | November / NOV | hh / h | 07 / 7 (12-hour) |
| MM / M | 11 / 11 | mm / ss | minutes / seconds |
| DD / D | 05 / 5 | A / a | PM / pm |
| DDD | day of year 001–366 | WW | week 01–53 |
| dddd / ddd | Wednesday / WED | Q | quarter 1–4 |

Put words in **[square brackets]** so their letters print as typed: `[Batch] YYDDD` → Batch 26329.

The Zebra printer clock knows only YYYY, YY, MMM, MM, DD, HH, hh, mm, ss and A. For other codes, or for other printer languages, LabelDesk fills the value in as each label is sent.

### Serial numbers

**Data → Serial number** (or Content comes from → Serial number): start value, step, number of digits, count up or down, change every N labels, and text before or after.

---

## 8. Data: Excel, databases and records

### Connect

**Data → Connect ▾**
The menu lists every source in one place, in sections:

| Section | Items | Notes |
|---|---|---|
| **Files** | **Excel, Numbers or CSV file…** · **JSON or XML file…** | .xlsx, .xls, .ods, **.numbers** (Apple Numbers on Mac, iPhone, iPad), .csv, .json, .xml. LabelDesk reads the first table on the first sheet. A Numbers file saved as a package (a folder): in Numbers choose File → Advanced → Change File Type → Single File |
| **Online sheets** | **Google Sheets…** · **Zoho Sheet…** | Paste the sheet's link. LabelDesk keeps the link with the design and reads the latest rows **before every print**; **Get latest rows** on the Data tab refreshes while designing. Google: share as *Anyone with the link → Viewer*. Zoho Sheet: *Share → Publish* with *Allow download* (CSV) and paste the downloadable link. Needs sign-in. Without internet at print time, the rows read last are used |
| **Business apps** | **Airtable…** · **FileMaker…** · **Zoho Inventory…** · **Tally export…** | Airtable: a personal access token with data.records:read and the table's address. FileMaker: FileMaker Server on the internet with the Data API on, a file, a layout and an account with the fmrest privilege (FileMaker Pro on one Mac or FileMaker Cloud: export as Excel or CSV). Saved once per company by the owner or admin, passwords sealed; anyone presses **Load** |
| **ERP and databases** | **SAP, Oracle or other ERP…** · **Office database (SQL, ODBC)…** | ERP and web API connections need the ERP add-on; office databases: see the help |
| | **Saved connections…** · **How to connect…** · **Disconnect** | How to connect opens step-by-step help for every source; in each Connect window **?** shows that source's steps. Disconnect: objects keep their field links and show sample values |

After connecting, link an object to a column with **Content comes from → field**.

Connecting to any data is part of **LabelDesk Pro** once licensing is switched on (see [section 20](#labeldesk-pro-licence-users-and-invoices)). The **14-day trial** covers files (Excel, Numbers, CSV, JSON, XML), Google Sheets, Zoho Sheet, Airtable, FileMaker, Tally exports and Zoho Inventory; none of these need the ERP add-on. Office databases need paid Pro. Cloud ERP and web API connections (SAP, Oracle, Business Central, Odoo, HubSpot, any web API) need paid Pro plus the **ERP add-on**, one per ERP system, with an optional one-time setup. Designs that already hold data keep it.

### Pick records to print

**Data → Records** (or in the Print window) shows the rows.
- Tick rows, or type a selection: `1,3,5-9,14-25(3)`.
  - `5-9` = records 5 to 9.
  - `(3)` = 3 copies of each label in that range.
- **Filters:** column, condition and value. Several filters can be combined.
- **Ask in words:** type or speak, for example "MRP above 500 and name has rice, 2 copies each".
- **Preview selected labels** shows them page by page before printing.

---

## 9. Asked when printing (data entry form)

Use this for details typed in at print time, such as a patient name, a batch number or a weight.

1. Select the object → **Content comes from → Asked when printing**.
2. Set the **question**, **type** (text, number, date, list, scan), maximum length, **required**, and **keep last value**.
3. When you press **Print**, the form appears in the print window.
4. **Print and next** prints and clears the form for the next label. Values marked "keep" stay filled in.

### GS1 Sunrise 2027 (2D codes for retail tills)

Retail tills are moving to 2D barcodes by the end of 2027. Until most tills read them, packs carry both: the EAN-13 / UPC-A stays, and a 2D code carries the same GTIN plus batch and date.

- **Added for you:** designs made with **Describe it**, **Picture to label** and the **library** get the 2D code automatically when they have an EAN-13, UPC-A or EAN-8 with a complete number. To add one yourself: **Insert → Barcode → GS1 Sunrise 2D code (follows the EAN / UPC)**, or tick the box in Label setup.
- **Which code:** labels 40 mm wide and 30 mm high or more get a **QR Code with GS1 Digital Link** (tills read it, and phones open your product page); smaller labels get a **GS1 DataMatrix**. Change it in the properties panel: QR Code with GS1 Digital Link, GS1 DataMatrix, or Data Matrix with GS1 Digital Link.
- **Its data follows the label:** the GTIN comes from the EAN/UPC, the batch from the "Batch / Lot" text, and the expiry (AI 17) or best-before (AI 15) date from the "EXP / Use by / Best before" text or date object. Change them, or print from Excel, and the 2D code changes with them. Example: `https://id.gs1.org/01/08901234567890/10/B2611A?17=271205`.
- **Size and place:** module size in whole printer dots at the GS1 target of about 0.5 mm (never under 0.396 mm), with a clear quiet zone (4 modules for QR, 1 for DataMatrix), within 50 mm of the linear barcode. **Re-size and re-place** in the properties panel does it again after you move things; changing the resolution re-sizes it.
- **Type data by hand** stops the 2D code following the label.

**Sunrise check** (Tools → Check ▾ → GS1 Sunrise 2027 check, or Label setup) lists: EAN/UPC present and valid, 2D code present, same GTIN in both, GTIN check digit, dates in YYMMDD, batch characters, Digital Link address, module size, quiet zone, distance from the linear barcode, whether the printer language draws the 2D code itself (TSPL, ZPL), and whether the data follows the label. Print quality still needs a barcode verifier (ISO/IEC 15415).

---

## 10. Pictures and AI

- **Describe it, get a design:** type or speak, for example "100×50 mm rice bag label with MRP, batch and EAN-13". Tick **change current** to adjust the open design, for example "make the MRP bigger".
- **Picture to label (AI):** photograph an existing label. AI rebuilds it as editable objects, with barcodes and QR data read from the picture.
- **Picture to PRN:** choose language and dpi. A logo becomes a printer graphic; a label photo becomes printer code.

AI uses a monthly allowance per account or company. The picture is used only to build the design.

---

## 11. PRN files: preview, paste and convert

- **Open .prn:** Tools → Printer files → Open .prn…, or the welcome card. Or drop the file on **https://labeldesk.app/prn-file-viewer**: it opens in the viewer (after sign-in, if asked).
- **Paste printer code:** paste TSPL, ZPL, EPL2, DPL, SBPL, Fingerprint/DP or CPCL code.
- **Preview** shows the label exactly as the printer will print it, with the language detected automatically.
- **Edit in designer** (or **Bring into designer**) converts the code into editable objects.
- **Download .prn** (File → Save) writes the current design as printer code.
- **Files from BarTender and Seagull drivers** (with `<xpml>` lines) open as normal; set-up blocks before the label are skipped.
- **Resolution:** a file gives positions in dots but the label size in mm. If no dpi is in the file name, LabelDesk picks the resolution at which everything fits on the label (for example 300 dpi) and says so.
- **What comes into the designer:** text (including rotated text), barcodes, QR and DataMatrix codes, lines, boxes, circles and ovals, and logos stored in the file. A logo kept in the printer's memory (`^XG` without the graphic in the file) shows as a dashed box; add the logo with **Insert → Image**.

---

## 12. Wristbands

**File → New wristband ▸**

| Band | Size | Contents |
|---|---|---|
| Hospital: adult | 30 × 279 mm | Name, MRN, date of birth, sex, ward/bed, admission date, Code 128 and DataMatrix of the MRN |
| Hospital: child | 25 × 178 mm | Same as adult, smaller text |
| Hospital: infant | 25 × 152 mm | Name, MRN, date of birth, sex, Code 128 |
| Event or entry pass | 25 × 254 mm | Event, guest, valid date, running number, entry QR |
| Blank | 25 × 254 mm | Empty band |

- Printers: Zebra ZD510-HC and HC100 (300 dpi, ZPL), or any desktop printer loaded with wristband rolls.
- The design runs along the band; the screen shows it the readable way round.
- Patient details are **asked when printing**, so they are never stored in the design. Use **Print and next** for the next patient.
- Do a test print first: the printable area after the clasp differs between brands.

---

## 13. Printing

Click **Print** at the start of the **Edit** tab (the ribbon shown when LabelDesk opens), or **File → Print label…**, or press Ctrl+P.

**Print modes**

| Mode | Use for |
|---|---|
| **Printer commands** | Thermal label printers. Sharpest and fastest. Needs the LabelDesk Print Agent (or QZ Tray) on the computer |
| **Image via driver** | Any printer with a Windows/Mac driver; colour labels |
| **PDF to the printer** | Printers that print PDF, and Mac drivers |

**Print window**
- Printer, number of labels, start position, record selection, the data entry form, **Send as** and **After printing**.
- Buttons along the bottom: **?**, **Print 1 test label**, **Preview**, then **Print** (and **Print and next** with a data entry form). On a phone they are large buttons at the bottom of the screen.
- **Printer settings and fine-tuning** (folded): resolution, printer language, **Move print right / down**, **Calibrate label sensor** and **More printer tools**.
- **Save as PDF or printer file** (folded; open when no printer is found): PDF layout, label outline, **Download PDF**, **Download .prn**.
- **Label outline** for PDF and laser printing (under Save as PDF or printer file): none, square, or rounded corners.
- **After printing** (Printer commands mode, TSC TSPL and Zebra ZPL):

  | Choice | What the printer does | Needs |
  |---|---|---|
  | As set on the printer | Nothing is sent; the printer's own setting is used | — |
  | Tear off | Stops each label at the tear bar | — |
  | Peel off each label | Peels each label from the liner; the next prints when it is taken | Peeler / label dispenser |
  | Cut after every label | Cuts each label | Cutter |
  | Cut after every … labels | Cuts after the number of labels you set (e.g. every 10) | Cutter |
  | Cut once at the end of the job | One cut after the last label | Cutter |

  The choice is remembered for each printer.
- **Move print right / down** (Printer commands mode): nudges everything on the label, in mm, for this printer (negative = left / up). Use it when print sits off-centre or too low; check with **Print 1 test label**. Remembered for each printer.
- **Calibrate label sensor**: the printer feeds a few labels to measure the label and gap. Do it after loading a new roll, or when blank labels come out between labels.
- **More printer tools ▾** (next to Calibrate): **Calibrate: gap labels**, **Calibrate: black-mark labels** (TSC), **Print printer settings (self-test)**, and **Factory reset…**. LabelDesk sends the command where the printer language has one:

  | Language | Calibrate | Printer settings | Factory reset |
  |---|---|---|---|
  | TSPL (TSC) | GAPDETECT / BLINEDETECT | SELFTEST | INITIALPRINTER |
  | ZPL (Zebra, and Honeywell/Printronix in ZPL mode) | ~JC | ~WC | ^JUF (network settings kept) |
  | EPL2 | xa | U | ^default |
  | DPL (Honeywell/Datamax) | Quick media calibration | printer menu | printer menu |
  | Fingerprint (Honeywell) | TESTFEED | printer menu | printer menu |
  | SBPL (SATO), PGL (Printronix), CPCL | printer menu | printer menu | printer menu |

  Where it says "printer menu", LabelDesk shows the steps to do it on the printer. **Factory reset** asks first: it clears speed, darkness, label size, sensor type, stored fonts and logos (and, except on Zebra, perhaps the network settings). Press **Calibrate label sensor** afterwards.
- **Barcode digits** print as text at the size set in the designer (Digits size), not in the printer's own fixed digit font.
- **Text** prints at the same size and height on the label as in the designer.
- **Near the top or bottom:** the print window warns when objects are closer than 1 mm to the top or bottom edge. Labels shift by up to 1 mm as they feed, so such text can come out trimmed: move it in or make it smaller.

  The printer keeps tear, peel or cut settings for later jobs until changed. For other printer languages, and in Image or PDF mode, set tear, peel or cut on the printer or in its driver.

### Barcodes in printer files

In **Printer commands** mode each barcode is written with the printer's own barcode command where its language has one, so it prints sharp and scanners read it as the printer intended. The others are drawn at the printer's resolution and sent as a graphic, which every printer accepts. In the barcode type list, types marked **·** go as a graphic for the chosen printer language.

| Language | Printer's own command |
|---|---|
| TSPL (TSC) | Code 128, GS1-128, EAN-13, EAN-8, UPC-A, ISBN, ISMN, SSCC-18, Code 39, Code 93, Codabar, Code 11, MSI, Plessey, Telepen, ITF-14, Interleaved / Standard / Industrial 2 of 5, Postnet, Planet, QR, DataMatrix, PDF417 (and compact), MicroPDF417, Aztec, MaxiCode, GS1 DataBar (omni, truncated, stacked, stacked omni, limited) |
| ZPL (Zebra; Honeywell and Printronix in ZPL mode) | The same as TSPL except Telepen and MicroPDF417, plus USPS Intelligent Mail |
| EPL2 | Code 128, GS1-128, EAN-13, EAN-8, UPC-A, ISBN, ISMN, SSCC-18, Code 39, Code 93, Codabar, Interleaved 2 of 5, Postnet |
| DPL, Fingerprint, SBPL, CPCL, PGL | Code 128, GS1-128, EAN-13, UPC-A, ISBN, ISMN, SSCC-18, Code 39, plus QR (DPL, Fingerprint, SBPL, CPCL) and DataMatrix (DPL, Fingerprint, SBPL) |

- **Always a graphic:** Micro QR (TSPL and ZPL have no Micro QR command), UPC-E, ISSN, GS1 DataBar Expanded, HIBC, Han Xin, DotCode, Codablock F, Code 16K, Code 49 and the 4-state postal codes.
- **DPL, Fingerprint, SBPL and PGL** printer files can't hold graphics yet, so barcodes outside their list are left out with a warning. Switch those printers to ZPL mode (Honeywell, Datamax and Printronix printers accept it) or print through the driver.
- The preview reads back every command LabelDesk writes, so what you see is what the printer is sent.

### LabelDesk Print Agent (direct printing from a computer)

1. Download **LabelDesk-Print-Agent.exe** from https://labeldesk.app/download/LabelDesk-Print-Agent.exe (or the link in the print window) and run it. No admin rights are needed.
2. Not needed if you use the **LabelDesk Windows app**, which has the agent built in. Keep the separate agent for phone printing while LabelDesk is closed. It installs itself for your Windows user, adds **LabelDesk Print Agent** to the Start menu, starts with Windows, and sits in the tray near the clock. Its page opens once.
3. In LabelDesk press **Print**. The print window says "Printing through the LabelDesk Print Agent" and lists the printers installed on the computer.
4. **Network printers:** tray icon → **Open Print Agent** → **Add a network printer**: name, IP address, port 9100. They then appear in LabelDesk's print window. Network printers take Printer commands only.
5. **Send a printer file:** on the agent's page, choose a .prn file and a printer → **Print file**.
6. If the browser asks to allow labeldesk.app to reach apps on this device, choose **Allow**.
7. The agent only accepts jobs from labeldesk.app and only listens on this computer. To remove it: untick **Start with Windows** in the tray menu, **Quit**, and delete the folder `%LOCALAPPDATA%\LabelDesk Print Agent`.

**Printer tools on the agent's page** (tray icon → **Open Print Agent**, or http://127.0.0.1:41951 — also there when you use the LabelDesk Windows app): pick the printer and its language, then **Calibrate label sensor**, **Calibrate: black-mark labels**, **Print printer settings** or **Factory reset printer…** (type RESET to confirm). Same commands as the table above.

**Reset the Print Agent…** (agent's page → Settings) removes the network printers added there and the phone pairing, as on a fresh install. Printers installed in Windows are not touched.

Windows may say "Windows protected your PC" on first run until the agent is code-signed: **More info → Run anyway**.

### QZ Tray (alternative)

LabelDesk still works with QZ Tray when the Print Agent is not running.

1. Install **QZ Tray** (free) on the Windows or Mac computer connected to the printer.
2. Start it. On the first print, allow labeldesk.app when QZ Tray asks.
3. LabelDesk lists the printers installed on that computer.

**Office, laser and inkjet printers:** use Image or PDF mode. Turn on a label outline to see the cut lines.

---

## 14. Printing from a phone

- **Phone print screen** (File → Print more): pick a design, fill in fields, print.
- **Print station** (on the PC next to the printer): File → Print more → Print station. It shows a pairing code or QR. Phones scan it once, and their jobs then print on that PC's printer.
- **With the Print Agent:** in the Print station window click **Let the Print Agent receive**. Phone jobs then print even when no browser is open on the PC, as long as the PC is on. The agent's page shows the printer used and recent jobs.
- **Make a new pairing code** disconnects old phones; they must scan again.
- **Wi-Fi printers, straight from the phone app (Android, iPhone, iPad):** label printers with Wi-Fi or Ethernet print with no computer. On the print screen tap **Add Wi-Fi**, or in the designer's print window **Add a Wi-Fi printer**: give a name, the printer's IP address (from its network-settings print) and port 9100. Choose it and press **Print**. The phone and printer must be on the same network; on iPhone allow **Local Network** when asked. Wi-Fi printers take printer commands (TSPL, ZPL, EPL, DPL). Remove one with **Remove the chosen one**.

---

## 15. Saving and opening designs

| Where | How | Lasts | Works on |
|---|---|---|---|
| **Draft in this browser** | Automatic | Until browser data is cleared | This device and browser |
| **Recent designs (last 5)** | Automatic | Same as draft | This device and browser |
| **.ldl file** | File → Save → Save as .ldl file… (Ctrl+Shift+S) | Permanent; you keep the file | Any device: File → Open → LabelDesk file (Ctrl+O) |
| **Cloud** | File → Save → Save to cloud (Ctrl+S) | Permanent | Any device after sign-in |
| **PRN** | File → Save → Download .prn | Permanent | Printer code only, not an editable design |
| **PNG image** | File → Save → Export colour image | Permanent | Picture of the label |

- A new design is named **Label** and today's date with dashes, e.g. **Label 06-12-2026**; My designs shows when each was saved the same way (06-12-2026 13:20).
- **.ldl files** are sealed with AES-256 encryption and can be sent by WhatsApp or email.
- **Share a saved label:** File → Save → **Share…** (or **Share…** in the .ldl window) seals the .ldl file and opens the share menu: AirDrop, Mail, Messages, Bluetooth, Quick Share (Nearby Share), Gmail, Google Drive, WhatsApp and the rest. It works in the Android and iPhone apps and in Safari on Mac and iPhone. Where the browser can't share files (Chrome and Edge on Windows and Android), LabelDesk saves the file and shows how to send it: Share in Finder, File Explorer (Nearby sharing) or the Files app, or attach it in Gmail or upload it to Google Drive.
- On iPhone, Safari may clear website data after a few weeks unused. Install LabelDesk to the Home Screen, and keep important designs as .ldl or in the cloud.

---

## 16. Privacy, encryption and PIN

- **Browser copies** (draft and recent designs) are always encrypted with AES-256 before they are stored.
- **Cloud designs** and **.ldl files** are encrypted on the server.
- **PIN lock:** File → Settings → **Privacy and PIN…**
  - Turn on, change or remove a PIN (4–32 characters; 8+ for strong protection).
  - LabelDesk asks for the PIN when opened, and again after it has been away for 5, 15 or 60 minutes (your choice).
  - Optional: wipe this browser's designs after 10 wrong PINs.
  - **Forgot PIN** wipes the designs kept on that device. Cloud designs and .ldl files are not affected. Nobody can recover them without the PIN.
  - **Clear LabelDesk data…** wipes this device on demand, for example on a shared PC.
- **Not covered:** uploaded fonts are stored separately.

---

## 17. Phones and tablets: touch gestures

| Gesture | Does |
|---|---|
| Pinch | Zoom in and out |
| Tap | Select an object |
| Double-tap | Edit text |
| Long-press | Object menu (delete, font, order…) |
| Long-press empty canvas | Insert menu |
| Two-finger tap | Undo |
| Three-finger swipe up | Print |
| ✨ button | Describe bar |
| Drag a round corner handle (any of the four) | Resize the selected object (or **Size − / +** in the bar) |
| Floating bar | Zoom −, Fit, +, 1:1, ? (gesture help) |

---

## 18. Keyboard shortcuts

On a Mac, use ⌘ instead of Ctrl.

| Keys | Action | Keys | Action |
|---|---|---|---|
| Ctrl+P | Print | Ctrl+S | Save to cloud |
| Ctrl+O | Open .ldl file | Ctrl+Shift+S | Save as .ldl |
| Ctrl+Z / Ctrl+Y | Undo / Redo | Ctrl+C / Ctrl+V | Copy / Paste |
| Ctrl+D | Duplicate | Del | Delete |
| Ctrl+A | Select all | Esc | Select none |
| Alt+↓ / Alt+↑ | Next / previous object in the panel list | | |
| Tab / Shift+Tab | Next / previous object | Arrows | Move (Shift = bigger step) |
| Ctrl+B / Ctrl+I | Bold / Italic | Ctrl+] / Ctrl+[ | Bigger / smaller text |
| R / Shift+R | Turn 90° right / left | Ctrl+= / Ctrl+- | Zoom in / out |
| Ctrl+0 | Fit to window | Ctrl+1 | Actual size |
| Ctrl+? | Help for the window in front | | |

---

## 19. Settings

**File → Settings ▸**
- **Privacy and PIN…:** encryption, PIN, auto-lock, clear data.
- **My fonts…:** upload TTF, OTF, WOFF or WOFF2 fonts. Fonts belong to your company and are encrypted in the cloud. LabelDesk warns about proprietary fonts; confirm you hold a licence.
- **Calibrate screen…:** hold a card or ruler to the screen so **1:1** shows labels at real size.
- **Touch gestures…:** gesture help.
- **Appearance ▸** Automatic (match this device), Light or Dark. The moon / sun button at the top right does the same in one tap.
- **Completion sounds:** short sounds when a job, import or AI design finishes.

---

## 20. Accounts and companies

These are switched on once the administrator has set up the server keys.

- **Create a free account:** email and password. A new company gets a **14-day Pro trial** for up to 5 users.
- **Two-step sign-in:** an authenticator app plus one-time backup codes.
- **Company code:** a company gets a short code. People ask to join with the code; the owner approves them and sets their role (owner, admin, designer, printer).
- **Shared by a company:** design library, fonts and an AI allowance.
- **Delete my account:** **File → Delete my account…** (or company menu → **Delete my account**): enter your password (and authenticator code), type DELETE, confirm. Your account and sign-ins go at once, and any company where you are the only member is deleted with its cloud designs, fonts, connections, invites and logs. Companies others use stay; if you were the only owner, an admin (or the longest-standing member) becomes owner, and your name, email and IP are taken off their logs, invites and licence codes. Messages you sent from that email are deleted too; GST invoices stay as the law requires. Afterwards LabelDesk offers to clear the designs kept on that device.
- **Can't sign in?** Request deletion at https://labeldesk.app/delete-account.html (also **File → Delete my account…** when signed out). The LabelDesk owner confirms by email that the request came from that address, then presses **Delete this account…** on the enquiries page; the same deletion runs. **File → Privacy policy** opens the privacy policy.

### LabelDesk Pro: licence, users and invoices

Switched on once the administrator turns on licensing. Prices: https://labeldesk.app/pricing.

| | Free | Pro |
|---|---|---|
| Price | ₹0 | ₹6,999 + GST per user per year |
| Designer, barcodes, PRN files, printing (Print Agent, QZ Tray, PDF, Wi-Fi) | ✓ | ✓ |
| Calibrate label sensor | ✓ | ✓ |
| Connecting to data: files (Excel, Numbers, CSV, JSON, XML), Google Sheets, Zoho Sheet, Airtable, FileMaker, Tally, Zoho Inventory (also in the trial) | | ✓ |
| SAP, Oracle, Business Central, Odoo, HubSpot, web APIs | | ERP add-on: ₹49,999 + GST per ERP system per year, plus one-time setup ₹25,000 + GST per system |
| GS1 Sunrise 2D codes and check | | ✓ |
| Wristbands | | ✓ |
| Print station (phones print on the office printer) | | ✓ |
| Printer tools: black-mark calibration, settings print, factory reset | | ✓ |
| Cloud designs | 3 | Unlimited |
| AI labels a month | 10 | 200 per user |
| Users | 1 | As many as bought |

A Pro feature on Free shows what it needs; the owner or admin can buy from there.

**Where:** company menu → **LabelDesk Pro** (in the Account window). It shows the plan, users used out of users bought, the renewal date and any credit.

**Buy, add users, renew** (owner or admin, on the website or the Windows app):
1. Press **Buy Pro…**, **Add users…** or **Renew…**.
2. Enter the number of users, your state (needed for GST when the company has no GSTIN) and the billing address. To claim GST input credit, save the GSTIN under **Company** first.
3. The price, GST (CGST + SGST inside Delhi, IGST elsewhere) and total are shown. Press **Pay ₹…** and pay by UPI, card or net banking on Razorpay's page.
4. Pro changes as soon as the payment is confirmed, and the invoice appears under **Invoices**. **Print or save as PDF** on the invoice.

- **Users added during the year** pay only for the days left, so every user renews on the same date.
- **ERP add-on** (**Add the ERP add-on…** / **Add an ERP system…**): one per ERP system (SAP, Oracle, Business Central, Odoo, HubSpot or any web API). Added during the year it costs only the days left, and it renews with Pro; at renewal you choose how many ERP systems to keep. The Account window shows ERP systems connected out of paid. Without it, those connections say they need the ERP add-on.
- **ERP setup service…**: Infinite Solutions maps your ERP's item fields and tests them with your ERP team, paid once per ERP system (₹25,000 + GST). Shown once the ERP add-on is bought.
- **Renew** opens 60 days before the renewal date. You can renew fewer users, but not fewer than the people in the company: remove people first.
- **Bank transfer:** ask Infinite Solutions for an invoice; the users are added when the payment arrives.
- The Android and iPhone apps don't sell Pro: buy on the website, and the apps pick it up when you sign in.

**Licence codes** (`LD-XXXXX-XXXXX-XXXXX-XXXXX`, e.g. in a printer box): https://labeldesk.app/redeem, or **LabelDesk Pro → Redeem a licence code**. A code gives one user Pro for a year. On a company that already has Pro it adds the user to the current year, and the part of the code's year after your renewal date becomes **credit**, taken off your next payment. Each code works once. Not in the iPhone app.

**Renewal and lapses:** the owner sees a reminder 15 days before the renewal date. After the date, Pro keeps working for **7 days** (red banner). Then the company is on Free: designs, library, fonts and settings are kept, and Pro comes back the moment you renew.

**Devices:** each user can be signed in on up to 3 devices; signing in on a 4th signs out the oldest.

**Offline:** the Windows app and the offline phone copy keep a pass signed by the server, valid up to 30 days, so Pro works without internet. It renews whenever they are online.

---

## 21. Troubleshooting

| Problem | Fix |
|---|---|
| "Direct printing needs the LabelDesk Print Agent" | Download and run the Print Agent (or start it from the Start menu), then **try again** |
| "The Print Agent found no printers" | Install the printer's Windows driver, or add it as a network printer on the agent's page |
| "Network printers take printer commands only" | Choose **Printer commands** in the print window, or print through an installed printer |
| "No printer found on this computer" | Check the printer is installed in Windows/Mac and switched on |
| Print is blurred or text is the wrong size | Use **Printer commands** mode and a printer font; check language and dpi in Label setup |
| Label prints offset | Check label size, gap and edge in Label setup; press **Calibrate label sensor** in the print window, then fine-tune with **Move print right / down** |
| Top or bottom text trimmed | Keep text at least 1 mm (better 1.5 mm) from the top and bottom edges; the designer marks closer objects amber. Then **Calibrate label sensor**, and use **Move print down** (negative = up) if the whole print sits high or low |
| Blank labels between printed ones | Set **Gap below** to the real gap on the roll (measure it), then **Calibrate label sensor** |
| Right edge of the last label missing | The liner is wider than the print head (e.g. 109 mm roll on a 104 mm TTP-244 Plus): move objects in from the edge, or try **Move print right** with a negative value |
| Date shows the wrong time | Check the "Takes the date and time" setting; for the printer clock, set the printer's clock |
| "Cloud storage is not switched on here yet" | Sign-in is not set up yet; use Save as .ldl |
| "Could not reach LabelDesk" | Check the internet. Designing and printing still work offline; AI and cloud need internet |
| Menus look faded on a phone | Reload the page (fixed for dark mode) |
| Forgot PIN | Use **Forgot PIN** on the lock screen; then open your .ldl or cloud copy |
| PRN preview is blank or cut off | Check the resolution (203 / 300 dpi) in the viewer; LabelDesk guesses it when the file gives the label size in mm |
| "Logo is stored in the printer" | The file only calls a logo saved in the printer. Add the logo picture with Insert → Image |
| Sunrise check: "Quiet zone … objects inside it" | Press **Re-size and re-place**, or move text away from the 2D code; on small labels make the EAN a little narrower |
| Sunrise check: module size too small | The resolution changed or the code was resized: press **Re-size and re-place** |
| "… is part of LabelDesk Pro" | The company is on Free, or its Pro has ended: the owner buys or renews under **LabelDesk Pro** |
| "… has used all … user places" when joining | All seats are taken: the owner adds users (**Add users…**) or removes someone |
| Signed out on another device | A user can be signed in on 3 devices; the 4th sign-in signs out the oldest |
| Paid but Pro did not change | Wait a minute and reopen the Account window: the payment is confirmed by Razorpay's message. If it still shows the old plan, contact Infinite Solutions (infinitesolutions.co.in) with the Razorpay payment ID |
| "Google did not share this sheet" | In Google Sheets: Share → General access → Anyone with the link → Viewer |
| Zoho Sheet: "This link opens the sheet's web page" | Use the **downloadable link** from Share → Publish with Allow download turned on |
| FileMaker refused the account | Give the account's privilege set the extended privilege **fmrest**, and switch on the Data API in Admin Console |
| Object off the label | The properties panel warns "off the label"; drag it back or reduce the size |

More help: the **?** in each window and the **Help** menu.

---

## 22. Glossary

| Term | Meaning |
|---|---|
| PRN | A file of printer commands that prints a label directly |
| TSPL / ZPL / EPL2 / DPL / SBPL / CPCL / Fingerprint | Printer command languages of TSC, Zebra, older Zebra, Datamax/Honeywell, SATO, mobile printers, Honeywell/Intermec |
| dpi | Dots per inch: 203, 300 or 600 |
| Liner | The backing paper the labels sit on |
| Gap | Space between labels on the roll |
| .ldl | LabelDesk's own encrypted design file |
| LabelDesk Print Agent | LabelDesk's own helper program that prints to installed and network printers and receives phone jobs |
| QZ Tray | Free third-party helper that lets a web page print directly to a printer |
| GS1 Sunrise 2027 | GS1's move to 2D barcodes (QR with GS1 Digital Link, GS1 DataMatrix) at retail tills by the end of 2027 |
| GS1 Digital Link | A web address that holds GS1 data, e.g. https://id.gs1.org/01/{GTIN}/10/{batch} |
| GS1 / AI | Global barcode standard; Application Identifiers such as (01) GTIN and (17) expiry |
| LMPC | Legal Metrology (Packaged Commodities) rules for labels on packaged goods in India |
| MRN | Medical record number on a patient wristband |

---

## 23. Change log

| Version | Date | Changes |
|---|---|---|
| 1.37 | 7 Dec 2026 | **Share…** for saved labels (File → Save and the .ldl window): AirDrop, Mail, Bluetooth, Quick Share, Gmail, Google Drive, WhatsApp; save-and-steps where the browser can't share files. Text boxes and lists keep their Apple heights (36 in windows, 30 in toolbars, 44 on touch screens) with the text centred, so letters are no longer cut off |
| 1.36 | 6 Dec 2026 | Library: new **Address label (100 × 50)**, **Medicine label, 4 across (25 × 15)** (opens in the designer with 4 labels across) and bat-shaped **Jewellery tag with tail (100 × 16)** with a body in two halves split by a not-printed fold line and a not-printed outline of the narrow tail; not-printed guides in library templates stay on screen, come into the designer as Don't print objects and are never sent to the printer |
| 1.35.6 | 6 Dec 2026 | Help **?** moved to the top-right corner on every screen (after the company and light / dark buttons), so it no longer overlaps the company code on phones. Account deletion: File → Delete my account… opens the delete form when signed in; deletion also removes your email from invites, licence codes and logs of companies that stay, and your contact messages; offers to clear the device afterwards; requests from the website are processed with one button on the enquiries page |
| 1.35.5 | 6 Dec 2026 | All contact requests removed: **Talk to us** (Tools and Help menus, phone help sheet), **Get an expert review** (LMPC check) and the contact form that appeared before the first download in the PRN viewer; website pages no longer point to Talk to us |
| 1.35.4 | 6 Dec 2026 | **Talk to Infinite Solutions** buttons removed from the top of the PRN viewer and the designer; **Talk to us** stays in the Tools and Help menus |
| 1.35.3 | 6 Dec 2026 | Quote requests removed: **Get a printer quote** button in the PRN viewer, "quote" wording in the Talk to us form, and the quote links on the pricing and LabelDesk vs BarTender pages. Talk to us stays for questions |
| 1.35.2 | 6 Dec 2026 | Moving objects: a tap or click followed quickly by a drag no longer opens the text for editing (and the object now moves); double-click and double-tap to edit work only when the pointer or finger stays still |
| 1.35.1 | 6 Dec 2026 | Dates shown when saving use dashes: the suggested name (Label 06-12-2026), My designs and the "saved" note when opening a .ldl file |
| 1.35 | 6 Dec 2026 | Help moved behind a **?** on every window (Mac: bottom-left, opens a panel beside the window; phone: top of the window, opens a half sheet); new **Help** menu with search, guides, manual, shortcuts and what's new; manual and guides online at labeldesk.app/help; windows trimmed to fields and one-line warnings; Print window: buttons along the bottom, **Printer settings and fine-tuning** and **Save as PDF or printer file** folded, full-screen with large buttons on phones; Label setup: **Done**, Colours and GS1 Sunrise folded; data-source guides no longer open by themselves |
| 1.34 | 6 Dec 2026 | Data → Connect menu redesigned (Apple style: one list in sections — Files, Online sheets, Business apps, ERP and databases); new sources: **Google Sheets** and **Zoho Sheet** (linked, re-read before every print, Get latest rows), **Airtable** and **FileMaker** (Data API); these and Zoho Inventory don't need the ERP add-on |
| 1.33 | 6 Dec 2026 | Data: Apple Numbers (.numbers) files connect like Excel (Mac, iPhone, iPad) |
| 1.32 | 5 Dec 2026 | Alignment guides: dragged objects snap into line with other objects (left, centre, right, top, middle, bottom) and with the label's edges and centre, shown by red / blue guide lines; Alt turns it off while dragging |
| 1.31 | 5 Dec 2026 | Resize from any of the four corners (the opposite corner stays put); phones load the update at once |
| 1.30 | 5 Dec 2026 | Label-size tag removed from the canvas (size is in File → Label setup); phones and tablets: larger resize handle that no longer opens the long-press menu, and Size − / + in the bar under the label |
| 1.29 | 5 Dec 2026 | Barcodes: each printer language uses its own barcode commands for many more types; QR / DataMatrix sent as a graphic in EPL2, PGL and CPCL. Boxes: Fill (colour or gradient). Properties header shows the object name. Background picture starts at 35% |
| 1.28 | 5 Dec 2026 | Menus: only the open menu is highlighted; choosing a tool closes the menu and phone tools panel and selects the new object; shortcuts show ⌘ ⇧ ⌥ on Mac, hidden on phones; the website marks the current page |
| 1.27 | 5 Dec 2026 | iPhone: top menu in two fixed lines with no sideways scrolling; a tab opens its tools as large tiles over the label |
| 1.26 | 5 Dec 2026 | Website and designer share one design system: the same Apple colours in light and dark, the same buttons (regular 36, large 44 for the main website actions, 44 on touch screens), fields, corners, focus ring, light/dark button and LabelDesk wordmark |
| 1.25 | 5 Dec 2026 | Designer checked against Apple's Human Interface Guidelines: one set of text sizes; section headings in normal capitals; text boxes and lists 36 points high in windows and 30 in toolbars (44 on touch screens); round ✕ close buttons; in windows Cancel sits left of the main button, which is always last on the right |
| 1.24 | 5 Dec 2026 | Dark mode: moon/sun button at the top right of the designer and of every website page switches between light and dark; File → Settings → Appearance: Automatic (match this device), Light or Dark. The label itself stays white, as it prints |
| 1.23 | 5 Dec 2026 | Button sizes made consistent (Apple guidelines): 36 points high in the app (30 for small ones), 44 on touch screens and on the website; same minimum widths; buttons side by side are the same width; one-symbol buttons are square. Download page: one **Open LabelDesk** button on iPhone, Android and Mac (Windows: Download for Windows or Open in the browser) |
| 1.22 | 5 Dec 2026 | Buttons made consistent with Apple's guidelines on every screen: blue for the main action, light grey for other actions, light blue for a suggested extra, red only for delete; same rounded corners in the app and on the website; Apple system font in menus and dialogs. Cloud ERPs need the ERP add-on |
| 1.21 | 5 Dec 2026 | Buttons, links and highlights in Apple system blue, with the Apple system font (Human Interface Guidelines); orange stays only in the logo. Guide pages: PRN file viewer, labels from Tally, GS1 Sunrise 2027, LabelDesk or BarTender; sitemap; cookie-free visitor stats; sign-in screen shows the Pro trial and price |
| 1.20 | 5 Dec 2026 | ERP add-on for SAP, Oracle and other ERPs (₹49,999 + GST per ERP system per year, renews with Pro, part-year when added) and one-time ERP setup (₹25,000 + GST per system); invoices list each item; pricing and home pages show it |
| 1.19 | 5 Dec 2026 | New home page at labeldesk.app (browser or app choice, features, pricing); the designer moved to labeldesk.app/app/ (old links, invites, installed apps and the phone print screen still work); download page at labeldesk.app/download with the right option for each device and early-access requests for Android and iPhone; File → LabelDesk home page, Download the apps |
| 1.18 | 5 Dec 2026 | Data → Connect → Step-by-step help: a guide for each data source, shown the first time a source is picked; Tally steps updated for TallyPrime (Ctrl+H Change View); sample sheet download. Trial: Excel, CSV, JSON/XML, Tally and Zoho; cloud ERPs and databases need paid Pro |
| 1.17.1 | 5 Dec 2026 | Every data connection is Pro: CSV, Excel, JSON and XML files as well as Tally, Zoho, ERPs and ODBC/SQL |
| 1.17 | 5 Dec 2026 | LabelDesk Pro licensing: Free and Pro, ₹6,999 + GST per user per year; buy, add users (charged for the days left), renew, Razorpay payment, GST invoices, bank transfers, licence codes with credit, 7-day grace, renewal reminders, 3 devices per user, offline pass; pricing and redeem pages. All switched on with licensing |
| 1.16 | 5 Dec 2026 | Properties panel: object drop-down in the header to switch the object being edited (also with nothing or several selected); Alt+↓ / Alt+↑ steps through objects; GS1 Sunrise codes named as such in lists |
| 1.15 | 5 Dec 2026 | Properties panel: Properties / Objects tabs, header with Duplicate and Delete, folding sections; floating bar on the selected object; 44-point touch controls and 16 px text on touch screens; side panel kept on tablets. Phone apps: print straight to Wi-Fi printers, Work offline copy. Accounts: Delete my account in the app and on the web; privacy policy page |
| 1.14 | 5 Dec 2026 | GS1 Sunrise 2027: generated designs with an EAN/UPC get a QR Code with GS1 Digital Link or a GS1 DataMatrix whose GTIN, batch and date follow the label (also from Excel); Label setup switch and Digital Link domain; Insert → GS1 Sunrise 2D code; Sunrise check |
| 1.13.1 | 5 Dec 2026 | Windows: LabelDesk.exe and the Print Agent show the LabelDesk logo (file, taskbar, Start menu, window, tray) and their name and version in Properties |
| 1.13 | 5 Dec 2026 | Printer tools: calibrate (gap, black mark), print printer settings and factory reset for every printer language that has a command, with on-printer steps for the rest; same tools and Reset the Print Agent on the agent's page (Print Agent and LabelDesk.exe 1.2.0) |
| 1.12 | 5 Dec 2026 | Printing: text prints at the designer size and height (was slightly smaller and lower); print window warns about objects within 1 mm of the top or bottom edge; troubleshooting row for trimmed text |
| 1.11 | 5 Dec 2026 | Printing: barcode digits and text print at the designed size (digits no longer use the printer's big built-in font; text no longer 20% larger or squeezed); print window gets Move print right/down per printer and Calibrate label sensor; TSC TTP-244 Plus/Pro, TE200, TTP-247, TTP-345 added; sizes slightly wider than the print head stay listed with a note |
| 1.10 | 5 Dec 2026 | Label setup: label width can be typed; labels across, gap and edge keep the label width and work out the liner (fixes squeezed multi-up labels such as 25 × 15 mm, 4 across); new stock size 25 × 15 mm, 4 across |
| 1.9 | 5 Dec 2026 | PRN import: BarTender/Seagull XPML files no longer come in empty; resolution guessed from label size; rotated text, boxes, circles (^GC/^GE) and printer-stored logo placeholders come into the designer; printer bitmap fonts (.FNT) and named TSPL TrueType fonts keep normal width |
| 1.8.1 | 1 Dec 2026 | Print window subtitle now names the LabelDesk Print Agent (QZ Tray as alternative) |
| 1.8 | 26 Nov 2026 | Windows app rebuilt in Go (Wails): 12 MB instead of 150 MB, Print Agent built in, download from labeldesk.app/download/LabelDesk.exe |
| 1.7 | 26 Nov 2026 | LabelDesk Print Agent (section 13): direct printing without QZ Tray, network printers by IP, phone printing with the browser closed (section 14), troubleshooting rows |
| 1.6 | 26 Nov 2026 | Android, iPhone and Windows apps (section 2): share-sheet saving on phones, Save-as dialogs and own window on Windows, offline page |
| 1.5 | 26 Nov 2026 | Edit tab ribbon starts with quick-insert buttons: Text, Barcodes ▾, Image, Database ▾ (same as the Insert tab), placed before Print |
| 1.4 | 26 Nov 2026 | Button tips: shown on hover or keyboard Tab only, not when the designer opens or on touch screens (fixes "About LabelDesk" showing on the iPhone) |
| 1.3 | 26 Nov 2026 | Print button moved to the start of the Edit tab ribbon (default tab); Don't print has its own crossed-out printer icon |
| 1.2 | 26 Nov 2026 | Orange Print button replaced by a printer icon next to the tabs and File → Print label… (with icon); phone print screen is in File → Print more |
| 1.1 | 26 Nov 2026 | Print window: After printing — tear off, peel off, cut every label, every N labels, or once per job (TSPL, ZPL) |
| 1.0 | 26 Nov 2026 | First manual: designer, Label setup in File, ribbon tabs (Edit, Insert, Data, View, Tools), date and time objects with custom formats, wristbands, recent designs, encrypted browser storage with PIN, dark-mode fix, describe bar behind ✨ on phones |
| | | *Add new rows above this line* |
