(function () {
  var top = false;
  try { top = window.self === window.top; } catch (e) {}
  if (!navigator.sendBeacon) return;
  var meta = document.querySelector('meta[name="emergent-preview-state"]');
  var source = meta && meta.getAttribute('content') === 'paused' ? 'paused' : 'static';
  function track(event, extra) {
    try {
      var body = { e: event, s: source };
      if (extra && typeof extra.t === 'number') body.t = Math.round(extra.t);
      var path = '/' + encodeURIComponent(body.e) + '/' + encodeURIComponent(body.s) +
        (body.t === undefined ? '' : '/' + Math.max(0, body.t));
      navigator.sendBeacon('/__emergent_static/__e' + path, JSON.stringify(body));
    } catch (e) {}
  }
  // The resuming state runs top-level only, so only there does it get the tracker.
  if (top) window.__emergentTrack = track;
  document.addEventListener('click', function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest('[data-wake]') : null;
    if (link && link.getAttribute('aria-disabled') !== 'true') track('resume_click');
  }, true);
})();