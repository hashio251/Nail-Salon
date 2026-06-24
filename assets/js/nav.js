document.addEventListener('DOMContentLoaded', function () {
  var menuIcon = document.getElementById('menuIcon');
  var navLinks = document.getElementById('navLinks');

  if (!menuIcon || !navLinks) return;

  // トグルクラス名 (CSSでは .nav-links.active を使っている)
  var openClass = 'active';

  menuIcon.addEventListener('click', function () {
    navLinks.classList.toggle(openClass);
    // aria 属性の更新
    var expanded = menuIcon.getAttribute('aria-expanded') === 'true';
    menuIcon.setAttribute('aria-expanded', String(!expanded));
  });

  // ナビリンクをクリックしたらメニューを閉じる（モバイル向け）
  navLinks.addEventListener('click', function (e) {
    var target = e.target;
    if (target.tagName === 'A') {
      navLinks.classList.remove(openClass);
      menuIcon.setAttribute('aria-expanded', 'false');
    }
  });

  // ESCキーで閉じる
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      navLinks.classList.remove(openClass);
      menuIcon.setAttribute('aria-expanded', 'false');
    }
  });
});