/* ============================================================
   Analíticas de tu portafolio (Google Analytics 4)
   1. Crea una propiedad en https://analytics.google.com con tu Gmail
   2. Copia el "ID de medición" (empieza con G-) y pégalo abajo
   Mientras diga G-XXXXXXXXXX no se mide nada.
   Los datos solo los ves tú, iniciando sesión en Google Analytics.
   ============================================================ */
(function () {
  var GA_ID = 'G-XXXXXXXXXX';

  var ready = GA_ID.indexOf('XXXX') === -1 &&
              navigator.doNotTrack !== '1'; // respeta a quien pide no ser rastreado

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  // Función para registrar acciones desde cualquier página: track('nombre', {datos})
  window.track = function (name, params) {
    if (ready) window.gtag('event', name, params || {});
  };

  if (!ready) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.gtag('js', new Date());
  window.gtag('config', GA_ID); // registra cada visita (page_view) automáticamente

  // ---- Acciones que se registran solas ----
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;

    if (a.getAttribute('href') && a.getAttribute('href').indexOf('mailto:') === 0) {
      track('email_click');
    } else if (a.classList.contains('project')) {
      var h = a.querySelector('h3');
      track('project_click', { project: h ? h.textContent.trim() : '' });
    } else if (a.closest('.socials')) {
      track('social_click', { network: a.textContent.trim() });
    } else if (/CV/i.test(a.textContent)) {
      track('cv_click');
    }
  });
})();
