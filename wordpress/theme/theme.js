// Theme toggle (same storage key as the main site) and mobile menu.
document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
  b.addEventListener('click', function () {
    var dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('cg-theme', dark ? 'dark' : 'light'); } catch {}
  });
});
var menuBtn = document.querySelector('[data-menu-toggle]');
var menu = document.getElementById('cg-menu');
if (menuBtn && menu) {
  menuBtn.addEventListener('click', function () {
    menu.hidden = !menu.hidden;
    var open = !menu.hidden;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

// One highlight that slides between the menu links (as in SiteNav.tsx).
document.querySelectorAll('[data-slide]').forEach(function (box) {
  var move = function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    box.style.setProperty('--x', a.offsetLeft + 'px');
    box.style.setProperty('--w', a.offsetWidth + 'px');
    box.style.setProperty('--on', '1');
  };
  var rest = function () { box.style.setProperty('--on', '0'); };
  box.addEventListener('pointerover', move);
  box.addEventListener('focusin', move);
  box.addEventListener('pointerleave', rest);
  box.addEventListener('focusout', rest);
});

// GitHub stars pill (same cache key as the main site).
(function () {
  var el = document.querySelector('[data-gh-stars]');
  if (!el) return;
  var repo = el.getAttribute('data-gh-stars');
  var out = el.querySelector('[data-gh-count]');
  var fmt = function (n) { if (n < 1000) return String(n); var k = n / 1000; return (k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')) + 'K'; };
  var show = function (n) { if (n > 0) out.textContent = fmt(n); };
  try { var c = JSON.parse(localStorage.getItem('cg-gh-stars') || 'null'); if (c && c.repo === repo && Date.now() - c.t < 3600000) return show(c.n); } catch {}
  fetch('https://api.github.com/repos/' + repo).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || typeof d.stargazers_count !== 'number') return;
    try { localStorage.setItem('cg-gh-stars', JSON.stringify({ repo: repo, n: d.stargazers_count, t: Date.now() })); } catch {}
    show(d.stargazers_count);
  }).catch(function () {});
})();
