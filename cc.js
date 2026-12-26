// اعرض شاشة واحدة بس واخفي الباقي
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(function (screen) {
    screen.classList.remove('active');
  });
  var target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
  }
}

// اقرأ الـ hash من الـ URL وشغّل الشاشة المناسبة
function handleHash() {
  var hash = window.location.hash.substring(1); // نشيل علامة #
  if (hash && document.getElementById(hash)) {
    showScreen(hash);
  } else {
    showScreen('intro'); // لو مفيش hash → intro
  }
}

// شغّل أول ما الصفحة تفتح
window.addEventListener('DOMContentLoaded', handleHash);

// شغّل لما الـ hash يتغير (ضغط لينك / زر الرجوع)
window.addEventListener('hashchange', handleHash);