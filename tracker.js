/**
 * =====================================================
 *  tracker.js — تتبع شامل للعبة cc
 *  Clarity Project ID: zyfwqn617u (Official New Snippet)
 * =====================================================
 */

/* ============ 1) تهيئة طابور Clarity + الكود الرسمي ============ */
(function () {
    window.clarity = window.clarity || function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
    };
})();

!function(c,l,a,r,i,t,y){
    a[c].v||a[c].t||a[c]("metadata",(function(){a[c]("set", "C_IS", "0");}),!1,!0);
    if(a[c].v||a[c].t)return a[c]("event",c,"dup."+i.projectId);
    a[c].t=!0,(t=l.createElement(r)).async=!0,t.src="https://scripts.clarity.ms/0.8.82-beta/clarity.js",
    (y=l.getElementsByTagName(r)[0]).parentNode.insertBefore(t,y),
    a[c]("start",i),a[c].q.unshift(a[c].q.pop()),a[c]("set","C_IS","0")
}("clarity",document,window,"script",{"projectId":"zyfwqn617u","upload":"https://k.clarity.ms/collect","expire":365,"cookies":["_uetmsclkid","_uetvid","_clck"],"track":true,"content":true,"dob":2550});

/* ============ 2) التتبع المخصص للعبة ============ */
(function () {
    'use strict';

    const CONFIG = {
        ga4Id : '',        // ضع G-XXXXXXXXXX هنا لاحقاً إن أردت GA4
        debug : false
    };

    const log = (...a) => CONFIG.debug && console.log('[Tracker]', ...a);

    const pageName = () => {
        const p = location.pathname;
        return p.substring(p.lastIndexOf('/') + 1) || 'index.html';
    };
    const pageTitle = () => document.title || pageName();

    function loadGA4() {
        if (!CONFIG.ga4Id || CONFIG.ga4Id.includes('XXXX')) return;
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.ga4Id;
        document.head.appendChild(s);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { dataLayer.push(arguments); };
        gtag('js', new Date());
        gtag('config', CONFIG.ga4Id, { send_page_view: true, page_title: pageTitle() });
    }

    function track(name, params) {
        params = params || {};
        log('📊', name, params);
        if (typeof gtag === 'function') gtag('event', name, params);
        if (typeof window.clarity === 'function') {
            try { window.clarity('event', name); } catch (e) {}
        }
    }

    function setTag(key, value) {
        if (typeof window.clarity === 'function') {
            try { window.clarity('set', key, String(value)); } catch (e) {}
        }
    }

    /* اختيار اللاعب */
    function trackChoice() {
        const p = pageName().toLowerCase();
        let choice = null, label = '';
        if      (p === 'rd.html')      { choice = 'reply';   label = 'رد'; }
        else if (p === 'no.html')      { choice = 'ignore';  label = 'تجاهل'; }
        else if (p === 'whoiscc.html') { choice = 'story';   label = 'من هو الزعبوزليق'; }
        else if (p === 'index.html' || p === '') { choice = 'intro'; label = 'الصفحة الرئيسية'; }

        if (choice && choice !== 'intro') {
            setTag('game_choice', label);
            track('game_choice', { choice: choice, label: label, page: p, page_title: pageTitle() });
        }
    }

    /* النقرات */
    function setupClicks() {
        document.addEventListener('click', function (e) {
            const t = e.target.closest('a, button, [role="button"], img, td');
            if (!t) return;
            const txt = (t.textContent || t.getAttribute('alt') || '').trim().slice(0, 40);
            track('click', {
                tag  : t.tagName.toLowerCase(),
                text : txt,
                href : (t.getAttribute && t.getAttribute('href')) || '',
                page : pageName()
            });
            if (txt) setTag('last_click', txt);
        }, true);
    }

    /* الوقت الفعلي على الصفحة */
    function setupTime() {
        let start = Date.now(), total = 0;
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) total += Date.now() - start;
            else start = Date.now();
        });
        window.addEventListener('pagehide', function () {
            if (!document.hidden) total += Date.now() - start;
            const secs = Math.round(total / 1000);
            setTag('time_on_page', pageName() + ': ' + secs + 's');
            track('page_engagement', { page: pageName(), time_on_page: secs });
            try {
                localStorage.setItem('last_time_' + pageName(), JSON.stringify({ page: pageName(), secs: secs, ts: Date.now() }));
            } catch (e) {}
        });
    }

    /* عمق التمرير */
    function setupScroll() {
        const marks = [25, 50, 75, 100], fired = {};
        window.addEventListener('scroll', function () {
            const denom = document.documentElement.scrollHeight - window.innerHeight;
            const pct = denom > 0 ? Math.round((window.scrollY / denom) * 100) : 100;
            marks.forEach(function (m) {
                if (pct >= m && !fired[m]) {
                    fired[m] = true;
                    track('scroll_depth', { page: pageName(), depth: m });
                }
            });
        }, { passive: true });
    }

    /* النقرات الغاضبة */
    function setupRage() {
        let buf = [];
        document.addEventListener('click', function (e) {
            const now = Date.now();
            buf = buf.filter(function (c) { return now - c.t < 1000; });
            buf.push({ t: now, x: e.pageX, y: e.pageY });
            if (buf.length >= 4 &&
                buf.every(function (c) { return Math.abs(c.x - e.pageX) < 50 && Math.abs(c.y - e.pageY) < 50; })) {
                track('rage_click', { page: pageName() });
                buf = [];
            }
        }, true);
    }

    /* الجلسة والجهاز */
    function trackSession() {
        const key = 'tracker_visits';
        const visits = parseInt(localStorage.getItem(key) || '0', 10) + 1;
        try { localStorage.setItem(key, String(visits)); } catch (e) {}
        const type = visits === 1 ? 'new' : 'returning';
        setTag('visitor_type', type);
        setTag('language', navigator.language || 'unknown');
        track('session_start', {
            page         : pageName(),
            screen       : window.screen.width + 'x' + window.screen.height,
            viewport     : window.innerWidth + 'x' + window.innerHeight,
            language     : navigator.language,
            referrer     : document.referrer || 'direct',
            visit_number : visits,
            visitor_type : type
        });
    }

    /* الأخطاء */
    function setupErrors() {
        window.addEventListener('error', function (e) {
            track('js_error', {
                message : (e.message || '').slice(0, 100),
                source  : (e.filename || '').slice(0, 100),
                line    : e.lineno || 0,
                page    : pageName()
            });
        });
    }

    /* الصوت والفيديو */
    function setupMedia() {
        document.addEventListener('play', function (e) {
            if (/^(AUDIO|VIDEO)$/.test(e.target.tagName)) {
                setTag('audio_played', 'yes');
                track('media_play', {
                    type : e.target.tagName.toLowerCase(),
                    src  : (e.target.src || '').split('/').pop(),
                    page : pageName()
                });
            }
        }, true);
        document.addEventListener('pause', function (e) {
            if (/^(AUDIO|VIDEO)$/.test(e.target.tagName)) {
                track('media_pause', {
                    type         : e.target.tagName.toLowerCase(),
                    current_time : Math.round(e.target.currentTime),
                    page         : pageName()
                });
            }
        }, true);
    }

    window.gameTracker = { track: track, setTag: setTag, config: CONFIG, page: pageName };

    function init() {
        loadGA4();
        setTimeout(function () {
            trackChoice();
            trackSession();
            setupClicks();
            setupTime();
            setupScroll();
            setupRage();
            setupErrors();
            setupMedia();
        }, 150);
    }

    if (document.readyState === 'loading')
        document.addEventListener('DOMContentLoaded', init);
    else
        init();
})();