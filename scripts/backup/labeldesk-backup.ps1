# LabelDesk backup for Windows: runs when you sign in to the laptop (installed by install-windows.ps1).
# 1. Gets the latest code from GitHub into  %USERPROFILE%\LabelDesk-Backup\repo
# 2. Saves a dated zip of the code (once a day) and the rebuild guide next to it
# 3. Saves a copy of the database when Cloudflare's wrangler is signed in on this laptop
# Keeps the newest 14 of each. Log: %USERPROFILE%\LabelDesk-Backup\backup-log.txt

$ErrorActionPreference = "Continue"
$Repo  = "https://github.com/sbatra65-blip/prn-preview.git"
$Dest  = Join-Path $env:USERPROFILE "LabelDesk-Backup"
$Code  = Join-Path $Dest "repo"
$Zips  = Join-Path $Dest "code"
$Db    = Join-Path $Dest "database"
$Log   = Join-Path $Dest "backup-log.txt"
$Day   = Get-Date -Format "yyyy-MM-dd"
$Keep  = 14
New-Item -ItemType Directory -Force -Path $Dest, $Zips, $Db | Out-Null
function Say($m) { $line = "$(Get-Date -Format 'yyyy-MM-dd HH:mm')  $m"; Add-Content -Path $Log -Value $line; Write-Host $line }
function Trim($dir, $pattern) { Get-ChildItem $dir -Filter $pattern | Sort-Object Name -Descending | Select-Object -Skip $Keep | Remove-Item -Force }

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Say "Git is not installed: get it from git-scm.com, then sign in again."; exit 1 }

# wait up to 2 minutes for the internet after sign-in
for ($i = 0; $i -lt 12; $i++) { if (Test-NetConnection github.com -Port 443 -InformationLevel Quiet -WarningAction SilentlyContinue) { break }; Start-Sleep 10 }

# 1. latest code
if (Test-Path (Join-Path $Code ".git")) {
  git -C $Code fetch --quiet origin main 2>&1 | Out-Null
  git -C $Code reset --quiet --hard origin/main 2>&1 | Out-Null
} else {
  git clone --quiet $Repo $Code 2>&1 | Out-Null
}
if (-not (Test-Path (Join-Path $Code ".git"))) { Say "Could not get the code from GitHub (offline, or Git is not signed in: run the backup once by hand)."; exit 1 }
$Commit = (git -C $Code log -1 --format="%h %cd %s" --date=short) -join ""
Say "Code is up to date: $Commit"

# 2. dated zip of the code, once a day (without Git history and installed packages)
$Zip = Join-Path $Zips "LabelDesk-source-$Day.zip"
if (-not (Test-Path $Zip)) {
  $Stage = Join-Path $env:TEMP "LabelDesk-source-$Day"
  if (Test-Path $Stage) { Remove-Item $Stage -Recurse -Force }
  robocopy $Code $Stage /E /XD .git node_modules .wrangler /NFL /NDL /NJH /NJS /NP | Out-Null
  Compress-Archive -Path (Join-Path $Stage "*") -DestinationPath $Zip -CompressionLevel Optimal -Force
  Remove-Item $Stage -Recurse -Force
  Say "Saved $Zip ($([math]::Round((Get-Item $Zip).Length / 1MB, 1)) MB)"
  Trim $Zips "LabelDesk-source-*.zip"
}
Copy-Item (Join-Path $Code "docs\REBUILD.md") (Join-Path $Dest "REBUILD.md") -Force
Copy-Item (Join-Path $Code "docs\REBUILD-PROMPT.md") (Join-Path $Dest "REBUILD-PROMPT.md") -Force -ErrorAction SilentlyContinue
$Py = Get-Command python -ErrorAction SilentlyContinue; if (-not $Py) { $Py = Get-Command py -ErrorAction SilentlyContinue }
if ($Py) { & $Py.Source (Join-Path $Code "scripts\backup\make_onefile.py") (Join-Path $Dest "LabelDesk-complete.txt") | Out-Null }
Set-Content -Path (Join-Path $Dest "LAST-BACKUP.txt") -Value "Last backup: $(Get-Date -Format 'yyyy-MM-dd HH:mm')`r`nCode: $Commit`r`nRebuild guide: REBUILD.md`r`nCode zips: code\`r`nDatabase copies: database\"

# 3. database copy, once a day, only if wrangler is signed in here (npx wrangler login)
$DbFile = Join-Path $Db "LabelDesk-database-$Day.sql"
if ((Get-Command npx -ErrorAction SilentlyContinue) -and -not (Test-Path $DbFile)) {
  Push-Location $Code
  $who = npx --yes wrangler whoami 2>&1 | Out-String
  if ($who -match "You are logged in") {
    npx --yes wrangler d1 export pic2label-leads --remote --output $DbFile 2>&1 | Out-Null
    if (Test-Path $DbFile) { Say "Saved database copy $DbFile"; Trim $Db "LabelDesk-database-*.sql" } else { Say "Database copy failed: see wrangler's message by running this script by hand." }
  } else { Say "Database copy skipped: run 'npx wrangler login' once on this laptop to include it." }
  Pop-Location
}
Say "Backup finished."
