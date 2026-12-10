/* Dil seçimi ve görsel büyütme */
(function () {
  var kok = document.documentElement;
  var basliklar = { tr: 'Hatice Gazel, yazılım mühendisi', en: 'Hatice Gazel, software engineer' };

  function dilAyarla(dil) {
    kok.lang = dil;
    document.title = basliklar[dil];
    document.querySelectorAll('[data-dil]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.dil === dil));
    });
    document.querySelectorAll('img[data-alt-en]').forEach(function (g) {
      if (!g.dataset.altTr) g.dataset.altTr = g.alt;
      g.alt = dil === 'en' ? g.dataset.altEn : g.dataset.altTr;
    });
  }

  document.querySelectorAll('[data-dil]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('dil', b.dataset.dil); } catch (e) {}
      dilAyarla(b.dataset.dil);
    });
  });
  dilAyarla(kok.lang === 'en' ? 'en' : 'tr');

  var kutu = document.getElementById('buyut');
  var buyuk = kutu.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(function (b) {
    b.addEventListener('click', function () {
      var g = b.querySelector('img');
      buyuk.src = g.currentSrc || g.src;
      buyuk.alt = g.alt;
      kutu.showModal();
    });
  });
  kutu.addEventListener('click', function (e) {
    if (e.target !== buyuk) kutu.close();
  });
})();

/* Neden kırmızı? */
(function () {
  var oyun = document.getElementById('oyun');
  var tahminler = oyun.querySelectorAll('.tahmin');
  var cevap = oyun.querySelector('[data-cevap]');
  var bastan = oyun.querySelector('[data-bastan]');

  function mesaj(ad) {
    oyun.querySelectorAll('[data-mesaj]').forEach(function (p) { p.hidden = p.dataset.mesaj !== ad; });
  }
  oyun.addEventListener('click', function () { oyun.classList.add('oynandi'); });
  function patlat(b) { b.disabled = true; b.classList.add('patla'); }
  function sac() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var birim = oyun.clientWidth / 100;
    for (var i = 0; i < 18; i++) {
      var d = document.createElement('span'), aci = i / 18 * Math.PI * 2, boy = 10 + i % 4 * 6, yol = (32 + i % 3 * 7) * birim;
      d.className = 'damla';
      d.style.cssText = 'width:' + boy + 'px;height:' + boy + 'px;--x:' + Math.cos(aci) * yol + 'px;--y:' + Math.sin(aci) * yol + 'px';
      d.addEventListener('animationend', function () { this.remove(); });
      oyun.prepend(d);
    }
  }
  function bitir(ad) {
    tahminler.forEach(patlat);
    mesaj(ad);
    cevap.hidden = true;
    bastan.hidden = false;
    bastan.focus({ preventScroll: true });
    sac();
  }

  tahminler.forEach(function (b) {
    b.addEventListener('click', function () {
      if ('dogru' in b.dataset) return bitir('dogru');
      patlat(b);
      mesaj('yanlis');
      cevap.focus({ preventScroll: true });
    });
  });
  cevap.addEventListener('click', function () { bitir('cevap'); });
  bastan.addEventListener('click', function () {
    tahminler.forEach(function (b) { b.disabled = false; b.classList.remove('patla'); });
    mesaj('soru');
    bastan.hidden = true;
    cevap.hidden = false;
    cevap.focus({ preventScroll: true });
  });
  oyun.hidden = false;
})();

/* Açılış animasyonları: her parça ilk kez göründüğünde bir kez oynar */
(function () {
  window.acilis = true;
  if (!document.documentElement.classList.contains('hareketli')) return;
  var parcalar = document.querySelectorAll('.big, h2, .feature, .pair > article, .phones, .rows article, .more li, .strip, .work li, .awards li, .know dl div, .oyun');
  var gozcu = new IntersectionObserver(function (kayitlar) {
    kayitlar.forEach(function (k) {
      if (!k.isIntersecting && k.boundingClientRect.top > 0) return;
      k.target.classList.add('gor');
      gozcu.unobserve(k.target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  parcalar.forEach(function (p) { gozcu.observe(p); });
  addEventListener('beforeprint', function () {
    parcalar.forEach(function (p) { p.classList.add('gor'); });
  });
})();
