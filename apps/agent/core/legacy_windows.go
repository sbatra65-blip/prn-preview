//go:build windows

package core

import (
	"os"
	"os/exec"
	"syscall"
	"time"

	"golang.org/x/sys/windows/registry"
)

// LegacyName is the agent's name before 1.3.2 ("LabelDesk Print Agent"). Its settings folder is kept
// (printers, phone pairing and picture folders carry over); everything else is moved to the new name.
const LegacyName = "LabelDesk Print Agent"

// MigrateLegacy stops an older "LabelDesk Print Agent" and moves start-with-Windows and the Start-menu
// shortcut to LabelDesk Connect, so the two never run side by side. Call it from the installed copy,
// before Start.
func MigrateLegacy() {
	kill := exec.Command("taskkill", "/F", "/IM", "LabelDesk-Print-Agent.exe")
	kill.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	if kill.Run() == nil {
		time.Sleep(700 * time.Millisecond) // let it free the port
	}
	if k, err := registry.OpenKey(registry.CURRENT_USER, `Software\Microsoft\Windows\CurrentVersion\Run`, registry.QUERY_VALUE|registry.SET_VALUE); err == nil {
		if _, _, err := k.GetStringValue(LegacyName); err == nil {
			_ = k.DeleteValue(LegacyName)
			k.Close()
			_ = SetAutoStart(true) // it started with Windows before: keep that, now for LabelDesk Connect
		} else {
			k.Close()
		}
	}
	_ = os.Remove(shortcutPath(LegacyName))
	_ = os.RemoveAll(installDir(LegacyName))
}
