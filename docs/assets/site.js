'use strict';

/* Menu button of the narrow layout. */
(function () {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
})();

/* Google Play links: a visitor who arrived with campaign tags keeps them on the way to the store;
   every click is counted as play_store_click with the page and the placement of the link. */
(function () {
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var incoming = new URLSearchParams(window.location.search);
    var carried = keys.filter(function (k) { return incoming.has(k); });
    document.querySelectorAll('a[href*="play.google.com/store/apps"]').forEach(function (link) {
        if (carried.length) {
            var url = new URL(link.href);
            carried.forEach(function (k) { url.searchParams.set(k, incoming.get(k)); });
            url.searchParams.set('referrer', keys.filter(function (k) { return url.searchParams.has(k); })
                .map(function (k) { return k + '=' + url.searchParams.get(k); }).join('&'));
            link.href = url.toString();
        }
        link.addEventListener('click', function () {
            if (typeof window.gtag !== 'function') return;
            window.gtag('event', 'play_store_click', {
                link_placement: link.getAttribute('data-play') || 'inline',
                page_path: window.location.pathname
            });
        });
    });
})();
