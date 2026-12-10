//go:build windows

package core

import (
	"bytes"
	"errors"
	"fmt"
	"image"
	"image/draw"
	_ "image/png"
	"strings"
	"syscall"
	"unsafe"

	"golang.org/x/sys/windows"
)

var (
	winspool               = windows.NewLazySystemDLL("winspool.drv")
	gdi32                  = windows.NewLazySystemDLL("gdi32.dll")
	pEnumPrinters          = winspool.NewProc("EnumPrintersW")
	pGetDefaultPrinter     = winspool.NewProc("GetDefaultPrinterW")
	pOpenPrinter           = winspool.NewProc("OpenPrinterW")
	pClosePrinter          = winspool.NewProc("ClosePrinter")
	pStartDocPrinter       = winspool.NewProc("StartDocPrinterW")
	pEndDocPrinter         = winspool.NewProc("EndDocPrinter")
	pStartPagePrinter      = winspool.NewProc("StartPagePrinter")
	pEndPagePrinter        = winspool.NewProc("EndPagePrinter")
	pWritePrinter          = winspool.NewProc("WritePrinter")
	pDocumentProperties    = winspool.NewProc("DocumentPropertiesW")
	pDeviceCapabilities    = winspool.NewProc("DeviceCapabilitiesW")
	pCreateDC              = gdi32.NewProc("CreateDCW")
	pDeleteDC              = gdi32.NewProc("DeleteDC")
	pStartDoc              = gdi32.NewProc("StartDocW")
	pEndDoc                = gdi32.NewProc("EndDoc")
	pAbortDoc              = gdi32.NewProc("AbortDoc")
	pStartPage             = gdi32.NewProc("StartPage")
	pEndPage               = gdi32.NewProc("EndPage")
	pGetDeviceCaps         = gdi32.NewProc("GetDeviceCaps")
	pStretchDIBits         = gdi32.NewProc("StretchDIBits")
	pSetStretchBltMode     = gdi32.NewProc("SetStretchBltMode")
)

type printerInfo2 struct {
	ServerName, PrinterName, ShareName, PortName, DriverName, Comment, Location *uint16
	DevMode                                                                     uintptr
	SepFile, PrintProcessor, Datatype, Parameters                               *uint16
	SecurityDescriptor                                                          uintptr
	Attributes, Priority, DefaultPriority, StartTime, UntilTime, Status, Jobs, AveragePPM uint32
}

func u16(s string) *uint16 { p, _ := windows.UTF16PtrFromString(s); return p }

func sysPrinters() ([]Printer, error) {
	const flags = 0x2 | 0x4 // PRINTER_ENUM_LOCAL | PRINTER_ENUM_CONNECTIONS
	var needed, returned uint32
	pEnumPrinters.Call(flags, 0, 2, 0, 0, uintptr(unsafe.Pointer(&needed)), uintptr(unsafe.Pointer(&returned)))
	if needed == 0 {
		return nil, nil
	}
	buf := make([]byte, needed)
	r, _, err := pEnumPrinters.Call(flags, 0, 2, uintptr(unsafe.Pointer(&buf[0])), uintptr(needed), uintptr(unsafe.Pointer(&needed)), uintptr(unsafe.Pointer(&returned)))
	if r == 0 {
		return nil, err
	}
	def := defaultPrinter()
	out := make([]Printer, 0, returned)
	size := unsafe.Sizeof(printerInfo2{})
	for i := uint32(0); i < returned; i++ {
		pi := (*printerInfo2)(unsafe.Pointer(&buf[uintptr(i)*size]))
		n := windows.UTF16PtrToString(pi.PrinterName)
		out = append(out, Printer{Name: n, Driver: windows.UTF16PtrToString(pi.DriverName), Port: windows.UTF16PtrToString(pi.PortName), Kind: "installed", Default: n == def, DPI: devmodeDPI(buf, pi.DevMode)})
	}
	return out, nil
}

