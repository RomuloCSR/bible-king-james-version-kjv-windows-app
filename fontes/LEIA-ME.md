# fontes/ — all the sources of this app

The Bible text is in [`../original/`](../original): an exact copy of the eBible.org files, **not one byte changed**
(the same files as the site repository `bible-king-james-version-kjv`). `.gitattributes` has `original/** -text`,
so git never changes their line endings.

## Where it was downloaded

| Item | Value |
|---|---|
| Publisher | eBible.org (text courtesy of the Crosswire Bible Society and eBible.org) |
| Bible page | https://ebible.org/find/details.php?id=eng-kjv2006 |
| Download | https://ebible.org/Scriptures/eng-kjv2006_vpl.zip |
| Download date | 2026-12-10 |
| Edition | King James (Authorized) Version, standardized text of 1769, only the 66 books |
| License | Public Domain (see the UK note below) |

## The files

| File | Size | SHA-256 | What it contains |
|---|---|---|---|
| `original/eng-kjv2006_vpl.txt` | 4,490,049 bytes | `68C5F764BF1C204868C3EB72592035C0947F057B608C2149DBFF765D8DDD86F6` | one verse per line, `GEN 1:1 text`; UTF-8 without BOM; 31,102 lines, 66 books, 1,189 chapters, 0 empty verses; 2,970 lines start with "¶ " |
| `original/eng-kjv2006_about.htm` | 2,169 bytes | `C34589858EED5EEF0AF7C613115D3CF511424818C43C76074F0E643E61E14F77` | eBible.org's description: edition, license, the UK note, credits |

To check a file yourself: `Get-FileHash original\eng-kjv2006_vpl.txt` (Windows PowerShell) or
`sha256sum original/eng-kjv2006_vpl.txt` (Linux). `gerar_dados.py` and `conferir_dados.py` stop if it differs.

## How the app uses the text

- `ferramentas/gerar_dados.py` reads the VPL and writes `ui/dados/biblia.js`. The text is copied as it is.
- Words in [square brackets] stay exactly as in the file: they are words the translators added.
- **The paragraph mark ¶ (pilcrow):** in the old 1769 text it marked where a new paragraph begins; it is not part
  of the Scripture. The app never shows the sign: the verse gets a small space above (CSS class `paragrafo`),
  the same rule as the site.
- `ferramentas/conferir_dados.py` compares every verse with the VPL, byte by byte, after removing only that
  leading "¶ ", and checks that the 2,970 paragraph spaces are on exactly the same verses.
- `ferramentas/teste-inicio.html` (run by `testes.ps1`) walks all 1,189 chapters on screen and checks the text shown.

## Other sources (not Bible text)

| File | Source |
|---|---|
| `ferramentas/livros_en.py` | copy of `scripts/livros_en.py` of the site (66 names, folders, VPL codes; CC0) |
| `ferramentas/livros-urls.tsv` | copy of `_docs/livros-urls.tsv` of the site (folder of each book, for the Copy/Share link) |
| `ui/imagens/icone.png` | copy of `assets/imagens/icone.png` of the site (256 px); `windows/src/biblia.ico` is made from it |
| `ui/css/estilo.css`, `ui/js/` | made for the author's Bible apps (CC0); colors equal to the site |
| `windows/kit/WebView2.h`, `windows/kit/WebView2Loader.dll` | Microsoft Edge WebView2 SDK (Microsoft's license, redistributable) |

## Note on the United Kingdom

A royal letters patent covers only printing the KJV, or importing printed copies, in the United Kingdom.
It has no effect outside the UK, where the text is firmly in the public domain.
Source: eBible.org (`original/eng-kjv2006_about.htm`).
