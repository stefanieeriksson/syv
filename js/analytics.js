// js/analytics.js: pseudo page views for Google Analytics. Every view the player opens (map, swipe, a job, a day, a taster ...)
// is sent as a page view with its own path, e.g. /job/larare or /taster/l1, so reports show each activity as a page.
// The Google tag is loaded by the inline script in index.html's <head>, only on the live site; elsewhere gtag is
// missing and this does nothing. The address bar is not changed. No personal data is sent.
(function () {
  const SLUG = { pet: 'gull', wp: 'workplace' }; // internal view names that read better under another name
  const NAME = { map: 'Kartan', swipe: 'Svep', hobbies: 'Hobbys', scenarios: 'Scenarier', overview: 'Översikt',
    gull: 'Måsen', workplace: 'Arbetsplats', job: 'Jobb', day: 'Dag', taster: 'Smakprov' };
  let last = null;
  window.pageView = function (view, id) {
    if (typeof window.gtag !== 'function') return;
    const v = SLUG[view] || view, path = '/' + v + (id ? '/' + id : '');
    if (path === last) return; // the same view twice in a row counts once
    last = path;
    try {
      window.gtag('event', 'page_view', {
        page_location: location.origin + path,
        page_title: 'Vad passar mig? – ' + (NAME[v] || v) + (id ? ': ' + id : ''),
        language: (function () { try { return localStorage.getItem('nh.lang') === 'en' ? 'en' : 'sv'; } catch (e) { return 'sv'; } })()
      });
    } catch (e) {}
  };
})();
