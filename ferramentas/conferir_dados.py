#!/usr/bin/env python3
"""King James Bible (KJV) - Windows app 1.0: checks, verse by verse, that ui/dados/biblia.js shows exactly
the text of the source file original/eng-kjv2006_vpl.txt (byte by byte).

Rule (same as the site): the text shown = the VPL line after removing only a leading "¶ ".
The checker also confirms:
  - SHA-256 of the VPL, 66 books, 1,189 chapters, 31,102 verses, 0 empty verses;
  - the 2,970 paragraph spaces are on exactly the verses that start with "¶ " in the VPL;
  - no "¶" is left in the text shown;
  - the name and folder of each book (link of Copy/Share) are those of the site (livros-urls.tsv,
    copy of the site's _docs/livros-urls.tsv).
Run (WSL, in the repository folder):  python3 -B ferramentas/conferir_dados.py
Last line: "RESULTADO: OK, iguais" (OK, identical) or "RESULTADO: FALHOU" (failed).
"""
import hashlib
import json
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(AQUI)  # root of this repository
VPL = os.path.join(APP, "original", "eng-kjv2006_vpl.txt")
SHA256 = "68C5F764BF1C204868C3EB72592035C0947F057B608C2149DBFF765D8DDD86F6"
DADOS = os.path.join(APP, "ui", "dados", "biblia.js")
URLS_SITE = os.path.join(AQUI, "livros-urls.tsv")
PARAGRAFO = "\u00b6 "


def main():
    erros = []
    with open(VPL, "rb") as fh:
        bruto = fh.read()
    if hashlib.sha256(bruto).hexdigest().upper() != SHA256:
        erros.append("SHA-256 of the VPL differs")

    with open(DADOS, "rb") as fh:
        js = fh.read().decode("utf-8")
    ini = js.index("window.BIBLIA = ") + len("window.BIBLIA = ")
    app = json.loads(js[ini:js.rindex(";")])["livros"]
    if len(app) != 66:
        erros.append(f"books in the app: {len(app)}")

    # 1. Every VPL line, in file order (the books come in the same order as the 66 of the app)
    linhas = bruto.decode("utf-8").split("\n")
    if linhas and linhas[-1] == "":
        linhas.pop()
    ordem, total, vazios, par_vpl = [], 0, 0, 0
    for linha in linhas:
        m = re.match(r"^(\w{3}) (\d+):(\d+) (.*)$", linha)
        if not m:
            erros.append("VPL line not in format")
            continue
        cod, c, v, t = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)
        if cod not in ordem:
            ordem.append(cod)
        i = ordem.index(cod)
        total += 1
        tem_par = t.startswith(PARAGRAFO)
        esperado = t[len(PARAGRAFO):] if tem_par else t
        par_vpl += tem_par
        try:
            mostrado = app[i]["c"][c - 1][v - 1]
            marcado = v in app[i]["p"][c - 1]
        except (IndexError, KeyError):
            erros.append(f"VPL {cod} {c}:{v} missing in the app")
            continue
        if not mostrado.strip():
            vazios += 1
        if mostrado != esperado:
            erros.append(f"VPL {cod} {c}:{v} different text")
        if marcado != tem_par:
            erros.append(f"VPL {cod} {c}:{v} paragraph space differs")
        if "\u00b6" in mostrado:
            erros.append(f"VPL {cod} {c}:{v} the ¶ sign would be shown")
    n_app = sum(len(c) for l in app for c in l["c"])
    caps = sum(len(l["c"]) for l in app)
    par_app = sum(len(p) for l in app for p in l["p"])
    if n_app != total:
        erros.append(f"verses: VPL={total} app={n_app}")
    if par_app != par_vpl:
        erros.append(f"paragraph spaces: VPL={par_vpl} app={par_app}")

    # 2. Name and folder of each book equal to the site
    with open(URLS_SITE, encoding="utf-8") as fh:
        tab = fh.read().splitlines()[1:]
    if len(tab) != 66:
        erros.append(f"livros-urls.tsv: {len(tab)} books")
    for i, ln in enumerate(tab):
        partes = ln.split("\t")
        if i < len(app) and (app[i]["n"] != partes[1] or app[i]["s"] != partes[2].rstrip("/")):
            erros.append(f"book {i + 1}: app={app[i]['n']}/{app[i]['s']} site={partes[1]}/{partes[2]}")
    print(f"names and folders checked with the site: {len(tab)} books")
    print(f"books={len(app)} chapters={caps} verses VPL={total} app={n_app} empty={vazios} "
          f"paragraph spaces VPL={par_vpl} app={par_app}")
    for e in erros[:30]:
        print("ERRO:", e)
    ok = (not erros and total == 31102 and n_app == 31102 and caps == 1189 and vazios == 0
          and par_vpl == 2970)
    print("RESULTADO: OK, iguais" if ok else "RESULTADO: FALHOU")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
