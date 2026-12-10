# King James Bible (KJV) - Windows app 1.0: tests by script (run after compilar.ps1 and empacotar.ps1).
#  1. Screenshots in Edge (WebView2 uses the same engine): PC 1360x768, light and dark, About, colors.
#  2. Copy text (John 3:16 marked, and Jude 1 whole) compared with the format of the site, including the
#     invitation "Download the app:" with the 3 repositories, "Read online:" and PayPal; "remember the last chapter".
#  3. The real Windows app: opens BibleKingJamesVersionKJV.exe taken out of the zip and takes a screenshot of each screen.
#     The test closes only the process it opened itself (by its PID). It never closes the owner's programs.
#  4. Forbidden words in the app texts, in README.txt of the zip, in README.md and in RELEASE.md = 0.
#  5. Icon and title open Home; Genesis 1:3 equal to the source; ALL 1,189 chapters as shown on screen
#     (31,102 verses, 2,970 paragraph spaces, no ¶ sign); GitHub of this app in About.
# Output: release-1.0\_capturas\ and release-1.0\_capturas\resultado-testes.txt (outside git). Every line must say OK.
# Run (in the repository folder): powershell -ExecutionPolicy Bypass -File ferramentas\testes.ps1
$ErrorActionPreference = 'Continue'
$raiz  = Split-Path -Parent $PSScriptRoot
$out   = Join-Path $raiz 'release-1.0\_capturas'
New-Item -ItemType Directory -Force $out | Out-Null
$edge  = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
# Own profile of the test (never the owner's profile)
$perfil = Join-Path $env:TEMP 'kjv-windows-edge-perfil'
$base  = 'file:///' + ((Join-Path $raiz 'ui\index.html') -replace '\\', '/')
$GH    = 'https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app'
$SITE  = 'https://www.biblialivre.app.br/bible-king-james-version-kjv/'
$log = New-Object Collections.Generic.List[string]
function L($s) { $log.Add($s); $s }

# ---------- 1. Screenshots in Edge (PC size) ----------
$telas = [ordered]@{
  '01-genesis-1'      = '?tema=claro&cap=1-1'
  '02-psalm-23'       = '?tema=claro&cap=19-23'
  '03-john-3-marked'  = '?tema=claro&cap=43-3&marcar=16'
  '04-revelation-22'  = '?tema=claro&cap=66-22'
  '05-dark-john-3'    = '?tema=escuro&cap=43-3'
  '06-books'          = '?tema=claro&livros=1&cap=43-3'
  '07-chapters'       = '?tema=claro&caps=1&cap=19-23'
  '08-about'          = '?tema=claro&sobre=1'
  '09-about-dark'     = '?tema=escuro&sobre=1'
  '10-home'           = '?tema=claro&inicio=1&cap=40-1'
}
foreach ($cor in 'padrao','azul','vinho','verde') {
  foreach ($modo in 'claro','escuro') { $telas["11-color-$cor-$modo"] = "?tema=$modo&cor=$cor&cap=19-23" }
}
foreach ($t in $telas.Keys) {
  $png = Join-Path $out "edge-pc-$t.png"
  & $edge --headless --disable-gpu --hide-scrollbars --user-data-dir="$perfil" --allow-file-access-from-files `
    --virtual-time-budget=3000 "--window-size=1360,768" "--screenshot=$png" ($base + $telas[$t]) 2>$null | Out-Null
  Start-Sleep -Milliseconds 300
}
$n = (Get-ChildItem $out -Filter 'edge-pc-*.png').Count
L "1. Screenshots at PC size (1360x768): $n files"

# ---------- 2. Copy text and remember ----------
function TextoCopiar($q) {
  $dom = Join-Path $env:TEMP 'kjv-windows-dom.txt'
  Start-Process -FilePath $edge -Wait -NoNewWindow -RedirectStandardOutput $dom -ArgumentList `
    '--headless', '--disable-gpu', '--allow-file-access-from-files', "--user-data-dir=`"$perfil-dom`"", '--virtual-time-budget=4000', '--dump-dom', "`"$base$q`""
  $h = [IO.File]::ReadAllText($dom, [Text.Encoding]::UTF8)
  if ($h -match '(?s)<pre id="teste-copiar" hidden="">(.*?)</pre>') {
    return [uri]::UnescapeDataString($Matches[1])
  }
  return $null
}
$convite = "`n`nDownload the app:`nAndroid (phone): https://github.com/RomuloCSR/bible-king-james-version-kjv-android-app-apk" +
  "`nWindows (computer): https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app" +
  "`nLinux (computer): https://github.com/RomuloCSR/bible-king-james-version-kjv-linux-app" +
  "`nRead online: $SITE"
