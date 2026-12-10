#!/usr/bin/env python3
"""King James Bible (KJV) - Windows app 1.0: builds ui/dados/biblia.js from the source file.

Only source (read only): original/eng-kjv2006_vpl.txt, in this repository (eBible.org, public domain;
one verse per line, "GEN 1:1 text"; 31,102 lines, 0 empty verses). The script stops if its SHA-256 differs.
Book names and folders: ferramentas/livros_en.py (copy of the site's scripts/livros_en.py).

The text is copied as it is. The only thing done: a leading "¶ " (paragraph mark of the 1769 text,
2,970 verses) is taken off the verse and kept as a flag, so the app shows a small space above that verse
(same rule as the site). Square brackets [ ] stay as in the file.

Output format: window.BIBLIA = {"livros":[{"n": name, "r": name in references, "s": site folder,
"c": [[verse, ...], ...] (one list per chapter), "p": [[verse numbers with ¶], ...] (one list per chapter)}]}

Run (WSL, in the repository folder):  python3 -B ferramentas/gerar_dados.py
Then run conferir_dados.py (it must say "RESULTADO: OK, iguais").
"""
import hashlib
import json
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(AQUI)  # root of this repository
sys.path.insert(0, AQUI)
from livros_en import LIVROS, slug  # noqa: E402

VPL = os.path.join(APP, "original", "eng-kjv2006_vpl.txt")
SHA256 = "68C5F764BF1C204868C3EB72592035C0947F057B608C2149DBFF765D8DDD86F6"
SAIDA = os.path.join(APP, "ui", "dados", "biblia.js")
PARAGRAFO = "\u00b6 "  # "¶ " at the start of a verse


def ler():
    with open(VPL, "rb") as fh:
        bruto = fh.read()
    if hashlib.sha256(bruto).hexdigest().upper() != SHA256:
        sys.exit("SHA-256 of original/eng-kjv2006_vpl.txt differs: the source file was changed")
    linhas = bruto.decode("utf-8").split("\n")
    if linhas and linhas[-1] == "":
        linhas.pop()
    if len(linhas) != 31102:
        sys.exit(f"expected 31102 lines, found {len(linhas)}")
    versos = {}
    for n, linha in enumerate(linhas, 1):
        m = re.match(r"^(\w{3}) (\d+):(\d+) (.*)$", linha)
        if not m:
            sys.exit(f"line {n} is not in VPL format")
        cap = versos.setdefault(m.group(1), {}).setdefault(int(m.group(2)), {})
        if int(m.group(3)) in cap:
            sys.exit(f"repeated verse on line {n}")
        cap[int(m.group(3))] = m.group(4)
    livros = []
    for _n, cod, nome, ref in LIVROS:
        caps = versos.pop(cod)
        if sorted(caps) != list(range(1, len(caps) + 1)):
            sys.exit(f"{cod}: missing chapters")
        lista, paragrafos = [], []
        for c in sorted(caps):
            vs = caps[c]
            if sorted(vs) != list(range(1, len(vs) + 1)):
                sys.exit(f"{cod}: verses out of order in chapter {c}")
            textos, marcas = [], []
            for v in sorted(vs):
                t = vs[v]
                if t.startswith(PARAGRAFO):
                    t = t[len(PARAGRAFO):]
                    marcas.append(v)
                textos.append(t)
            lista.append(textos)
            paragrafos.append(marcas)
        livros.append({"n": nome, "r": ref, "s": slug(nome), "c": lista, "p": paragrafos})
    if versos:
        sys.exit("VPL codes without a book: " + ", ".join(versos))
    return livros


def main():
    livros = ler()
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    partes = [json.dumps(l, ensure_ascii=False, separators=(",", ":")) for l in livros]
    texto = ("/* Holy Bible, King James Version (KJV), eBible.org, public domain. MADE by ferramentas/gerar_dados.py\n"
             "   from original/eng-kjv2006_vpl.txt (the leading \"\u00b6 \" is kept in \"p\"). Do not edit by hand. */\n"
             "window.BIBLIA = {\"livros\":[\n" + ",\n".join(partes) + "\n]};\n")
    with open(SAIDA, "wb") as fh:
        fh.write(texto.encode("utf-8"))
    n = sum(len(cap) for l in livros for cap in l["c"])
    caps = sum(len(l["c"]) for l in livros)
    par = sum(len(p) for l in livros for p in l["p"])
    print(f"made {SAIDA}: books={len(livros)} chapters={caps} verses={n} paragraph_starts={par}")


if __name__ == "__main__":
    main()
