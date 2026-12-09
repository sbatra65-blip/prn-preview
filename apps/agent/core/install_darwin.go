//go:build darwin

package core

import (
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

// The downloaded app copies itself to ~/Applications (no admin rights, and out of the Downloads folder
// macOS runs it from in a read-only place), then starts the installed copy. True = this process exits.
func appBundle() string { // ".../LabelDesk Print Agent.app" when running inside a bundle
	exe, err := os.Executable()
	if err != nil {
		return ""
	}
	if r, err := filepath.EvalSymlinks(exe); err == nil {
		exe = r
	}
	if i := strings.Index(exe, ".app/Contents/MacOS/"); i > 0 {
		return exe[:i+4]
	}
	return ""
}

func installedBundle(name string) string {
	home, _ := os.UserHomeDir()
	return filepath.Join(home, "Applications", name+".app")
}

func SelfInstall(name, exeName string) bool {
	src := appBundle()
	if src == "" {
		return false
	}
	dst := installedBundle(name)
	if filepath.Clean(src) == filepath.Clean(dst) || strings.HasPrefix(src, "/Applications/") {
		return false
	}
	tmp := dst + ".new"
	_ = os.RemoveAll(tmp)
	if err := copyTree(src, tmp); err != nil {
		return false
	}
	_ = exec.Command("pkill", "-f", filepath.Join(dst, "Contents", "MacOS")).Run() // an older copy that is running
	_ = os.RemoveAll(dst)
	if err := os.Rename(tmp, dst); err != nil {
		return false
	}
	if AutoStartOn() { // point start-at-sign-in at the new copy
		_ = SetAutoStart(true)
	}
	return exec.Command("open", dst).Start() == nil
}

func copyTree(src, dst string) error {
	return filepath.Walk(src, func(p string, fi os.FileInfo, err error) error {
		if err != nil {
			return err
		}
		rel, _ := filepath.Rel(src, p)
		t := filepath.Join(dst, rel)
		switch {
		case fi.IsDir():
			return os.MkdirAll(t, 0o755)
		case fi.Mode()&os.ModeSymlink != 0:
			l, err := os.Readlink(p)
			if err != nil {
				return err
			}
			return os.Symlink(l, t)
		}
		in, err := os.Open(p)
		if err != nil {
			return err
		}
		defer in.Close()
		out, err := os.OpenFile(t, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, fi.Mode().Perm())
		if err != nil {
			return err
		}
		if _, err := io.Copy(out, in); err != nil {
			out.Close()
			return err
		}
		return out.Close()
	})
}

func Uninstall(name string) {
	_ = SetAutoStart(false)
	_ = os.RemoveAll(installedBundle(name))
}
