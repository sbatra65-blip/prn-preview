//go:build !windows && !darwin

package core

func SelfInstall(name, exeName string) bool { return false }
func Uninstall(name string)               {}
