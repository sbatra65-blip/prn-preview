//go:build !windows && !linux && !(darwin && cgo)

package main

func trayAvailable() bool { return false }
func runTray()            {}
