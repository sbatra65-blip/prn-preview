//go:build darwin

package core

import (
	"os"
	"os/exec"
	"path/filepath"
	"time"
)

// LegacyName is the agent's name before 1.3.2. Settings are kept; the old app is stopped and removed.
const LegacyName = "LabelDesk Print Agent"

// MigrateLegacy stops and removes "LabelDesk Print Agent.app" and points open-at-login at this copy.
// The LaunchAgent keeps its id, so there is never a second login item. Call it before Start.
func MigrateLegacy() {
	old := installedBundle(LegacyName)
	if exec.Command("pkill", "-f", filepath.Join(old, "Contents", "MacOS")).Run() == nil {
		time.Sleep(700 * time.Millisecond)
	}
	_ = os.RemoveAll(old)
	if AutoStartOn() {
		_ = SetAutoStart(true)
	}
}
