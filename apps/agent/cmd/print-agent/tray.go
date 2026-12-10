//go:build windows || linux || (darwin && cgo)

package main

import (
	_ "embed"
	"os"
	"runtime"

	"fyne.io/systray"
	"github.com/sbatra65-blip/prn-preview/apps/agent/core"
)

//go:embed res/icon.ico
var trayIcon []byte

// Mac menu bar: a black-and-clear "template" picture that macOS tints for light and dark menu bars.
//
//go:embed res/tray-mac.png
var trayIconMac []byte

func trayAvailable() bool {
	return runtime.GOOS == "windows" || runtime.GOOS == "darwin" || os.Getenv("DBUS_SESSION_BUS_ADDRESS") != ""
}

func runTray() {
	systray.Run(func() {
		if runtime.GOOS == "darwin" {
			systray.SetTemplateIcon(trayIconMac, trayIconMac) // menu bar: icon only, no title text
		} else {
			systray.SetIcon(trayIcon)
			systray.SetTitle("LabelDesk")
		}
		systray.SetTooltip(core.AppName + " " + core.Version)
		open := systray.AddMenuItem("Open LabelDesk Connect", "Printers, phone printing and recent jobs")
		site := systray.AddMenuItem("Open LabelDesk", "https://labeldesk.app")
		systray.AddSeparator()
		startLabel := map[string]string{"windows": "Start with Windows", "darwin": "Open at Login"}[runtime.GOOS]
		if startLabel == "" {
			startLabel = "Start when I sign in"
		}
		auto := systray.AddMenuItemCheckbox(startLabel, "Start the agent when you sign in", core.AutoStartOn())
		if !core.AutoStartSupported() {
			auto.Hide()
		}
		systray.AddSeparator()
		quitLabel := "Quit"
		if runtime.GOOS == "darwin" {
			quitLabel = "Quit LabelDesk Connect"
		}
		quit := systray.AddMenuItem(quitLabel, "Stop the agent: LabelDesk can't print until it runs again")
		systray.SetOnTapped(func() { core.OpenURL(core.StatusURL()) })
		for {
			select {
			case <-open.ClickedCh:
				core.OpenURL(core.StatusURL())
			case <-site.ClickedCh:
				core.OpenURL("https://labeldesk.app")
			case <-auto.ClickedCh:
				want := !auto.Checked()
				if core.SetAutoStart(want) == nil {
					if want {
						auto.Check()
					} else {
						auto.Uncheck()
					}
				}
			case <-quit.ClickedCh:
				systray.Quit()
				return
			}
		}
	}, func() {})
}
