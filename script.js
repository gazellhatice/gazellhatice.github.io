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
