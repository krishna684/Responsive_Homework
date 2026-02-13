// menu.js — Off-canvas drawer toggle for phone navigation
(function () {
  var hamburger = document.querySelector('.hamburger');
  var drawerClose = document.querySelector('.drawer-close');
  var overlay = document.getElementById('drawerOverlay');

  function openDrawer() {
    document.body.classList.add('nav-open');
  }

  function closeDrawer() {
    document.body.classList.remove('nav-open');
  }

  if (hamburger) {
    hamburger.addEventListener('click', openDrawer);
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }

  if (overlay) {
    overlay.addEventListener('click', closeDrawer);
  }

  // Close drawer on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      closeDrawer();
    }
  });
})();
