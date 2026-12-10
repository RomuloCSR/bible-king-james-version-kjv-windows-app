/* King James Bible (KJV) - Windows app 1.0: the reader. Same code as the author's other Bible apps 1.0
   (Home by the icon and by the title, books, chapters, verses, Prev./Next, A−/A+, Copy and Share, colors,
   light/dark mode, About), with English words equal to the KJV site (_docs/textos-en.md of the site). No internet.
   The text comes from dados/biblia.js (made by ferramentas/gerar_dados.py, never by hand).
   The ¶ sign of the 1769 text is never shown: a verse listed in "p" gets the class "paragrafo" (small space above).
   Saved on the computer (localStorage, keys kjv-app-*): last chapter read, text size, color and mode.

   Only for tests and screenshots (nothing is saved when used):
     ?cap=43-3      opens John 3 (book 1 to 66 - chapter)
     ?marcar=16,17  marks these verses     ?sobre=1  opens About
     ?livros=1 / ?caps=1  opens the books / chapters panel     ?inicio=1  opens Home (list of the books)
     ?tema=escuro&cor=azul (tema.js)     ?copiar=1  writes the Copy text in a hidden block (testes.ps1)
   Optional bridge of the apps: window.BibliaApp.copiar(text) and .compartilhar(title, text) (Android).
   Android calls window.BibliaVoltar() on the Back button.
   Internal names in Portuguese, as in the author's other apps (livro = book, capítulo = chapter, versículo = verse). */
