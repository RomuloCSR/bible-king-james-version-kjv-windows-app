# Contributing

Thank you for helping. This project exists to help people find salvation through faith in Jesus Christ.

## The one rule

**The Bible text never changes.** The app shows the King James Version exactly as in
`original/eng-kjv2006_vpl.txt` (eBible.org). We do not modernize spelling, fix "typos" in the text,
remove the [square brackets] or add notes. Pull requests that change the Bible text, or the files in
`original/`, will be closed.

Pull requests are welcome only for **code and design**: layout, accessibility, scripts, tests, docs.

## Report an error

Open an issue in the [Issues](https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app/issues) tab
and choose **Bug report**: the book, chapter and verse (or the screen), what you expected and what you saw,
and your Windows version.

## Propose a change

1. Open an issue and choose **Suggestion**, so we can talk before you write code.
2. Fork the repository and create a branch.
3. Change `ui/` (screen), `windows/src/app.cpp` (window) or `ferramentas/` (scripts).
   Never edit `ui/dados/biblia.js` by hand: it is made by `ferramentas/gerar_dados.py`.
4. Run the steps of "For developers" in the README. `conferir_dados.py` must say `RESULTADO: OK, iguais`
   and every line of `resultado-testes.txt` must say OK.
5. Screen words must stay equal to the site (`_docs/textos-en.md` of the site repository).
6. Open a pull request saying what changed and why, with a screenshot for visual changes.

By contributing you agree that your contribution is released under [CC0 1.0](LICENSE) (public domain).
