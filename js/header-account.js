(function () {
  function getBase() {
    const path = window.location.pathname || '';
    if (path.indexOf('/compte/') !== -1 || path.indexOf('\\compte\\') !== -1) return '../';
    return '';
  }

  function init() {
    const base = getBase();
    const accountLink = document.querySelector('.header-account');
    const cartLink = document.querySelector('.header-cart');

    if (accountLink) {
      auth.getCurrentUser().then((user) => {
        if (user) {
          accountLink.href = base + 'compte/index.html';
          accountLink.textContent = 'Mon compte';
        } else {
          accountLink.href = base + 'login.html';
          accountLink.textContent = 'Connexion';
        }
      }).catch(() => {
        accountLink.href = base + 'login.html';
        accountLink.textContent = 'Connexion';
      });
    }

    if (cartLink) {
      cart.getCount().then((n) => {
        cartLink.href = base + 'panier.html';
        cartLink.textContent = n > 0 ? 'Panier (' + n + ')' : 'Panier';
      }).catch(() => {
        cartLink.href = base + 'panier.html';
        cartLink.textContent = 'Panier';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
