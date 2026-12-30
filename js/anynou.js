(function () {
  var dlg = document.getElementById('any-nou');
  if (!dlg || !dlg.showModal) return;
  var d = new Date();
  var hoy = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  var forzar = /[?&]anynou/.test(location.search);
  if (!forzar && (hoy < 20270101 || hoy > 20270103)) return;
  try {
    if (!forzar && sessionStorage.getItem('jocadi-anynou')) return;
    sessionStorage.setItem('jocadi-anynou', '1');
  } catch (e) {}
  var cerrar = function () { if (dlg.open) dlg.close(); };
  dlg.querySelectorAll('[data-cerrar]').forEach(function (b) { b.addEventListener('click', cerrar); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) cerrar(); });
  dlg.showModal();
  if (window.goatcounter && goatcounter.count) goatcounter.count({ path: 'anynou', title: location.pathname, event: true });
})();
