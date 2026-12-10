/* King James Bible (KJV) - Windows app 1.0: applies the color (Original, Blue, Wine, Green) and the mode
   (light/dark) before the screen is drawn (no flash). Same code as the author's other Bible apps, with its own keys (kjv-app-*).
   Order: ?cor=... and ?tema=... in the URL (tests and screenshots only) > saved choice > Original / mode of the computer.
   Internal values: padrao=Original, azul=Blue, vinho=Wine, verde=Green; claro=light, escuro=dark. */
(function () {
  "use strict";
  var CORES = ["padrao", "azul", "vinho", "verde"];
  function ler(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  var raiz = document.documentElement;

  var m = /[?&]tema=(claro|escuro)/.exec(location.search);
  var modo = m ? m[1] : ler("kjv-app-modo");
  if (modo !== "claro" && modo !== "escuro") {
    modo = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "escuro" : "claro";
  }
  var c = /[?&]cor=(padrao|azul|vinho|verde)/.exec(location.search);
  var cor = c ? c[1] : ler("kjv-app-cor");
  if (CORES.indexOf(cor) < 0) cor = "padrao";

  raiz.setAttribute("data-modo", modo);
  raiz.setAttribute("data-cor", cor);
  raiz.className += " js";
})();
