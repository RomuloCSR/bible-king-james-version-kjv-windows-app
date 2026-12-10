# Holy Bible · King James Version (KJV) — Windows Computer

**Version 12/2026 · Public Domain**

The complete Holy Bible, King James Version, on your Windows computer. The text is the standardized 1769 text, unchanged.

## [🪟 Download for Windows](https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app/releases/latest/download/BibleKingJamesVersionKJV-Windows.zip)

**Free • No ads • Works without internet • No installation needed**

---

## Use it in 3 steps

1. Click **🪟 Download for Windows** above. The file `BibleKingJamesVersionKJV-Windows.zip` is downloaded.
2. In the *Downloads* folder, right-click the file → **Extract All...** → **Extract**.
3. Open the folder `BibleKingJamesVersionKJV` and **double-click** **`BibleKingJamesVersionKJV.exe`**.

It works on Windows 11 or on an up-to-date Windows 10.

### If the blue screen "Windows protected your PC" appears

Windows shows that notice for any new program that does not come from the Microsoft Store. It is a normal notice
and does not mean the program has a problem.

Click **More info** (under the text of the notice) and then **Run anyway**.

### Carry it on a USB stick

Copy the **whole folder `BibleKingJamesVersionKJV`** to the USB stick. On any Windows computer, open the folder and
double-click `BibleKingJamesVersionKJV.exe`.

> Keep together, in the same folder: `BibleKingJamesVersionKJV.exe`, `WebView2Loader.dll` and the `ui` folder.
> Without them the program does not open.

**Send it to someone who needs it:** copy this link:

```
https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app/releases/latest/download/BibleKingJamesVersionKJV-Windows.zip
```

---

## Screens

| Home | John 3 (verse 16 marked) | About |
|---|---|---|
| ![Home: the 66 books, Old and New Testament](docs/screenshots/home.png) | ![John 3: verses with numbers, a small space above new paragraphs, bottom bar Prev., A−, A+, Copy, Share, Next](docs/screenshots/john-3.png) | ![About: version, what it is, square brackets and the paragraph mark explained](docs/screenshots/about.png) |

## What the program does

* The 66 books, 1,189 chapters and 31,102 verses of the King James Version (standardized 1769 text), exactly as in the source file.
* Click the Bible icon (or the title) at the top to go Home, the list of the books.
* Old and New Testament, books, chapters and verses. Buttons **‹ Prev.** and **Next ›**, or the keyboard arrows.
* Larger or smaller text (**A−** and **A+**, or `Ctrl` `+` and `Ctrl` `−`).
* **Copy** and **Share** the chapter or only the marked verses (click a verse to mark it), with the link of the chapter
  on the site and the links to download the apps. Paste it in WhatsApp, an email or a message.
* 4 colors (Original, Blue, Wine, Green) and light or dark mode.
* Remembers the last chapter read.
* Free, no ads, no sign-up and no data collected. Works without internet.

**How the text is shown:** words in [square brackets] are words the translators added to make the English clear; they stay
as in the file. In the old 1769 text the sign ¶ (pilcrow) marked where a new paragraph begins; it is not part of the
Scripture, so the app shows only a small space above that verse.

## Is it safe?

Yes. The project is free, non-profit and open source: everything inside the program is on this page, so anyone can check it.
It only uses the internet if you click a link in **About** (site, eBible.org or GitHub), which opens in your browser.

