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
        if (!window.Glitchless) return; // حماية: إذا لم يُحمّل السكريبت

        try {
            window.glitchless = window.Glitchless.init({
                service: 'cc-game',              // اسم اللعبة (kebab-case)
                version: '1.0.0',                // إصدار اللعبة
                env: /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname)
                    ? 'dev'
                    : 'prod',
                intake: 'https://api.glitchless.gg', // سيرفر Glitchless Cloud
                clientToken: 'gl_pub_d9Yucz5SqdhjCnfjrQXIXRWC', // توكنك
                privacy: 'anonymous',            // خصوصية اللاعب
                sessionType: 'user',             // جلسة مستخدم حقيقي
                overlay: true                    // إظهار لوحة HUD داخل اللعبة (اختياري)
            });
        } catch (e) {
            // Glitchless لا يكسر اللعبة أبداً
        }
    };
})();