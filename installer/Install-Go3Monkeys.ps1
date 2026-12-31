<#
.SYNOPSIS
  Zero-admin Windows installer for Go3Monkeys - Learn Chinese with Ms. Lin.
  Designed so Ms. Lin can quickly install on her home computer or each year's
  new school laptop without requiring IT/Administrator permissions.
#>

$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$sourceDir = Split-Path -Parent $scriptDir
$installDir = Join-Path $env:LOCALAPPDATA "Go3Monkeys"

Write-Host "Installing Go3Monkeys from: $sourceDir" -ForegroundColor Cyan
Write-Host "Target folder: $installDir" -ForegroundColor Cyan

if (-not (Test-Path $installDir)) {
    New-Item -ItemType Directory -Path $installDir -Force | Out-Null
}

$filesToCopy = @(
    "index.html",
    "styles.css",
    "i18n.js",
    "names.js",
    "xlsx-reader.js",
    "supabase-client.js",
    "curriculum-pack.js",
    "curriculum-library.js",
    "taiwan-map-data.js",
    "taiwan-geo-quiz.js",
    "store.js",
    "script.js",
    "manifest.json",
    "sw.js",
    "icon.svg",
    "README.md"
)

foreach ($file in $filesToCopy) {
    $srcPath = Join-Path $sourceDir $file
    if (Test-Path $srcPath) {
        Copy-Item -Path $srcPath -Destination (Join-Path $installDir $file) -Force
        Write-Host "  Copied $file"
    }
}

# Create a reliable offline launcher script
$launcherPath = Join-Path $installDir "Launch-Go3Monkeys.bat"
$launcherContent = @"
@echo off
start "" "%~dp0index.html"
"@
Set-Content -Path $launcherPath -Value $launcherContent -Encoding ASCII

# Create an easy uninstaller script
$uninstallPath = Join-Path $installDir "Uninstall-Go3Monkeys.bat"
$uninstallContent = @"
@echo off
echo Removing Go3Monkeys shortcuts...
del "%USERPROFILE%\Desktop\Learn Chinese with Ms. Lin.lnk" 2>nul
del "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Learn Chinese with Ms. Lin.lnk" 2>nul
echo Note: Your saved browser data remains safe until you clear browser storage.
echo You may now delete the folder: %LOCALAPPDATA%\Go3Monkeys
pause
"@
Set-Content -Path $uninstallPath -Value $uninstallContent -Encoding ASCII

# Create Desktop & Start Menu shortcuts using Windows Script Host
$wsh = New-Object -ComObject WScript.Shell
$indexPath = Join-Path $installDir "index.html"

$desktopShortcut = Join-Path ([Environment]::GetFolderPath("Desktop")) "Learn Chinese with Ms. Lin.lnk"
$sc1 = $wsh.CreateShortcut($desktopShortcut)
$sc1.TargetPath = $indexPath
$sc1.WorkingDirectory = $installDir
$sc1.Description = "Go3Monkeys - Learn Chinese with Ms. Lin (Offline Classroom App)"
$sc1.Save()

$startMenuDir = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs"
$startShortcut = Join-Path $startMenuDir "Learn Chinese with Ms. Lin.lnk"
$sc2 = $wsh.CreateShortcut($startShortcut)
$sc2.TargetPath = $indexPath
$sc2.WorkingDirectory = $installDir
$sc2.Description = "Go3Monkeys - Learn Chinese with Ms. Lin (Offline Classroom App)"
$sc2.Save()

Write-Host ""
Write-Host "Installation complete!" -ForegroundColor Green
Write-Host "  - Desktop shortcut created: Learn Chinese with Ms. Lin" -ForegroundColor Green
Write-Host "  - Start Menu shortcut created: Learn Chinese with Ms. Lin" -ForegroundColor Green
Write-Host ""
Write-Host "Tip for new school laptops:" -ForegroundColor Yellow
Write-Host "  Open Ms. Lin's Dashboard -> Offline & Laptop Setup -> Restore From Backup (.json)" -ForegroundColor Yellow
Write-Host ""

Start-Process $indexPath
