# LabelDesk Step-by-Step Guides

**Website:** https://labeldesk.app
**Guide version:** 1.39 · **Last updated:** 8 December 2026
See also: **LabelDesk-Manual.md** for every feature in detail.

> To keep these guides current: when a screen or button changes, update the step that mentions it and add a line to the change log at the end.

---

## Contents

- [Before you start (all guides)](#before-you-start-all-guides)
- [Guide 1: New label by placing objects](#guide-1-new-label-by-placing-objects)
- [Guide 2: New label from a picture (AI)](#guide-2-new-label-from-a-picture-ai)
- [Guide 3: New label from a PRN file or printer code](#guide-3-new-label-from-a-prn-file-or-printer-code)
- [Guide 4: Picture to PRN (logo or label photo)](#guide-4-picture-to-prn-logo-or-label-photo)
- [Guide 5: Describe it, get a design](#guide-5-describe-it-get-a-design)
- [Guide 6: Connect your data (one label per record)](#guide-6-connect-your-data-one-label-per-record)
- [Guide 7: Labels typed in at print time](#guide-7-labels-typed-in-at-print-time)
- [Guide 8: Hospital wristband](#guide-8-hospital-wristband)
- [Guide 9: Print and save](#guide-9-print-and-save)
- [Guide 10: Install the app (Android, iPhone, Windows)](#guide-10-install-the-app-android-iphone-windows)
- [Guide 11: Buy LabelDesk Pro, add users, renew, redeem a code](#guide-11-buy-labeldesk-pro-add-users-renew-redeem-a-code)
- [Guide 12: Print Flipkart shipping labels](#guide-12-print-flipkart-shipping-labels)
- [Change log](#change-log)

---

## Before you start (all guides)

1. Open **https://labeldesk.app** and press **Open LabelDesk** (or go straight to **https://labeldesk.app/app/**). To install an app instead, see **https://labeldesk.app/download** (Guide 10).
2. Know your **printer model**, its **language** (TSC = TSPL, Zebra = ZPL) and **dpi** (on the printer's sticker or self-test print), and your **label size** in mm (width × height, gap between labels).
3. To print straight to a thermal printer from a computer, run the **LabelDesk Print Agent** once (Guide 10). QZ Tray also works.
4. Button colours mean the same thing everywhere: **blue** is the main next step, **grey** is another choice, **light blue** is a suggested extra, **red** deletes something.
5. **Light or dark:** tap the moon / sun button at the top right to switch. For "follow my device", choose **File → Settings → Appearance → Automatic**.
6. **On a phone:** buttons such as **Insert → Text** are reached by tapping the tab (**Insert**) to open its tools, then the tile (**Text**). The panel closes by itself.
7. **Stuck?** Press **?** in any window (bottom-left on a computer, top on a phone) for that window's steps, or the round **?** in the top-right corner for the Help menu.

---

## Guide 1: New label by placing objects

**Example:** 100 × 50 mm product label with name, MRP, batch, expiry date and EAN-13 barcode.

1. **Start a new design.** On the welcome screen click **Design a new label**, or **File → New design**. The **Label setup** form opens.
2. **Set up the label.**
   1. **Printer:** pick your model, e.g. TSC TE244. Language and dpi fill in; change them if your printer differs.
   2. **Stock size:** pick 100 × 50 mm, or type **Width 100** and **Height 50**.
   3. **Gap:** usually 2–3 mm. **Labels across:** 1. For rolls with several labels side by side (e.g. 25 × 15 mm, 4 across), pick that size or type **Label width 25**, **Labels across 4**: the liner width is worked out for you.
   4. Click **Done**.
3. **Add the product name.**
   1. **Insert → Text ▾ → Text** (or the **Text** button at the start of the Edit tab). A text object appears.
   2. Double-click it and type `BASMATI RICE 1 KG` (or type in the floating bar that appears above the selected object).
   3. In **Edit**, set the size (e.g. 16 pt). Pick a font, or keep the printer font for the sharpest print.
   4. Drag it to the top left.
4. **Add the MRP.**
   1. **Insert → Text ▾ → Text**, then type `MRP: ₹145.00 (incl. of all taxes)`.
   2. To line up "MRP:" and the value separately, use two text objects and **Align ▾ → Left** on each column.
5. **Add the batch number.** **Insert → Text**, then type `Batch: B2411`.
6. **Add the expiry date.**
   1. **Insert → Date & time ▾ → Expiry date (EXP, today + 6 months).**
   2. In the properties panel set **Add or subtract** (e.g. 12 months) and **Format** (e.g. MMM YYYY).
   3. **Takes the date and time:** keep **When printing starts**.
7. **Add the barcode.**
   1. **Insert → Barcodes ▾ → 1D ▸ EAN-13** (the same **Barcodes ▾** button is also on the Edit tab).
   2. In properties, type the 12 or 13 digits; the check digit is worked out.
   3. Drag any round corner handle to size it (on a phone, or tap **Size − / +** in the bar under the label). Keep the white space at both sides (quiet zone).
8. **Tidy up.**
   1. Drag an object near another: it snaps into line and a red guide shows (blue = label edge or centre). Or select several objects (Shift+click), then **Align ▾ → Left**.
   2. **Insert → Line or box ▾ → Line** for a divider.
   3. Turn on **Grid** and **Snap 0.5 mm** for neat placement.
   4. To change an object that is hard to click (small, or under another), pick it in the **Objects** tab of the properties panel and change its settings there.
   5. To fill a box: select it → **Colour** → **Fill: Colour** or **Gradient** (pick From / To and the angle).
9. **Check.** Click **1:1** to see real size (calibrate first: File → Settings → Calibrate screen), and **Tools → Check ▾ → LMPC check** for packaged goods.
   - **GS1 Sunrise 2027:** with **Add a GS1 2D code…** ticked in Label setup (the default), the EAN-13 gets a QR code (or DataMatrix on small labels) holding the same GTIN, the batch and the expiry date. Add it by hand with **Insert → Barcode → GS1 Sunrise 2D code**. Run **Tools → Check ▾ → GS1 Sunrise 2027 check**; if anything is marked ✕, press **Re-size and re-place the 2D code**.
10. **Print and save:** see [Guide 9](#guide-9-print-and-save).

---

## Guide 2: New label from a picture (AI)

**Use it when:** you have an existing printed label and want an editable copy.

1. **Take a good photo.** Straight on, flat, in good light, with the whole label in the frame and no glare on barcodes.
2. **Open the picture tool.** **File → New from picture (AI)…** (or the welcome card **Turn a picture into PRN**).
3. **Add the photo.** Upload it, or take it with the phone camera.
4. **Let AI read it.** LabelDesk reads the text, finds barcodes and QR codes, and reads their data from the picture.
5. **Check the result.** The design opens as normal objects (text, barcodes, lines). Compare it with the photo:
   - Fix any misread text by double-clicking it.
   - Check barcode data in properties.
   - Lines such as "Batch: B2411" come in as separate label and value objects.
6. **Set the printer and size.** **File → Label setup…** → choose your printer and the real label size. Objects keep their positions.
7. **Make it reusable.** Turn changing values into fields: select an object → **Content comes from → field / date / serial / asked when printing**.
8. **Print and save:** see [Guide 9](#guide-9-print-and-save).

Tip: very small text or a crumpled label reads less well. Take the photo again closer, or type those lines in.

---

## Guide 3: New label from a PRN file or printer code

**Use it when:** you have a .prn file from BarTender, an ERP or a supplier, or code like TSPL or ZPL.

### A. Open a PRN file

1. **Tools → Printer files ▾ → Open .prn…** (or the welcome card **Open a PRN file**, or drop the file on https://labeldesk.app/prn-file-viewer).
2. Choose the file. LabelDesk detects the language (TSPL, ZPL, EPL2, DPL, SBPL, Fingerprint, CPCL) and, when the file gives the label size in mm, the resolution (203 or 300 dpi). Check the resolution if the preview looks too small or cut off.
3. **Preview** shows the label exactly as it will print, with size and dpi.
4. To print it unchanged, press **Print**.

### B. Paste printer code

1. **Tools → Printer files ▾ → Paste printer code…** (or **File → Open → Printer code (paste)…**).
2. Paste the code, for example text copied from an email or ERP.
3. The preview appears.

### C. Turn it into an editable design

1. In the preview, click **Edit in designer** (or **Bring into designer**).
2. The code becomes objects: text, barcodes, lines, boxes and graphics.
3. Check fonts and positions, then edit as in Guide 1. Rotated text keeps its rotation. A dashed box marks a logo stored in the printer; replace it with **Insert → Image**.
4. To change the printer language (e.g. a ZPL file for a TSC printer): **File → Label setup** → change printer and language, then **File → Save → Download .prn** for new code.

---

## Guide 4: Picture to PRN (logo or label photo)

1. **Insert → Picture ▾ → Picture to PRN…**
2. Choose the **printer language** and **dpi**.
3. Upload the picture.
   - **Logo:** becomes a black-and-white printer graphic.
   - **Label photo:** AI builds printer code for the whole label.
4. Preview the result, then **Download .prn**, print it, or bring it into the designer.

---

## Guide 5: Describe it, get a design

1. Click the describe bar (on phones, tap **✨**).
2. Type or speak (English or Hindi), for example:
   `100×50 mm label for 1 kg rice with product name, MRP, batch, expiry and EAN-13`
3. Click **Design it**. A design appears in a few seconds.
4. To change it, tick **change current** and type, for example `make the MRP bigger and move the barcode to the right`.
5. Fine-tune by hand as in Guide 1. A design with an EAN-13 or UPC-A also gets the GS1 Sunrise 2D code (see Guide 1, step 9).

---

## Guide 6: Connect your data (one label per record)

**Free:** files (Excel, Numbers, CSV, JSON/XML), Tally exports, Google Sheets and Zoho Sheet (A, B, C, G, H). **Pro (and the 14-day trial):** Zoho Inventory, Airtable, FileMaker. Office databases need paid Pro; cloud ERPs need paid Pro plus the ERP add-on.
**In the app:** **Data → Connect ▾ → How to connect…** shows these same steps, with a button to start each one; **?** in each Connect window shows that source's steps. The Connect menu is one list in sections: **Files**, **Online sheets**, **Business apps**, **ERP and databases**.

### A. Excel, Numbers or CSV file
1. **Prepare the sheet.** Row 1: column names such as `Product`, `MRP`, `Batch`, `EAN`, `Expiry`. One row per label below. LabelDesk reads the **first sheet**.
2. **Keep barcode numbers as text:** select the EAN/code column → **Format Cells → Text** before typing or pasting, so leading zeros stay and long numbers don't become 8.9E+12.
3. **Dates:** keep them as Excel dates, or as text exactly as they should print (e.g. `DEC 2027`).
4. **Save** the file (.xlsx, .xls, .ods, .numbers or .csv). From Google Sheets: **File → Download → Microsoft Excel**. **Apple Numbers:** use the .numbers file as it is (first table on the first sheet); set the EAN column to **Format → Text**. If the file can't be chosen, in Numbers use **File → Advanced → Change File Type → Single File**.
5. **Data → Connect ▾ → Excel, Numbers or CSV file…** and choose it. The Data tab shows how many records and fields came in.
- Not sure how to start? **Download a sample sheet** in the help, change it, and choose it.
- ₹ or Hindi looks wrong from a CSV: save as **CSV UTF-8**.

### B. JSON or XML file
1. Export the list (products, items, assets) from your software as JSON or XML.
2. JSON: a list `[{…},{…}]` or an object holding one (`{"items": [ … ]}`); nested values become `parent.child` columns. XML: each repeating element becomes a record.
3. **Data → Connect ▾ → JSON or XML file…** and choose it.

### C. Tally item master (XML)
1. **TallyPrime:** **Gateway of Tally → Display More Reports → List of Accounts**.
2. Press **Ctrl+H** (Change View) → **Stock Items**.
3. Press **Alt+E** (Export) → **Current**. Set **File Format** to **XML (Data Interchange)** (or **Excel**), note the folder, press **Export**.
4. **Tally.ERP 9:** **Display → List of Accounts**, show Stock Items, **Alt+E** with format **XML (Data Interchange)**.
5. In LabelDesk: **Data → Connect ▾ → Tally export…** → **Choose Tally export…** and pick the file. Columns such as `name`, `group`, `unit`, `hsn`, `gst`, `mrp` appear.
- MRP comes through only when it is set on the stock item in Tally. New items or prices: export again and connect the new file.

### D. Zoho Inventory
1. **Data → Connect ▾ → Zoho Inventory…** (company owner or admin, once).
2. Choose the **Zoho data centre**: **India (zoho.in)** for most Indian accounts.
3. **Connect Zoho** → sign in to Zoho → **Accept**. LabelDesk only reads items and settings.
4. Back in LabelDesk the connection is saved for the company. Anyone presses **Load items** to get the current list.
- To stop: **Remove** it in LabelDesk, and revoke LabelDesk in Zoho under **My Account → Security → Connected Apps**.

### E. Cloud ERP and web APIs (paid Pro + ERP add-on)
SAP S/4HANA Cloud, SAP Business One (Service Layer), Oracle Fusion, Dynamics 365 Business Central, Odoo, HubSpot, or any https API that returns JSON. Needs the **ERP add-on** (one per ERP system, see Guide 11); Infinite Solutions can set it up for you.
1. **Data → Connect ▾ → SAP, Oracle or other ERP…**
2. Pick the **System**; the note under it says what your ERP administrator must set up.
3. Enter the address and sign-in details, and a name → **Test and save**. Check the first few items shown.
4. From then on anyone presses **Load items**. Passwords and keys are sealed and never shown again.

### G. Google Sheets (linked: always the latest rows)
1. Row 1: column names; one row per label. Format the EAN column as **Format → Number → Plain text**.
2. **Share → General access → Anyone with the link → Viewer → Copy link.** To read a particular tab, open that tab and copy the address from the browser (it ends in `#gid=…`).
3. **Data → Connect ▾ → Google Sheets…**, paste the link, give it a name, **Connect** (signed in).
4. LabelDesk reads the sheet again each time you open **Print**. While designing: **Data** tab → **Get latest rows**.

### H. Zoho Sheet (linked)
1. Row 1: column names; EAN column as Text.
2. **Share → Publish** → the workbook or the label sheet → turn on **Allow download**, format **CSV** → copy the **downloadable link** (not the editing link).
3. **Data → Connect ▾ → Zoho Sheet…**, paste it, **Connect**. It refreshes before each print like Google Sheets.

### I. Airtable
1. Airtable: **Builder hub → Personal access tokens → Create token**, scope **data.records:read**, add the base, copy the token.
2. Open the table (and view) and copy its address.
3. **Data → Connect ▾ → Airtable…** (owner or admin): paste the address and the token → **Test and save**. Anyone then presses **Load**.

### J. FileMaker
1. FileMaker Server Admin Console: **Connectors → FileMaker Data API → On**. In the file, give the account's privilege set **fmrest**. Make a layout with the label fields.
2. **Data → Connect ▾ → FileMaker…** (owner or admin): server address, file name, layout, account, password → **Test and save**. Anyone then presses **Load**.
- FileMaker Pro on one Mac, or FileMaker Cloud: **File → Export Records** as Excel or CSV and use **A**.

### K. Office databases (paid Pro)
SQL Server, MySQL, PostgreSQL, Oracle, Access, live Tally, Busy, Marg and systems inside your office network: for now, have them export the items as Excel or CSV (many can do it nightly) and use **A**. The LabelDesk agent will read them directly later.

### Then, on the label (all sources)
1. **Link objects to columns:** select an object → **Content comes from → field** → pick the column. The label shows the first record.
2. **Combine values if needed:** **Content comes from → Built from parts**, e.g. `MRP: ₹` + MRP field.
3. **Pick rows:** **Data → Records**, tick rows or type `1,3,5-9,14-25(3)` (`(3)` = 3 copies each). Filters and "Ask in words" search are available.
4. **Preview** the selected labels page by page, then **Print** (test label first).

---

## Guide 7: Labels typed in at print time

**Use it when:** each label needs a value typed in, such as a weight, a batch or a name.

1. Select the object → **Content comes from → Asked when printing**.
2. Set the question (e.g. "Net weight"), type (text, number, date, list or scan), required, and **keep last value**.
3. Click **Print** (Edit tab). The form appears in the print window.
4. Fill it in and press **Print and next**. It prints and clears for the next label.

---

## Guide 8: Hospital wristband

1. **File → New wristband ▸ Hospital: adult** (or child or infant).
2. The band opens with name, MRN, DOB, sex, ward, admission date and barcodes. The printer is set to a wristband printer if yours is too narrow.
3. Load wristbands in the printer and do one **test print**. If text falls on the clasp, drag it along the band.
4. Click **Print** (Edit tab), fill in the patient details (scan the MRN if you have a scanner), then **Print and next** for the next patient.
5. Patient details are not saved in the design.

---

## Guide 9: Print and save

### Print

1. Click **Print** at the start of the **Edit** tab, or **File → Print label…** (Ctrl+P).
2. Choose the **printer** and **mode**:
   - **Printer commands** for thermal label printers (the Print Agent or QZ Tray must be running).
   - **Image via driver** for any printer or colour.
   - **PDF to the printer** for PDF-capable printers and Mac.
3. Set copies, records, and the form fields if any.
   **After printing:** choose **Tear off**, **Peel off each label**, **Cut after every label**, **Cut after every … labels** (type the number) or **Cut once at the end of the job**. Peel and cut need the peeler or cutter fitted on the printer.
4. Press **Print 1 test label** first. Check alignment, then print the full job.
   - New roll, or blank labels coming out between printed ones? Under **Printer settings and fine-tuning** press **Calibrate label sensor** (a few labels feed), and check **Gap below** in Label setup matches the roll.
   - Black-mark labels, settings to check, or a printer to start fresh? Use **More printer tools ▾** next to Calibrate: **Calibrate: black-mark labels**, **Print printer settings**, or **Factory reset…** (asks first; calibrate again afterwards).
   - Top or bottom text trimmed? Keep text at least 1 mm from the top and bottom edges (the print window lists objects closer than that; they are amber in the designer).
   - Print a little off-centre or too low? Open **Printer settings and fine-tuning** and set **Move print right** / **Move print down** in mm (negative moves left / up) and print another test label. LabelDesk remembers it for that printer.

### Save

- **Quick:** the design is kept automatically in this browser and appears in **Recent designs**.
- **Permanent:** **File → Save → Save as .ldl file…** keeps the file on your device (the suggested name is **Label** and the date, e.g. Label 06-12-2026; change it to something you will recognise). Open it anywhere with **File → Open → LabelDesk file (.ldl)**.
- **Send to someone:** **File → Save → Share…** (or **Share…** in the .ldl window). Pick AirDrop, Mail, Messages, Bluetooth, Quick Share, Gmail, Google Drive or WhatsApp. If your browser can't share files, the file is saved and LabelDesk shows where to share it from (Finder, File Explorer, the Files app), with links to Gmail and Google Drive.
- **All devices:** **File → Save → Save to cloud** (after sign-in).
- **For other software:** **File → Save → Download .prn**.
- **In the Android or iPhone app:** every save opens the share sheet. Pick **Save to Files** (or Drive), WhatsApp, email or **Print**.

---

## Guide 10: Install the app (Android, iPhone, Windows)

All options are on **https://labeldesk.app/download**, with the one for your device shown first (on iPhone, Android and Mac: **Open LabelDesk**). Android and iPhone users can request early access there until the apps are in the stores.

### Android
1. Copy **LabelDesk.apk** to the phone (WhatsApp to yourself, Drive or USB) and tap it.
2. If Android asks, allow **Install unknown apps** for the app you opened it from (Files, Chrome or WhatsApp), then tap **Install**.
3. Open **LabelDesk** from the home screen. The first time you use Picture to label, allow the camera.
4. Once LabelDesk is on Google Play, install from there instead; updates then come automatically.

### Print from the phone to a Wi-Fi printer (Android, iPhone, iPad apps)
1. Connect the phone to the same Wi-Fi as the label printer.
2. On the print screen tap **Add Wi-Fi** (in the designer: Print → **Add a Wi-Fi printer**). Type a name, the printer's IP address and port **9100**, then **Add printer**. On iPhone allow **Local Network** when asked.
3. Choose the design and the number of labels, then **Print**. No computer is needed.
4. No internet? Tap **Work offline**: designing and Wi-Fi printing still work.

### iPhone / iPad
1. Install **TestFlight** from the App Store and open the LabelDesk invite link (once the app is published, install LabelDesk from the App Store).
2. Tap **Install**, then open LabelDesk. Allow the camera when asked.
3. Until then, Safari → Share → **Add to Home Screen** gives the same LabelDesk.

### Windows
1. Download **LabelDesk.exe** from https://labeldesk.app/download/LabelDesk.exe and run it. If Windows shows "Windows protected your PC", click **More info → Run anyway** (shown until the app is code-signed).
2. It installs itself for your Windows user (no admin rights) and adds **LabelDesk** to the Start menu. Next time, open it from there.
3. Press **Print**: printers installed on the computer are listed straight away; the Print Agent is built in. To add a network printer, open http://127.0.0.1:41951 in your browser.
4. Windows 10 without the Edge WebView2 runtime is asked to install it once (Windows 11 has it).

### Print Agent (for phone printing with LabelDesk closed, or when you use LabelDesk in a browser)
1. Download **LabelDesk-Print-Agent.exe** from https://labeldesk.app/download/LabelDesk-Print-Agent.exe, or click **Download it for Windows** in LabelDesk's print window.
2. Run it. If Windows shows "Windows protected your PC", click **More info → Run anyway**. Its page opens and a LabelDesk icon appears in the tray near the clock.
3. **Network printer?** On the agent's page, under **Add a network printer**, type a name and the printer's IP address (from its network-settings print), keep port **9100**, click **Add printer**.
4. In LabelDesk press **Print**: your printers are listed. Press **Print 1 test label**.
5. **Printer tools:** on the agent's page, under **Printer tools**, pick the printer and language, then **Calibrate label sensor**, **Print printer settings** or **Factory reset printer…** (type RESET). **Settings → Reset the Print Agent…** removes added network printers and phone pairing.
6. **Phones without a browser on the PC:** File → Print more → Print station → choose the printer → **Let the Print Agent receive**, then scan the QR code with each phone.

---

## Guide 11: Buy LabelDesk Pro, add users, renew, redeem a code

**Who:** the company owner or an admin, on labeldesk.app or the Windows app.

### Buy Pro
1. Click your company name at the top right → the Account window opens. Find **LabelDesk Pro**.
2. Press **Buy Pro…**.
3. Type the number of **Users** (at least the people already in the company).
4. No GSTIN saved? Choose your **State**. To claim GST input credit, close this, save the GSTIN under **Company**, then come back.
5. Type the **Billing address** for the invoice.
6. Check the total (₹6,999 per user + 18% GST), then press **Pay ₹…** and pay on Razorpay's page (UPI, card or net banking).
7. Pro starts at once. Open **Invoices** → the invoice number → **Print or save as PDF**.

### Add users during the year
1. Account → **LabelDesk Pro** → **Add users…**.
2. Type how many more users. You pay only for the days left until the renewal date.
3. **Pay ₹…**. Then invite the people (Account → **Users** → **Create invite link**).

### Add the ERP add-on (SAP, Oracle and other ERPs)
1. Account → **LabelDesk Pro** → **Add the ERP add-on…** (or **Add an ERP system…** for another one).
2. Type how many **ERP systems**. You pay only for the days left until the renewal date.
3. **Pay ₹…**. Then connect the ERP (Guide 6, part E).
4. Want us to set it up? **ERP setup service…** → number of systems → **Pay ₹…**. We call you to plan it with your ERP team.

### Renew
1. From 60 days before the renewal date, **Renew…** appears (the banner on the designer also has **Renew** in the last 15 days).
2. Check the number of users and ERP systems, then **Pay ₹…**. The new year starts from the old renewal date, not from today.
3. Missed it? Pro works for 7 more days. After that Pro features stop until you renew; nothing is deleted.

### Redeem a licence code (from a printer box)
1. Open https://labeldesk.app/redeem → **Redeem my code**, and sign in (or create an account and company).
2. In **Redeem a licence code**, type the code `LD-XXXXX-…` → **Redeem**.
3. The company gets one more Pro user for a year. On a company that already has Pro, any part of the year after your renewal date becomes credit on the next payment.

---

## Guide 12: Print Flipkart shipping labels

**Use it when:** you sell on Flipkart and want the shipping labels on a thermal printer. Free, no limit, no sign-in.

1. **Get the PDF.** In **Flipkart Seller Hub**, download the labels PDF for your orders (label above a dotted line, invoice below).
2. **Open the tool.** Go to **https://labeldesk.app/flipkart-label-printer** and drop the PDF there, or in LabelDesk open **File → Print more → Flipkart shipping labels…** and press **Choose PDF…**. The window shows how many labels it found and label 1.
3. **Choose the settings.**
   1. **Printer:** your label printer (Windows: start the LabelDesk Print Agent first, Guide 10).
   2. **Label size:** **3 × 5 in (75 × 125 mm)** for the standard Flipkart label, or **4 × 6 in (100 × 150 mm)**.
   3. **Resolution:** 203 or 300 dpi, as on the printer's sticker.
   4. **Labels:** empty for all, or e.g. `1-20, 35`.
   5. Optional, under **Printer language, gap and order**: TSPL (TSC) or ZPL (Zebra, Honeywell), the gap (usually 3 mm), and **Print order: Grouped by courier, prepaid before COD**.
4. **Check.** **Preview…** shows every label. **Download PDF** saves the labels; **Invoices PDF (A4)** saves the invoices for your office printer.
5. **Test.** **Print 1 test label** and scan the AWB barcode.
6. **Print.** Press **Print**. **Stop** pauses; if the printer runs out of labels, load a roll and press **Continue**: it carries on from the next label.

---

## Change log

| Version | Date | Changes |
|---|---|---|
| 1.39 | 8 Dec 2026 | New Guide 12: Flipkart shipping labels; Guide 2: picture tool is File → New from picture (AI)… |
| 1.38 | 7 Dec 2026 | Guide 6: Excel, CSV, JSON/XML, Tally, Google Sheets and Zoho Sheet are free; business apps need Pro or the trial |
| 1.37 | 7 Dec 2026 | Guide 9: new **Send to someone** step (Share… by AirDrop, Mail, Bluetooth, Quick Share, Gmail, Google Drive, WhatsApp) |
| 1.36 | 6 Dec 2026 | No step changes; new Address label, Medicine label 4 across and Jewellery tag with tail templates in the library (see manual 1.36) |
| 1.35.6 | 6 Dec 2026 | Before you start: the Help menu is the round ? in the top-right corner |
| 1.35.5 | 6 Dec 2026 | No step changes; Talk to us and Get an expert review removed (see manual 1.35.5) |
| 1.35.4 | 6 Dec 2026 | No step changes; Talk to Infinite Solutions buttons removed (see manual 1.35.4) |
| 1.35.3 | 6 Dec 2026 | No step changes; quote requests removed (see manual 1.35.3) |
| 1.35.2 | 6 Dec 2026 | No step changes; dragging an object no longer opens it for editing (see manual 1.35.2) |
| 1.35.1 | 6 Dec 2026 | Guide 9: save names use dates with dashes (Label 06-12-2026) |
| 1.35 | 6 Dec 2026 | Before you start: ? help on every window; Guide 1: Label setup closes with Done; Guide 9: calibrate and move print are under Printer settings and fine-tuning |
| 1.34 | 6 Dec 2026 | Guide 6: new Connect menu names; G Google Sheets, H Zoho Sheet, I Airtable, J FileMaker; office databases now K |
| 1.33 | 6 Dec 2026 | Guide 6A: Apple Numbers files |
| 1.32 | 5 Dec 2026 | Guide 1 step 8: alignment guides while dragging |
| 1.31 | 5 Dec 2026 | Guide 1 step 7: resize from any corner |
| 1.30 | 5 Dec 2026 | Guide 1 step 7: resize on a phone with the large handle or Size − / + |
| 1.29 | 5 Dec 2026 | Guide 1 step 8: pick objects in the Objects tab; fill a box with a colour or gradient |
| 1.28 | 5 Dec 2026 | No step changes; menus and the phone tools panel close by themselves after you add an object (see manual 1.28) |
| 1.27 | 5 Dec 2026 | Before you start: on a phone, tap a tab (Edit, Insert…) to open its tools as tiles |
| 1.26 | 5 Dec 2026 | No step changes; the website and designer look the same (see manual 1.26) |
| 1.25 | 5 Dec 2026 | In windows the main button is always last on the right, after Cancel (no step changes) |
| 1.24 | 5 Dec 2026 | Before you start: switch light / dark mode with the moon / sun button |
| 1.23 | 5 Dec 2026 | Guide 10: the download page shows one **Open LabelDesk** button on iPhone, Android and Mac; button sizes made consistent (no step changes) |
| 1.22 | 5 Dec 2026 | Button colours: the blue button is always the main step; grey buttons are other choices; red buttons delete. Guide 6: cloud ERPs need the ERP add-on |
| 1.21 | 5 Dec 2026 | Guide 3: open a PRN from the PRN file viewer page; buttons now Apple blue (no step changes) |
| 1.20 | 5 Dec 2026 | Guide 11: ERP add-on and ERP setup; Guide 6E needs the ERP add-on |
| 1.19 | 5 Dec 2026 | Before you start and Guide 10: home page, designer at /app/, download page |
| 1.18 | 5 Dec 2026 | Guide 6 rewritten: step by step for Excel/CSV, JSON/XML, Tally, Zoho, cloud ERPs and office databases, matching Data → Connect → Step-by-step help in the app; trial vs paid Pro |
| 1.17.1 | 5 Dec 2026 | Guide 6: needs LabelDesk Pro |
| 1.17 | 5 Dec 2026 | Guide 11: buy LabelDesk Pro, add users, renew, redeem a code |
| 1.16 | 5 Dec 2026 | Guide 1 step 8: pick an object from the properties panel drop-down |
| 1.15 | 5 Dec 2026 | Guide 1: floating bar; Guide 10: print from the phone to a Wi-Fi printer, work offline |
| 1.14 | 5 Dec 2026 | Guide 1 step 9 and Guide 5: GS1 Sunrise 2027 2D code and check |
| 1.13.1 | 5 Dec 2026 | No step changes; the Windows programs show the LabelDesk logo (see manual 1.13.1) |
| 1.13 | 5 Dec 2026 | Guide 9: more printer tools (black mark, settings print, factory reset); Guide 10: printer tools and agent reset on the agent's page |
| 1.12 | 5 Dec 2026 | Guide 9: keep text 1 mm from the top and bottom edges |
| 1.11 | 5 Dec 2026 | Guide 9: calibrate label sensor and move print |
| 1.10 | 5 Dec 2026 | Guide 1: labels across keeps the label width |
| 1.9 | 5 Dec 2026 | Guide 3: resolution check and printer-stored logos |
| 1.8.1 | 1 Dec 2026 | No step changes; print window wording updated (see manual 1.8.1) |
| 1.8 | 26 Nov 2026 | Guide 10: new LabelDesk.exe for Windows with the Print Agent built in |
| 1.7 | 26 Nov 2026 | Print Agent: install, network printers, phone printing with the browser closed (Guide 10); Before you start and Guide 9 mention it |
| 1.6 | 26 Nov 2026 | Guide 10: install the Android, iPhone and Windows apps; saving from the phone apps |
| 1.5 | 26 Nov 2026 | Text, Barcodes, Image and Database buttons are also on the Edit tab, before Print |
| 1.4 | 26 Nov 2026 | No step changes; button tips no longer pop up on phones (see manual 1.4) |
| 1.3 | 26 Nov 2026 | Print is on the Edit tab ribbon |
| 1.2 | 26 Nov 2026 | Printing starts from the printer icon or File → Print label… |
| 1.1 | 26 Nov 2026 | Guide 9: peel-off and cutter choices |
| 1.0 | 26 Nov 2026 | First guides: placing objects, picture to label (AI), PRN files and code, picture to PRN, describe it, Excel, typed at print time, wristband, print and save |
| | | *Add new rows above this line* |