// devmodeDPI reads the resolution the printer's driver is set to (0 when it does not say).
// DEVMODEW: dmSize @68, dmFields @72, dmPrintQuality @90, dmYResolution @96.
// The DEVMODE lives inside buf (EnumPrinters' answer), so it is read from there.
func devmodeDPI(buf []byte, p uintptr) int {
	base := uintptr(unsafe.Pointer(&buf[0]))
	if p < base || p+98 > base+uintptr(len(buf)) {
		return 0
	}
	dm := buf[p-base:]
	size := int(dm[68]) | int(dm[69])<<8
	if size < 98 {
		return 0
	}
	fields := uint32(dm[72]) | uint32(dm[73])<<8 | uint32(dm[74])<<16 | uint32(dm[75])<<24
	ok := func(v int) bool { return v >= 100 && v <= 1200 }
	if fields&0x2000 != 0 { // DM_YRESOLUTION
		if y := int(int16(uint16(dm[96]) | uint16(dm[97])<<8)); ok(y) {
			return y
		}
	}
	if fields&0x400 != 0 { // DM_PRINTQUALITY: positive values are dots per inch
		if q := int(int16(uint16(dm[90]) | uint16(dm[91])<<8)); ok(q) {
			return q
		}
	}
	return 0
}

// labelPaper picks the driver's paper for a label: a listed size within 1 mm (id, false), or the driver's
// "USER" stock (id, true: give it the size), or Windows' DMPAPER_USER (256, true).
func labelPaper(name string, wmm, hmm float64) (uint16, bool) {
	dev := u16(name)
	n, _, _ := pDeviceCapabilities.Call(uintptr(unsafe.Pointer(dev)), 0, 2, 0, 0) // DC_PAPERS
	if int32(n) <= 0 || n > 4096 {
		return 256, true
	}
	ids := make([]uint16, n)
	sizes := make([]int32, 2*n)
	names := make([]uint16, 64*n)
	pDeviceCapabilities.Call(uintptr(unsafe.Pointer(dev)), 0, 2, uintptr(unsafe.Pointer(&ids[0])), 0)
	pDeviceCapabilities.Call(uintptr(unsafe.Pointer(dev)), 0, 3, uintptr(unsafe.Pointer(&sizes[0])), 0)  // DC_PAPERSIZE, 0.1 mm
	pDeviceCapabilities.Call(uintptr(unsafe.Pointer(dev)), 0, 16, uintptr(unsafe.Pointer(&names[0])), 0) // DC_PAPERNAMES, 64 chars each
	w, l := int32(wmm*10+0.5), int32(hmm*10+0.5)
	abs := func(v int32) int32 { if v < 0 { return -v }; return v }
	user := -1
	for i := 0; i < int(n); i++ {
		if abs(sizes[2*i]-w) <= 10 && abs(sizes[2*i+1]-l) <= 10 {
			return ids[i], false
		}
		nm := strings.ToUpper(strings.TrimSpace(windows.UTF16ToString(names[64*i : 64*i+64])))
		if user < 0 && (nm == "USER" || nm == "USER DEFINED" || nm == "CUSTOM") {
			user = i
		}
	}
	if user >= 0 {
		return ids[user], true
	}
	return 256, true
}

func defaultPrinter() string {
	var n uint32 = 512
	b := make([]uint16, n)
	if r, _, _ := pGetDefaultPrinter.Call(uintptr(unsafe.Pointer(&b[0])), uintptr(unsafe.Pointer(&n))); r == 0 {
		return ""
	}
	return windows.UTF16ToString(b)
}

func openPrinter(name string) (uintptr, error) {
	var h uintptr
	if r, _, err := pOpenPrinter.Call(uintptr(unsafe.Pointer(u16(name))), uintptr(unsafe.Pointer(&h)), 0); r == 0 {
		return 0, fmt.Errorf("printer “%s” not found on this computer (%v)", name, err)
	}
	return h, nil
}

