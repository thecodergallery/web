// Theme toggle (same storage key as the main site) and mobile menu.
document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
  b.addEventListener('click', function () {
    var dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('cg-theme', dark ? 'dark' : 'light'); } catch (e) {}
  });
});
var menuBtn = document.querySelector('[data-menu-toggle]');
var menu = document.getElementById('cg-menu');
if (menuBtn && menu) {
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('hidden') === false;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}
