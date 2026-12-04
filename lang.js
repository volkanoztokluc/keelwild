// One page, two languages: shows the English or Turkish block and remembers the choice.
// Order: ?lang=en|tr (the game passes its language) → the reader's last choice → the browser language.
// Without JavaScript both blocks stay visible.
(function () {
  var root = document.documentElement;
  var KEY = 'keelwild.site.lang';
  function valid(l) { return l === 'en' || l === 'tr' ? l : null; }
  function saved() { try { return valid(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function browser() {
    var l = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    return l.indexOf('tr') === 0 ? 'tr' : 'en';
  }
  function apply(l) {
    root.setAttribute('data-lang', l);
    root.lang = l;
    var t = root.getAttribute('data-title-' + l);
    if (t) document.title = t;
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === l));
  }
  var query = new URLSearchParams(location.search);
  apply(valid(query.get('lang')) || saved() || browser());

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang'));
    // a link to a section (#iletisim, #contact) shows that section's language
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    var block = target && target.closest('.l10n');
    if (block) { apply(block.lang); target.scrollIntoView(); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-set-lang]');
      if (!b) return;
      var l = b.getAttribute('data-set-lang');
      apply(l);
      try { localStorage.setItem(KEY, l); } catch (err) { /* private mode */ }
      if (query.has('lang')) { query.delete('lang'); var q = query.toString(); history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); }
    });
  });
})();
