(function () {
  var d = new Date(), m = d.getMonth() + 1, dia = d.getDate();
  var forzar = /[?&]nadal/.test(location.search);
  if (!forzar && !(m === 12 || (m === 1 && dia <= 6))) return;

  var logo = document.querySelector('.logo');
  if (logo) {
    logo.classList.add('con-gorro');
    logo.insertAdjacentHTML('beforeend',
      '<svg class="gorro" viewBox="0 0 60 50" aria-hidden="true">' +
      '<path d="M6 38 C14 16 30 4 52 10 C44 14 40 24 40 38 Z" fill="#8e0d12" stroke="#fff" stroke-width="2.5"/>' +
      '' +
      '<rect x="2" y="34" width="44" height="11" rx="5.5" fill="#fff"/>' +
      '<circle cx="53" cy="11" r="6" fill="#fff"/></svg>');
  }

  if (logo) {
    var es = document.documentElement.lang === 'es';
    logo.insertAdjacentHTML('afterend',
      '<span class="letrero-nadal"><i aria-hidden="true">✦</i>' + (es ? 'Feliz Navidad' : 'Bon Nadal') + '<i aria-hidden="true">✦</i></span>');
    var letrero = logo.nextElementSibling;
    var vecinos = document.querySelectorAll('.cabecera nav .menu, .cabecera .idiomas');
    var choca = function () {
      var r = letrero.getBoundingClientRect();
      for (var k = 0; k < vecinos.length; k++) {
        var v = vecinos[k].getBoundingClientRect();
        if (r.right + 8 > v.left && r.left < v.right && r.bottom > v.top && r.top < v.bottom) return true;
      }
      return r.right > document.documentElement.clientWidth - 4;
    };
    var colocar = function () {
      var niveles = ['', 'compacto', 'compacto mini', 'oculto'];
      for (var k = 0; k < niveles.length; k++) {
        letrero.className = 'letrero-nadal ' + niveles[k];
        letrero.style.left = (logo.offsetLeft + logo.offsetWidth + (k > 1 ? 6 : 14)) + 'px';
        letrero.style.top = (logo.offsetTop + logo.offsetHeight / 2) + 'px';
        if (!choca()) break;
      }
    };
    colocar();
    window.addEventListener('resize', colocar);
  }

  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var capa = document.createElement('div');
  capa.className = 'nieve';
  capa.setAttribute('aria-hidden', 'true');
  var n = window.innerWidth < 600 ? 28 : 50;
  for (var i = 0; i < n; i++) {
    var c = document.createElement('i');
    var t = 3 + Math.random() * 5;
    c.style.left = Math.random() * 100 + '%';
    c.style.width = c.style.height = t + 'px';
    c.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
    c.style.animationDuration = (8 + Math.random() * 10).toFixed(1) + 's';
    c.style.animationDelay = (-Math.random() * 18).toFixed(1) + 's';
    c.style.setProperty('--dx', (Math.random() * 60 - 30).toFixed(0) + 'px');
    capa.appendChild(c);
  }
  document.body.appendChild(capa);
})();
