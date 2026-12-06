/* QG.Digital - site novo: ondas, abas, vitrine e menu */
// ===================== LINK DA ISO =====================
// Quando tiver o link da ISO, cole entre as aspas abaixo e publique.
// Os dois botões "Download ISO" do site acendem sozinhos (some o "em breve").
var LINK_ISO = 'https://drive.google.com/file/d/1zxQQpSzyavtwJIpjcyS7G2vzlFGC7I3N/view?usp=sharing';   // ISO Light de 06/12 (Light Studio 2.0.2: usuário Light pede a senha no 1º login, downloads corrigidos)
// =======================================================

(function () {
  'use strict';
  if (LINK_ISO) {
    document.querySelectorAll('.btn-iso').forEach(function (b) {
      b.href = LINK_ISO;
      b.target = '_blank'; b.rel = 'noopener';
      b.removeAttribute('aria-disabled');
      b.removeAttribute('title');
      b.classList.remove('desligado');
      b.classList.add(b.classList.contains('grande') ? 'vazado' : 'linha');
      var s = b.querySelector('small'); if (s) s.remove();
    });
  }
  var CORES = { mar: '#0d1b3e', nevoa: '#f2f5fa', laranja: '#fa8700', fundo: '#080f22' };

  // uma onda com dois períodos lado a lado: anda 50% e volta ao começo sem emenda
  function caminho(amp, fase, fecha) {
    var d = 'M0,' + (50 + Math.sin(fase) * amp);
    for (var x = 0; x <= 2880; x += 40) {
      d += ' L' + x + ',' + (50 + Math.sin(fase + x / 1440 * Math.PI * 4) * amp).toFixed(1);
    }
    return fecha ? d + ' L2880,100 L0,100 Z' : d;
  }
  function svg(d, cor, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d="' + d + '"' + (cor ? ' fill="' + cor + '"' : '') + '/></svg>';
  }
  document.querySelectorAll('.ondas').forEach(function (o) {
    var cor = CORES[o.dataset.para] || CORES.nevoa;
    var h = svg(caminho(26, 0, true), cor) + svg(caminho(20, 2.1, true), cor) + svg(caminho(16, 4.2, true), cor);
    if (o.hasAttribute('data-crista')) h += svg(caminho(16, 4.2, false), null, 'crista');
    o.innerHTML = h;
  });

  // cabeçalho
  var cab = document.getElementById('cabecalho');
  var fixo = cab.classList.contains('rolou');   // páginas internas: cabeçalho sempre escuro
  function rolar() { if (!fixo) cab.classList.toggle('rolou', window.scrollY > 30); marcarAba(); }

  // aba ativa conforme a seção na tela
  var abas = Array.prototype.slice.call(document.querySelectorAll('#abas a'));
  var secoes = abas.map(function (a) { var h = a.getAttribute('href'); return h.charAt(0) === '#' ? document.querySelector(h) : null; });
  function marcarAba() {
    var y = window.scrollY + 160, atual = -1;
    secoes.forEach(function (s, i) { if (s && s.offsetTop <= y) atual = i; });
    abas.forEach(function (a, i) { a.classList.toggle('ativa', i === atual); });
  }
  window.addEventListener('scroll', rolar, { passive: true });
  rolar();

  // menu do celular
  var menu = document.getElementById('menu'), nav = document.getElementById('abas');
  menu.addEventListener('click', function () {
    var aberto = nav.classList.toggle('aberta');
    menu.setAttribute('aria-expanded', aberto);
    menu.innerHTML = aberto ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
  });
  abas.forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('aberta'); menu.innerHTML = '<i class="fas fa-bars"></i>'; }); });

  // vitrine de produtos (abas acessíveis: clique e setas do teclado)
  var botoes = Array.prototype.slice.call(document.querySelectorAll('.vitrine-lista [role=tab]'));
  function abrir(b, foco) {
    botoes.forEach(function (x) {
      var sel = x === b;
      x.setAttribute('aria-selected', sel);
      x.tabIndex = sel ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !sel;
    });
    if (foco) b.focus();
    if (history.replaceState) history.replaceState(null, '', '#' + b.id.replace('t-', ''));
  }
  botoes.forEach(function (b, i) {
    b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener('click', function () { abrir(b); });
    b.addEventListener('keydown', function (e) {
      var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (n) { e.preventDefault(); abrir(botoes[(i + n + botoes.length) % botoes.length], true); }
    });
  });
  var inicial = document.getElementById('t-' + location.hash.slice(1));
  if (inicial) { abrir(inicial); document.getElementById('produtos').scrollIntoView(); }
})();
