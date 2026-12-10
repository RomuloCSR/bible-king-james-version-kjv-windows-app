# empacotar.ps1 - makes release-1.0\BibleKingJamesVersionKJV-Windows.zip (outside git): the folder
# BibleKingJamesVersionKJV with BibleKingJamesVersionKJV.exe, WebView2Loader.dll, ui\ and README.txt.
# The ui\ folder is copied from the repository root each time (do not duplicate it by hand). Run compilar.ps1 first.
# Run: powershell -ExecutionPolicy Bypass -File windows\empacotar.ps1 [zip-name]
# Expected: "Done: ...\release-1.0\BibleKingJamesVersionKJV-Windows.zip (x MB)" and the SHA-256 of the zip.

param([string]$Nome = "BibleKingJamesVersionKJV-Windows.zip")
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$raiz  = (Resolve-Path "..").Path  # root of this repository
$pasta = "build\pacote\BibleKingJamesVersionKJV"
$saida = Join-Path $raiz "release-1.0"
$zip   = Join-Path $saida $Nome

Remove-Item -Recurse -Force "build\pacote" -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force $pasta, $saida | Out-Null
Copy-Item "build\BibleKingJamesVersionKJV.exe", "kit\WebView2Loader.dll" $pasta
Copy-Item "..\ui" $pasta -Recurse

# README.txt in English (the screen texts of the app are in English)
$leia = @"
Holy Bible · King James Version (KJV) - Version 12/2026 · Public Domain
Windows app, version 1.0 · text v.12/26

To open: double-click BibleKingJamesVersionKJV.exe.
No installation needed and it works without internet.
To carry it on a USB stick: copy this whole folder.

If "Windows protected your PC" appears:
click "More info" and then "Run anyway".

Open project: https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app
Read online: https://www.biblialivre.app.br/bible-king-james-version-kjv/
Found an error? Please report it only on GitHub, in the Issues tab:
https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app/issues
Voluntary donations to the ministry via PayPal: rocosari@gmail.com
"@
[IO.File]::WriteAllText((Join-Path (Resolve-Path $pasta) "README.txt"), $leia.Replace("`r`n", "`n").Replace("`n", "`r`n"), (New-Object Text.UTF8Encoding($true)))

Remove-Item $zip -ErrorAction SilentlyContinue
Compress-Archive -Path $pasta -DestinationPath $zip
Write-Host "Done: $zip ($([math]::Round((Get-Item $zip).Length/1MB,2)) MB)"
(Get-FileHash $zip -Algorithm SHA256).Hash.ToLower()