$assin = "`n`n—`nHoly Bible · King James Version (KJV)`nVersion 12/2026 · Public Domain" +
  "`nOpen project: https://github.com/RomuloCSR/bible-king-james-version-kjv`nVoluntary donations to the ministry via PayPal: rocosari@gmail.com"
$jo = TextoCopiar '?copiar=1&cap=43-3&marcar=16'
$v316 = '[16] For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'
$ok1 = $jo -and ($jo -ceq "John 3:16`n`n$v316`n`n${SITE}john/john3.html$convite$assin")
L "2a. Copy John 3:16 marked (whole text identical, no ¶, with the invitation): $(if ($ok1) {'OK'} else {'FALHOU'})"
if ($jo) { [IO.File]::WriteAllText((Join-Path $out 'copy-john-3-16.txt'), $jo, (New-Object Text.UTF8Encoding $false)) }
$jd = TextoCopiar '?copiar=1&cap=65-1'
$ok2 = $jd -and $jd.StartsWith("Jude 1`n`n[1] Jude, the servant of Jesus Christ") -and $jd.Contains("`n`n[25] To the only wise God") -and
  $jd.EndsWith("${SITE}jude/jude1.html$convite$assin") -and -not $jd.Contains([string][char]0xB6)
L "2b. Copy Jude 1 whole (25 verses, link, invitation, no ¶): $(if ($ok2) {'OK'} else {'FALHOU'})"
$ps = TextoCopiar '?copiar=1&cap=19-23&marcar=1'
$ok3 = $ps -and $ps.StartsWith("Psalm 23:1`n`n[1] A Psalm of David. The LORD [is] my shepherd; I shall not want.`n`n${SITE}psalms/psalms23.html")
L "2c. Copy Psalm 23:1 (heading 'Psalm', [brackets] kept, folder psalms): $(if ($ok3) {'OK'} else {'FALHOU'})"

$dom2 = Join-Path $env:TEMP 'kjv-windows-dom2.txt'
$lembrar = 'file:///' + ((Join-Path $PSScriptRoot 'teste-lembrar.html') -replace '\\', '/')
Start-Process -FilePath $edge -Wait -NoNewWindow -RedirectStandardOutput $dom2 -ArgumentList `
  '--headless', '--disable-gpu', '--allow-file-access-from-files', "--user-data-dir=`"$perfil-lembrar`"", '--virtual-time-budget=6000', '--dump-dom', "`"$lembrar`""
$h2 = [IO.File]::ReadAllText($dom2)
L "2d. Remember the last chapter (Genesis 4, key kjv-app-pos, close and open): $(if ($h2 -match 'LEMBROU_OK') {'OK'} else {'FALHOU'})"

# ---------- 3. The real Windows app ----------
$zip = Join-Path $raiz 'release-1.0\BibleKingJamesVersionKJV-Windows.zip'
$tmp = Join-Path $env:TEMP 'kjv-windows-app-teste'
Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
Expand-Archive $zip $tmp
$exe = Join-Path $tmp 'BibleKingJamesVersionKJV\BibleKingJamesVersionKJV.exe'
$cap = Join-Path $raiz 'windows\capturar-janela.ps1'
$win = [ordered]@{
  'windows-01-home' = '?tema=claro&inicio=1&cap=40-1'
  'windows-02-genesis-1' = '?tema=claro&cap=1-1'
  'windows-03-john-3' = '?tema=claro&cap=43-3&marcar=16'
  'windows-04-revelation-22' = '?tema=claro&cap=66-22'
  'windows-05-dark-john-3' = '?tema=escuro&cap=43-3'
  'windows-06-wine' = '?tema=claro&cor=vinho&cap=19-23'
  'windows-07-about' = '?tema=claro&sobre=1'
  'windows-08-about-dark' = '?tema=escuro&sobre=1'
  'windows-09-normal-start' = ''
}
foreach ($k in $win.Keys) {
  $r = & powershell -ExecutionPolicy Bypass -File $cap $exe (Join-Path $out "$k.png") $win[$k]
  $ok = ($r -join ' ') -match "titulo='King James Version \(KJV\) . v\.12/26'.*fechado: True"
  L "3. $k : $(if ($ok) {'OK'} else {'FALHOU'}) | $($r -join ' | ')"
}