If the program says **WebView2** is missing: it already comes with Windows 10 and 11. If it is missing, download it free
from the Microsoft website: [Microsoft Edge WebView2](https://developer.microsoft.com/microsoft-edge/webview2/).

## Links

* Read online: [biblialivre.app.br/bible-king-james-version-kjv](https://www.biblialivre.app.br/bible-king-james-version-kjv/)
* King James Bible for Android phone: [bible-king-james-version-kjv-android-app-apk](https://github.com/RomuloCSR/bible-king-james-version-kjv-android-app-apk)
* King James Bible for Linux computer: [bible-king-james-version-kjv-linux-app](https://github.com/RomuloCSR/bible-king-james-version-kjv-linux-app)
* Site project (open source): [bible-king-james-version-kjv](https://github.com/RomuloCSR/bible-king-james-version-kjv)
* Source of the text: [eBible.org, King James (Authorized) Version](https://ebible.org/find/details.php?id=eng-kjv2006)
* Versions: the [Releases](https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app/releases) tab

Found an error? Please report it only on GitHub, in the **[Issues](https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app/issues)** tab.
Voluntary donations to the ministry via PayPal: `rocosari@gmail.com`

---

## For developers

Everything the program needs is in this repository. Nothing reads folders outside it.
Some names are in Portuguese, as in the author's other projects: `ferramentas` = tools, `gerar` = make,
`conferir` = check, `testes` = tests, `compilar` = build, `empacotar` = package, `fontes` = sources, `livros` = books.

| Folder / file | What it is |
|---|---|
| `original/` | the eBible.org source files, exact copy: `eng-kjv2006_vpl.txt` (one verse per line, `GEN 1:1 text`) and `eng-kjv2006_about.htm` |
| `fontes/LEIA-ME.md` | all sources: links, download date, SHA-256, license, what each file contains |
| `ui/` | the screen (HTML, CSS and JavaScript). `ui/dados/biblia.js` is made by a script, do not edit it by hand |
| `windows/src/app.cpp` | the Windows window with WebView2 (`icone.rc` + `biblia.ico`: the icon) |
| `windows/kit/` | files of the Microsoft WebView2 SDK (`WebView2.h` and `WebView2Loader.dll`) |
| `windows/compilar.ps1` / `empacotar.ps1` | make `BibleKingJamesVersionKJV.exe` and the zip |
| `windows/capturar-janela.ps1` | opens the program, takes a screenshot of the window and closes only that process, by PID (for the tests) |
| `ferramentas/gerar_dados.py` / `conferir_dados.py` | make and check `biblia.js` against the VPL |
| `ferramentas/livros_en.py` / `livros-urls.tsv` | book names and site folders (copies from the site) |
| `ferramentas/gerar-icones.ps1` | `windows/src/biblia.ico` from `ui/imagens/icone.png` |
| `ferramentas/testes.ps1` | screenshots, Copy and "remember" tests, the real program, all chapters on screen, forbidden words |
| `docs/screenshots/` | the screenshots of this README |

Requirements: GCC / MinGW-w64 (`g++` and `windres`), WSL with Python 3 (standard library only), Microsoft Edge.
Build and check (PowerShell, in the folder of this repository):

| Step | Command | Expected |
|---|---|---|
| 1 | `wsl -e sh -c "python3 -B ferramentas/gerar_dados.py && python3 -B ferramentas/conferir_dados.py"` | `books=66 chapters=1189 verses=31102 paragraph_starts=2970` and `RESULTADO: OK, iguais` |
| 2 | `powershell -ExecutionPolicy Bypass -File windows\compilar.ps1` | `Done: ...\windows\build\BibleKingJamesVersionKJV.exe` (warnings about `#pragma warning` from `WebView2.h` are normal) |
| 3 | `powershell -ExecutionPolicy Bypass -File windows\empacotar.ps1` | `Done: ...\release-1.0\BibleKingJamesVersionKJV-Windows.zip (1.5 MB)` and its SHA-256 |
| 4 | `powershell -ExecutionPolicy Bypass -File ferramentas\testes.ps1` | every line says `OK`; report in `release-1.0\_capturas\resultado-testes.txt` |

The checker compares the text on screen with the VPL after removing only the leading "¶ ", byte by byte.
The zip goes to `release-1.0\` (outside git). The program saves the last chapter, text size, color and mode
(keys `kjv-app-*`) in `%LOCALAPPDATA%\BibleKingJamesVersionKJV`. Version 1.0.

**The Bible text never changes.** Read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

- **Bible text:** King James Version, public domain (source: [eBible.org](https://ebible.org/find/details.php?id=eng-kjv2006)).
- **Note on the United Kingdom:** a royal letters patent there covers only printing the KJV, or importing printed copies, in the UK.
  It has no effect outside the UK, where the text is in the public domain.
  Source: the about file from eBible.org, kept in [original/eng-kjv2006_about.htm](original/eng-kjv2006_about.htm).
- **Code, screens and docs:** [CC0 1.0](LICENSE) (public domain). Anyone may copy, use, change and publish, without asking.