// sysPrintRaw sends printer commands (TSPL, ZPL…) straight to the printer, untouched by the driver.
func sysPrintRaw(name string, data []byte, title string) error {
	h, err := openPrinter(name)
	if err != nil {
		return err
	}
	defer pClosePrinter.Call(h)
	di := struct{ DocName, OutputFile, Datatype *uint16 }{u16(title), nil, u16("RAW")}
	if r, _, err := pStartDocPrinter.Call(h, 1, uintptr(unsafe.Pointer(&di))); r == 0 {
		return fmt.Errorf("the printer refused the job: %v", err)
	}
	defer pEndDocPrinter.Call(h)
	pStartPagePrinter.Call(h)
	defer pEndPagePrinter.Call(h)
	for off := 0; off < len(data); {
		chunk := data[off:]
		if len(chunk) > 1<<20 {
			chunk = chunk[:1<<20]
		}
		var written uint32
		if r, _, err := pWritePrinter.Call(h, uintptr(unsafe.Pointer(&chunk[0])), uintptr(len(chunk)), uintptr(unsafe.Pointer(&written))); r == 0 || written == 0 {
			return fmt.Errorf("sending to the printer failed: %v", err)
		}
		off += int(written)
	}
	return nil
}

// sysPrintImages prints PNG pictures through the printer driver, one label row per page,
// at the exact label size (the driver gets a custom paper size in 0.1 mm).
func sysPrintImages(name string, pngs [][]byte, wmm, hmm float64, copies int, title, paper string, _ int) error {
	h, err := openPrinter(name)
	if err != nil {
		return err
	}
	defer pClosePrinter.Call(h)
	dev := u16(name)
	need, _, _ := pDocumentProperties.Call(0, h, uintptr(unsafe.Pointer(dev)), 0, 0, 0)
	if int32(need) <= 0 {
		return errors.New("could not read the printer settings")
	}
	dm := make([]byte, need)
	if r, _, _ := pDocumentProperties.Call(0, h, uintptr(unsafe.Pointer(dev)), uintptr(unsafe.Pointer(&dm[0])), 0, 2); int32(r) < 0 {
		return errors.New("could not read the printer settings")
	}
	orig := append([]byte(nil), dm...) // the driver's own settings, as a fallback
	// DEVMODEW: dmFields @72, dmOrientation @76, dmPaperSize @78, dmPaperLength @80, dmPaperWidth @82
	// (dmDeviceName is 32 UTF-16 characters, then four WORDs: spec version, driver version, size, driver extra)
	put16 := func(off int, v uint16) { dm[off], dm[off+1] = byte(v), byte(v>>8) }
	fields := uint32(dm[72]) | uint32(dm[73])<<8 | uint32(dm[74])<<16 | uint32(dm[75])<<24
	fields |= 0x1 | 0x2 // DM_ORIENTATION | DM_PAPERSIZE
	put16(76, 1)        // portrait
	switch paper { // label sheets on office printers: the driver's own standard paper (custom sizes upset some laser drivers)
	case "A4":
		put16(78, 9) // DMPAPER_A4
	case "Letter":
		put16(78, 1) // DMPAPER_LETTER
	default:
		// Label drivers (Seagull, maker drivers) keep their own list of label sizes ("stocks"). Use the one that matches
		// the label, as PDF readers do; else the driver's "USER" slot with our size in it; else the Windows custom size.
		id, custom := labelPaper(name, wmm, hmm)
		put16(78, id)
		if custom {
			fields |= 0x4 | 0x8 // DM_PAPERLENGTH | DM_PAPERWIDTH
			put16(80, uint16(hmm*10+0.5))
			put16(82, uint16(wmm*10+0.5))
		}
	}
	dm[72], dm[73], dm[74], dm[75] = byte(fields), byte(fields>>8), byte(fields>>16), byte(fields>>24)
	if r, _, _ := pDocumentProperties.Call(0, h, uintptr(unsafe.Pointer(dev)), uintptr(unsafe.Pointer(&dm[0])), uintptr(unsafe.Pointer(&dm[0])), 2|8); int32(r) < 0 {
		copy(dm, orig) // the driver refused the label size: use its own settings
	}

	hdc, _, _ := pCreateDC.Call(uintptr(unsafe.Pointer(u16("WINSPOOL"))), uintptr(unsafe.Pointer(dev)), 0, uintptr(unsafe.Pointer(&dm[0])))
	if hdc == 0 { // some label drivers reject a custom paper size here: try with the printer's own settings
		hdc, _, _ = pCreateDC.Call(uintptr(unsafe.Pointer(u16("WINSPOOL"))), uintptr(unsafe.Pointer(dev)), 0, uintptr(unsafe.Pointer(&orig[0])))
	}
	if hdc == 0 {
		return fmt.Errorf("could not open the printer driver for %q (%v)", name, windows.GetLastError())
	}
	defer pDeleteDC.Call(hdc)
	cap := func(i uintptr) int { r, _, _ := pGetDeviceCaps.Call(hdc, i); return int(int32(r)) }
	dpiX, dpiY, offX, offY := cap(88), cap(90), cap(112), cap(113)
	if dpiX <= 0 || dpiY <= 0 {
		return errors.New("the printer driver gave no resolution")
	}
	dw, dh := int(wmm/25.4*float64(dpiX)+0.5), int(hmm/25.4*float64(dpiY)+0.5)

	type docInfo struct {
		Size                         int32
		DocName, Output, Datatype    *uint16
		Type                         uint32
	}
	di := docInfo{DocName: u16(title)}
	di.Size = int32(unsafe.Sizeof(di))
	if r, _, err := pStartDoc.Call(hdc, uintptr(unsafe.Pointer(&di))); int32(r) <= 0 {
		return fmt.Errorf("the printer refused the job: %v", err)
	}
	ok := false
	defer func() {
		if ok {
			pEndDoc.Call(hdc)
		} else {
			pAbortDoc.Call(hdc)
		}
	}()
	pSetStretchBltMode.Call(hdc, 3) // COLORONCOLOR keeps barcode edges sharp
	for c := 0; c < copies; c++ {
		for i, p := range pngs {
			img, _, err := image.Decode(bytes.NewReader(p))
			if err != nil {
				return fmt.Errorf("picture %d could not be read", i+1)
			}
			bits, bmi := dib24(img)
			if r, _, _ := pStartPage.Call(hdc); int32(r) <= 0 {
				return errors.New("the printer stopped the job")
			}
			b := img.Bounds()
			r, _, _ := pStretchDIBits.Call(hdc, uintptr(int32(-offX)), uintptr(int32(-offY)), uintptr(dw), uintptr(dh), 0, 0, uintptr(b.Dx()), uintptr(b.Dy()),
				uintptr(unsafe.Pointer(&bits[0])), uintptr(unsafe.Pointer(&bmi)), 0, 0x00CC0020)
			if int32(r) <= 0 { // 0 lines drawn or GDI_ERROR
				return fmt.Errorf("the printer driver could not draw the label picture (%v)", windows.GetLastError())
			}
			if r, _, _ := pEndPage.Call(hdc); int32(r) <= 0 {
				return errors.New("the printer stopped the job")
			}
		}
	}
	ok = true
	return nil
}

