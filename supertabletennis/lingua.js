// Sceglie la lingua della pagina (italiano o inglese). Non salva niente: la lingua sta solo nell'indirizzo (#it oppure #en).
(function () {
  var root = document.documentElement;
  function set(l, write) {
    root.setAttribute('data-lang', l); root.lang = l;
    if (write && history.replaceState) history.replaceState(null, '', '#' + l);
    var links = document.querySelectorAll('a[data-lingua]');
    for (var i = 0; i < links.length; i++) links[i].href = links[i].getAttribute('href').split('#')[0] + '#' + l;
    document.title = root.getAttribute('data-title-' + l) || document.title;
  }
  var h = location.hash.replace('#', '');
  var l = (h === 'it' || h === 'en') ? h : ((navigator.language || 'en').toLowerCase().indexOf('it') === 0 ? 'it' : 'en');
  set(l, false);
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-set]') : null;
    if (b) set(b.getAttribute('data-set'), true);
  });
})();
