# compilar.ps1 - builds BibleKingJamesVersionKJV.exe (King James Bible (KJV) for Windows) in windows\build\
# Run (in the repository folder): powershell -ExecutionPolicy Bypass -File windows\compilar.ps1
# Needs GCC (MinGW-w64: g++ and windres in the PATH). Expected: "Done: ...\windows\build\BibleKingJamesVersionKJV.exe"
# Same structure as the author's other Bible apps for Windows (WebView2), no kernel.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force "build" | Out-Null

# 1. Icon (the KJV site icon; made by ferramentas\gerar-icones.ps1)
windres "src\icone.rc" -O coff -o "build\icone.o"
if ($LASTEXITCODE -ne 0) { throw "Error building the icon." }

# 2. App window
g++ -O2 -std=c++17 -Wall -Ikit -c "src\app.cpp" -o "build\app.o"
if ($LASTEXITCODE -ne 0) { throw "Error building the app." }

# 3. One .exe that needs no DLLs of the compiler
g++ -o "build\BibleKingJamesVersionKJV.exe" "build\app.o" "build\icone.o" -mwindows -municode -static -static-libgcc -static-libstdc++ -lole32 -lshell32 -luser32 -lgdi32
if ($LASTEXITCODE -ne 0) { throw "Error making BibleKingJamesVersionKJV.exe." }

Write-Host "Done: $PSScriptRoot\build\BibleKingJamesVersionKJV.exe"
