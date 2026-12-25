/**
 * =====================================================
 *  glitchless.js — تتبع الأداء وسلوك اللاعب (Glitchless)
 *  Game: cc-game
 * =====================================================
 */

(function () {
    'use strict';

    // 1) تحميل SDK من CDN الرسمي
    var script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/glitchless@0.9/dist/glitchless.js';
    script.async = true;
    document.head.appendChild(script);

    // 2) تهيئة Glitchless بعد التحميل
    script.onload = function () {
        if (!window.Glitchless) return;

        try {
            window.glitchless = window.Glitchless.init({
                service: 'cc-game',
                version: '1.0.0',
                env: /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname)
                    ? 'dev'
                    : 'prod',
                intake: 'https://api.glitchless.gg',
                clientToken: 'gl_pub_d9Yucz5SqdhjCnfjrQXIXRWC',
                privacy: 'anonymous',
                sessionType: 'user',
                overlay: false   // ← تم الإخفاء نهائياً
            });
        } catch (e) {
            // Glitchless لا يكسر اللعبة أبداً
        }
    };
})();
