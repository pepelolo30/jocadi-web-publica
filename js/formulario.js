document.querySelectorAll('form.formulario').forEach(function (f) {
  var estado = f.querySelector('.estado');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var boton = f.querySelector('button');
    boton.disabled = true;
    estado.className = 'estado';
    estado.textContent = f.dataset.enviando;
    fetch(f.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f)
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (String(d.success) !== 'true') throw new Error(d.message);
      f.reset();
      estado.className = 'estado ok';
      estado.textContent = f.dataset.ok;
      if (window.goatcounter && goatcounter.count) goatcounter.count({ path: 'formulario', title: location.pathname, event: true });
    }).catch(function () {
      estado.className = 'estado error';
      estado.textContent = f.dataset.error;
    }).finally(function () { boton.disabled = false; });
  });
});