type bitmapInfoHeader struct {
	Size                       uint32
	Width, Height              int32
	Planes, BitCount           uint16
	Compression, SizeImage     uint32
	XPelsPerMeter, YPelsPerMeter int32
	ClrUsed, ClrImportant      uint32
}

// dib24 turns a picture into a bottom-up 24-bit Windows bitmap (white behind transparent parts).
// Bottom-up is the classic layout every printer driver accepts; some reject top-down pictures.
func dib24(src image.Image) ([]byte, bitmapInfoHeader) {
	b := src.Bounds()
	rgba := image.NewRGBA(image.Rect(0, 0, b.Dx(), b.Dy()))
	draw.Draw(rgba, rgba.Bounds(), image.White, image.Point{}, draw.Src)
	draw.Draw(rgba, rgba.Bounds(), src, b.Min, draw.Over)
	w, h := b.Dx(), b.Dy()
	stride := (w*3 + 3) &^ 3
	out := make([]byte, stride*h)
	for y := 0; y < h; y++ {
		row := rgba.Pix[y*rgba.Stride:]
		o := out[(h-1-y)*stride:]
		for x := 0; x < w; x++ {
			o[x*3], o[x*3+1], o[x*3+2] = row[x*4+2], row[x*4+1], row[x*4]
		}
	}
	hdr := bitmapInfoHeader{Width: int32(w), Height: int32(h), Planes: 1, BitCount: 24, SizeImage: uint32(len(out))}
	hdr.Size = uint32(unsafe.Sizeof(hdr))
	return out, hdr
}

var _ = syscall.EINVAL