(function () {
  "use strict";
  var LIVROS = window.BIBLIA.livros;
  var N_AT = 39;
  var NOME = "Holy Bible · King James Version (KJV)";
  var SITE = "https://www.biblialivre.app.br/bible-king-james-version-kjv/";
  var PROJETO = "https://github.com/RomuloCSR/bible-king-james-version-kjv";  /* open project of the site (Copy/Share, as on the site) */
  var CORES = ["padrao", "azul", "vinho", "verde"];
  var NOMES_COR = { padrao: "Original", azul: "Blue", vinho: "Wine", verde: "Green" };
  var NOMES_MODO = { claro: "light", escuro: "dark" };
  var busca = location.search;
  var TESTE = /[?&](cap|tema|cor|sobre|marcar|livros|caps|copiar|inicio)=/.test(busca);
  var raiz = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  function ler(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { if (TESTE) return; try { window.localStorage.setItem(k, v); } catch (e) {} }
  function param(nome) {
    var m = new RegExp("[?&]" + nome + "=([^&#]*)").exec(busca);
    return m ? decodeURIComponent(m[1]) : null;
  }

  /* ---------- State: book (0-65) and chapter (1-n) ---------- */
  var E = { b: 0, c: 1 };
  (function () {
    var p = param("cap") || ler("kjv-app-pos");
    var m = /^(\d+)-(\d+)$/.exec(p || "");
    if (m) {
      var b = parseInt(m[1], 10) - 1, c = parseInt(m[2], 10);
      if (LIVROS[b] && c >= 1 && c <= LIVROS[b].c.length) { E.b = b; E.c = c; }
    }
    var f = parseInt(ler("kjv-app-fonte"), 10);
    if (!TESTE && f >= 14 && f <= 40) raiz.style.setProperty("--fonte", f + "px");
  })();
  var marcados = {};

  function nomeTestamento(b) { return b < N_AT ? "OT" : "NT"; }

  function aviso(txt) {
    var a = $("aviso");
    a.textContent = txt;
    a.classList.add("visivel");
    clearTimeout(aviso.t);
    aviso.t = setTimeout(function () { a.classList.remove("visivel"); }, 1900);
  }

  /* Window/tab title as on the site: "John 3 | King James Version · v.12/26" (uses "KJV" past 50 characters) */
  function curto(opcoes) {
    for (var i = 0; i < opcoes.length; i++) if (opcoes[i].length <= 50) return opcoes[i];
    return opcoes[opcoes.length - 1];
  }

  /* ---------- Show the chapter ---------- */
  function mostrar() {
    var l = LIVROS[E.b], versos = l.c[E.c - 1], par = l.p[E.c - 1];
    var ref = l.r + " " + E.c;
    marcados = {};
    $("onde").textContent = l.n + " • Chapter " + E.c;
    $("btnTestamento").textContent = nomeTestamento(E.b);
    $("btnLivro").textContent = l.n;
    $("btnCapitulo").textContent = "Ch. " + E.c;
    $("referencia").textContent = ref;
    document.title = curto([ref + " | King James Version · v.12/26", ref + " | KJV · v.12/26", ref + " | KJV"]);
    var caixa = $("texto");
    caixa.textContent = "";
    for (var i = 0; i < versos.length; i++) {
      var p = document.createElement("p");
      p.id = "v" + (i + 1);
      p.setAttribute("data-n", String(i + 1));
      if (par.indexOf(i + 1) >= 0) p.className = "paragrafo";
      var n = document.createElement("span");
      n.className = "num";
      n.textContent = "[" + (i + 1) + "]";
      p.appendChild(n);
      p.appendChild(document.createTextNode(" " + versos[i]));
      caixa.appendChild(p);
    }
    $("btnAnt").disabled = E.b === 0 && E.c === 1;
    $("btnProx").disabled = E.b === LIVROS.length - 1 && E.c === l.c.length;
    $("leitura").scrollTop = 0;
    guardar("kjv-app-pos", (E.b + 1) + "-" + E.c);
  }
  function abrir(b, c) {
    if (!LIVROS[b] || c < 1 || c > LIVROS[b].c.length) return;
    E.b = b; E.c = c;
    mostrar();
  }
  function proximo() {
    if (E.c < LIVROS[E.b].c.length) abrir(E.b, E.c + 1);
    else if (E.b < LIVROS.length - 1) abrir(E.b + 1, 1);
  }
  function anterior() {
    if (E.c > 1) abrir(E.b, E.c - 1);
    else if (E.b > 0) abrir(E.b - 1, LIVROS[E.b - 1].c.length);
  }

  /* ---------- Text size ---------- */
  function fonteAtual() { return Math.round(parseFloat(getComputedStyle($("texto")).fontSize)) || 18; }
  function mudarFonte(d) {
    var n = Math.max(14, Math.min(40, fonteAtual() + d));
    raiz.style.setProperty("--fonte", n + "px");
    guardar("kjv-app-fonte", n);
  }

  /* ---------- Color and mode ---------- */
  function rotulos() {
    $("btnCor").setAttribute("aria-label", "Change the color (now: " + NOMES_COR[raiz.getAttribute("data-cor")] + ")");
    $("btnModo").setAttribute("aria-label", "Change the mode (now: " + NOMES_MODO[raiz.getAttribute("data-modo")] + ")");
  }
  function trocarCor() {
    var cor = raiz.getAttribute("data-cor");
    cor = CORES[(CORES.indexOf(cor) + 1) % CORES.length];
    raiz.setAttribute("data-cor", cor);
    guardar("kjv-app-cor", cor);
    rotulos();
    aviso("Color: " + NOMES_COR[cor]);
  }
  function trocarModo() {
    var modo = raiz.getAttribute("data-modo") === "escuro" ? "claro" : "escuro";
    raiz.setAttribute("data-modo", modo);
    guardar("kjv-app-modo", modo);
    rotulos();
    aviso("Mode: " + NOMES_MODO[modo]);
  }

  /* ---------- Copy / Share: the same text as the site ---------- */
  function montarTexto() {
    var l = LIVROS[E.b];
    var todos = $("texto").querySelectorAll("p[data-n]");
    var lista = [], nums = [];
    for (var i = 0; i < todos.length; i++) {
      var n = todos[i].getAttribute("data-n");
      if (marcados[n]) { lista.push(todos[i]); nums.push(n); }
    }
    if (!lista.length) lista = todos;
    var ref = l.r + " " + E.c + (nums.length ? ":" + nums.join(",") : "");
    var linhas = [];
    for (var j = 0; j < lista.length; j++) linhas.push(lista[j].textContent);
    var url = SITE + l.s + "/" + l.s + E.c + ".html";  /* same page of the site */
    var texto = ref + "\n\n" + linhas.join("\n\n") + "\n\n" + url + "\n\n" +
      "Download the app:\n" +
      "Android (phone): https://github.com/RomuloCSR/bible-king-james-version-kjv-android-app-apk\n" +
      "Windows (computer): https://github.com/RomuloCSR/bible-king-james-version-kjv-windows-app\n" +
      "Linux (computer): https://github.com/RomuloCSR/bible-king-james-version-kjv-linux-app\n" +
      "Read online: " + SITE +
      "\n\n—\n" + NOME + "\nVersion 12/2026 · Public Domain\n" +
      "Open project: " + PROJETO + "\n" +
      "Voluntary donations to the ministry via PayPal: rocosari@gmail.com";
    return { ref: ref, texto: texto, versos: nums.length };
  }
  function paraArea(texto, ok) {
    var app = window.BibliaApp;
    if (app && app.copiar) { app.copiar(texto); aviso(ok); return; }
    function reserva() {
      var t = document.createElement("textarea");
      t.value = texto; t.setAttribute("readonly", "");
      t.style.position = "fixed"; t.style.top = "0"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      var deu = false;
      try { deu = document.execCommand("copy"); } catch (e) { deu = false; }
      document.body.removeChild(t);
      aviso(deu ? ok : "Could not copy");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(function () { aviso(ok); }, reserva);
    } else reserva();
  }
  function copiar() {
    var m = montarTexto();
    paraArea(m.texto, m.versos ? "Verses copied" : "Chapter copied");
  }
  function enviar() {
    var m = montarTexto();
    var app = window.BibliaApp;
    if (app && app.compartilhar) { app.compartilhar(m.ref + " - " + NOME, m.texto); return; }
    if (navigator.share && /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)) {
      navigator.share({ title: m.ref + " - " + NOME, text: m.texto }).catch(function () {});
      return;
    }
    paraArea(m.texto, "Copied: paste it where you want to share");
  }

  /* ---------- Panels ---------- */
  var quemAbriu = null;
  function abertoAgora() { return document.querySelector(".fundo:not([hidden])"); }
  function abrirPainel(id, foco) {
    fecharPaineis(true);
    quemAbriu = document.activeElement;
    $(id).hidden = false;
    var alvo = foco || $(id).querySelector(".atual") || $(id).querySelector("button, a");
    if (alvo) { alvo.focus(); if (alvo.scrollIntoView) alvo.scrollIntoView({ block: "nearest" }); }
  }
  function fecharPaineis(semFoco) {
    var f = abertoAgora();
    if (!f) return false;
    f.hidden = true;
    if (!semFoco && quemAbriu && quemAbriu.focus) quemAbriu.focus();
    return true;
  }
  function botaoLivro(g, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = LIVROS[i].n;
    if (i === E.b) { b.className = "atual"; b.setAttribute("aria-current", "true"); }
    b.onclick = function () {
      if (LIVROS[i].c.length === 1) { fecharPaineis(true); abrir(i, 1); $("btnLivro").focus(); }
      else painelCaps(i);
    };
    g.appendChild(b);
  }
  /* Home (icon or title at the top): the list of the books, Old and New Testament, as on the site. */
  function painelInicio() {
    $("tituloLivros").textContent = "Home · 66 books • Old and New Testament";
    $("abasLivros").hidden = true;
    var g = $("gradeLivros");
    g.textContent = "";
    [["Old Testament", 0, N_AT], ["New Testament", N_AT, LIVROS.length]].forEach(function (t) {
      var h = document.createElement("h3");
      h.className = "secao";
      h.textContent = t[0];
      g.appendChild(h);
      for (var i = t[1]; i < t[2]; i++) botaoLivro(g, i);
    });
    abrirPainel("painelLivros");
  }
  function painelLivros(at) {
    $("tituloLivros").textContent = "Choose the book";
    $("abasLivros").hidden = false;
    $("abaAT").setAttribute("aria-pressed", at ? "true" : "false");
    $("abaNT").setAttribute("aria-pressed", at ? "false" : "true");
    var g = $("gradeLivros");
    g.textContent = "";
    var ini = at ? 0 : N_AT, fim = at ? N_AT : LIVROS.length;
    for (var i = ini; i < fim; i++) botaoLivro(g, i);
    if ($("painelLivros").hidden) abrirPainel("painelLivros");
  }
  function painelCaps(b) {
    var l = LIVROS[b];
    $("tituloCaps").textContent = l.n + " • " + l.c.length + (l.c.length === 1 ? " chapter" : " chapters");
    var g = $("gradeCaps");
    g.textContent = "";
    for (var c = 1; c <= l.c.length; c++) {
      (function (c) {
        var bt = document.createElement("button");
        bt.type = "button";
        bt.textContent = c;
        bt.setAttribute("aria-label", l.r + " " + c);
        if (b === E.b && c === E.c) { bt.className = "atual"; bt.setAttribute("aria-current", "true"); }
        bt.onclick = function () { fecharPaineis(true); abrir(b, c); $("btnCapitulo").focus(); };
        g.appendChild(bt);
      })(c);
    }
    abrirPainel("painelCaps");
  }

  /* ---------- Buttons ---------- */
  $("btnProx").onclick = proximo;
  $("btnAnt").onclick = anterior;
  $("btnMaior").onclick = function () { mudarFonte(2); };
  $("btnMenor").onclick = function () { mudarFonte(-2); };
  $("btnCopiar").onclick = copiar;
  $("btnEnviar").onclick = enviar;
  $("btnCor").onclick = trocarCor;
  $("btnModo").onclick = trocarModo;
  $("btnSobre").onclick = function () { abrirPainel("painelSobre"); };
  $("btnInicio").onclick = painelInicio;
  $("btnInicioTitulo").onclick = painelInicio;
  $("btnTestamento").onclick = function () { painelLivros(E.b >= N_AT ? false : true); };
  $("btnLivro").onclick = function () { painelLivros(E.b < N_AT); };
  $("btnCapitulo").onclick = function () { painelCaps(E.b); };
  $("abaAT").onclick = function () { painelLivros(true); };
  $("abaNT").onclick = function () { painelLivros(false); };
  var fechar = document.querySelectorAll("[data-fechar]");
  for (var i = 0; i < fechar.length; i++) fechar[i].onclick = function () { fecharPaineis(); };
  var fundos = document.querySelectorAll(".fundo");
  for (var k = 0; k < fundos.length; k++) {
    fundos[k].addEventListener("click", function (e) { if (e.target === this) fecharPaineis(); });
  }

  /* Click on a verse: marks or unmarks it (to copy or share only that verse) */
  $("texto").addEventListener("click", function (e) {
    if (window.getSelection && String(window.getSelection()).length) return;
    var p = e.target.closest ? e.target.closest("p[data-n]") : null;
    if (!p) return;
    var n = p.getAttribute("data-n");
    if (marcados[n]) { delete marcados[n]; p.classList.remove("marcado"); }
    else { marcados[n] = true; p.classList.add("marcado"); }
  });

  /* Keyboard: arrows change the chapter; Ctrl + / Ctrl − change the text size; Esc closes the panel */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { fecharPaineis(); return; }
    if (e.ctrlKey && (e.key === "+" || e.key === "=")) { e.preventDefault(); mudarFonte(2); return; }
    if (e.ctrlKey && (e.key === "-" || e.key === "_")) { e.preventDefault(); mudarFonte(-2); return; }
    if (abertoAgora() || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowRight") { e.preventDefault(); proximo(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); anterior(); }
  });
  window.addEventListener("wheel", function (e) {
    if (!e.ctrlKey) return;
    e.preventDefault();
    mudarFonte(e.deltaY < 0 ? 2 : -2);
  }, { passive: false });

  /* Swipe to the side changes the chapter (touch screens) */
  var toque = null;
  $("leitura").addEventListener("touchstart", function (e) {
    toque = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  $("leitura").addEventListener("touchend", function (e) {
    if (!toque) return;
    var t = e.changedTouches[0], dx = t.clientX - toque.x, dy = t.clientY - toque.y;
    toque = null;
    if (Math.abs(dx) > 90 && Math.abs(dy) < 60) { if (dx < 0) proximo(); else anterior(); }
  }, { passive: true });

  /* Android Back button: closes the open panel; otherwise the app closes. */
  window.BibliaVoltar = function () { return fecharPaineis() ? "fechou" : "sair"; };

  /* ---------- Start ---------- */
  rotulos();
  mostrar();
  var mm = param("marcar");
  if (mm) {
    mm.split(",").forEach(function (n) {
      var p = $("v" + n);
      if (p) { marcados[n] = true; p.classList.add("marcado"); }
    });
    var prim = $("texto").querySelector("p.marcado");
    if (prim && prim.scrollIntoView) prim.scrollIntoView({ block: "center" });
  }
  if (param("sobre") === "1") abrirPainel("painelSobre");
  else if (param("livros") === "1") painelLivros(E.b < N_AT);
  else if (param("caps") === "1") painelCaps(E.b);
  else if (param("inicio") === "1") painelInicio();
  if (param("copiar") === "1") {
    /* Only for the script test: the Copy text goes to a hidden block (read with --dump-dom). */
    var pre = document.createElement("pre");
    pre.id = "teste-copiar"; pre.hidden = true;
    pre.textContent = encodeURIComponent(montarTexto().texto); /* ASCII only: Edge output is not UTF-8 */
    document.body.appendChild(pre);
  }
})();