# ---------- 4. Forbidden words ----------
# App texts (everything except the Bible text, which is copied as it is), README.txt of the zip, README and RELEASE.md.
$proibidas = '(?<![-\w])child', '\bchildren\b', '\bkids?\b', '\bPIX\b', '\bNKJV\b', 'New King James', '\bKJ21\b', '\bMEV\b',
  '\bNIV\b', '\bESV\b', '\bupdated\b', '\bmodernized\b', 'Reina', 'Valera', 'rv1909', 'Biblia ', 'Traduzida',
  'criança', 'youtube', 'adsense'
$arquivos = @(Get-ChildItem (Join-Path $raiz 'ui') -Recurse -File | Where-Object { $_.Name -ne 'biblia.js' -and $_.Extension -ne '.png' })
$arquivos += Get-ChildItem (Join-Path $tmp 'BibleKingJamesVersionKJV\README.txt')
$arquivos += Get-ChildItem (Join-Path $raiz 'README.md') -ErrorAction SilentlyContinue
$arquivos += Get-ChildItem (Join-Path $raiz 'release-1.0\RELEASE.md') -ErrorAction SilentlyContinue
$achou = 0
foreach ($f in $arquivos) {
  $txt = [IO.File]::ReadAllText($f.FullName, [Text.Encoding]::UTF8)
  foreach ($p in $proibidas) {
    $m = [regex]::Matches($txt, $p, 'IgnoreCase')
    if ($m.Count) { $achou += $m.Count; L "   FORBIDDEN '$p' x$($m.Count) in $($f.FullName)" }
  }
}
L "4. Forbidden words in app texts, README.txt of the zip, README and RELEASE.md ($($arquivos.Count) files): $achou $(if ($achou -eq 0) {'OK'} else {'FALHOU'})"

# ---------- 5. Home by the icon and the title; all chapters on screen ----------
$dom3 = Join-Path $env:TEMP 'kjv-windows-dom3.txt'
$inicio = 'file:///' + ((Join-Path $PSScriptRoot 'teste-inicio.html') -replace '\\', '/')
Start-Process -FilePath $edge -Wait -NoNewWindow -RedirectStandardOutput $dom3 -ArgumentList `
  '--headless', '--disable-gpu', '--allow-file-access-from-files', "--user-data-dir=`"$perfil-inicio`"", '--virtual-time-budget=60000', '--dump-dom', "`"$inicio`""
$h3 = [IO.File]::ReadAllText($dom3)
$r5 = if ($h3 -match '<pre id="r">(.*?)</pre>') { $Matches[1] } else { 'no answer' }
$okGh = $r5 -match ('GITHUB=' + [regex]::Escape([uri]::EscapeDataString($GH)) + '(\s|$)')
foreach ($k in 'ROTULO', 'ICONE', 'TITULO', 'ABRIU', 'GN13') { L "5. $k`: $(if ($r5 -match "$k`_OK") {'OK'} else {'FALHOU'})" }
$tela = if ($r5 -cmatch '(TELA_\S+(?: (?!GITHUB)\S+)*)') { $Matches[1].Trim() } else { 'TELA no answer' }
L "5. All chapters on screen: $tela"
L "5. GitHub of this app in About: $(if ($okGh) {'OK'} else {'FALHOU'})"

[IO.File]::WriteAllText((Join-Path $out 'resultado-testes.txt'), ($log -join "`r`n"), (New-Object Text.UTF8Encoding $false))
