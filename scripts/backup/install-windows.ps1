# Installs the LabelDesk backup so it runs each time you sign in to Windows.
# Right-click this file > Run with PowerShell (no admin needed). Run it again any time to update.

$Dest  = Join-Path $env:USERPROFILE "LabelDesk-Backup"
$Tools = Join-Path $Dest "tools"
New-Item -ItemType Directory -Force -Path $Tools | Out-Null
$Script = Join-Path $Tools "labeldesk-backup.ps1"
Copy-Item (Join-Path $PSScriptRoot "labeldesk-backup.ps1") $Script -Force

$action  = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Script`""
$trigger = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
$trigger.Delay = "PT2M"   # two minutes after sign-in, once the network is up
$set     = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 30)
Register-ScheduledTask -TaskName "LabelDesk backup" -Action $action -Trigger $trigger -Settings $set -Description "Backs up the LabelDesk code, rebuild guide and database at sign-in" -Force | Out-Null

Write-Host "Installed: the backup runs 2 minutes after each sign-in."
Write-Host "Running it once now. If Git asks you to sign in to GitHub, do so: it remembers you after that."
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $Script
Write-Host ""
Write-Host "Backups are in $Dest  (open REBUILD.md for the rebuild method)."
Start-Process explorer.exe $Dest
Read-Host "Press Enter to close"
