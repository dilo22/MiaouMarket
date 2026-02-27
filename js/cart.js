(function () {
  const API = window.MIAOU_API || 'http://localhost:3000';
  const STORAGE_KEY = 'miaou_guest_cart';

  function apiFetch(path, options) {
    return fetch(API + path, {
      ...options,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...(options && options.headers) },
    });
  }

  function getGuestCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function setGuestCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  window.cart = {
    getCart() {
      return auth.getCurrentUser().then((user) => {
        if (user) {
          return apiFetch('/api/cart').then((r) => (r.ok ? r.json() : []));
        }
        return Promise.resolve(getGuestCart());
      });
    },

    addItem(productId, quantity, product) {
      return auth.getCurrentUser().then((user) => {
        const qty = Math.max(1, parseInt(quantity, 10) || 1);
        if (user) {
          return apiFetch('/api/cart', {
            method: 'POST',
            body: JSON.stringify({ product_id: productId, quantity: qty }),
          }).then((r) => r.json());
        }
        const guest = getGuestCart();
        const i = guest.findIndex((x) => x.product_id === productId);
        if (i >= 0) guest[i].quantity += qty;
        else guest.push({ product_id: productId, quantity: qty, name: (product && product.name) || '', price: (product && product.price) || 0, cover: (product && product.cover) || '' });
        setGuestCart(guest);
        return Promise.resolve(guest);
      });
    },

    setQuantity(productId, quantity) {
      return auth.getCurrentUser().then((user) => {
        if (user) {
          return apiFetch('/api/cart/' + encodeURIComponent(productId), {
            method: 'PUT',
            body: JSON.stringify({ quantity }),
          }).then((r) => r.json());
        }
        const guest = getGuestCart();
        const i = guest.findIndex((x) => x.product_id === productId);
        if (i < 0) return Promise.resolve(guest);
        if (quantity <= 0) guest.splice(i, 1);
        else guest[i].quantity = quantity;
        setGuestCart(guest);
        return Promise.resolve(guest);
      });
    },

    removeItem(productId) {
      return auth.getCurrentUser().then((user) => {
        if (user) {
          return apiFetch('/api/cart/' + encodeURIComponent(productId), { method: 'DELETE' }).then(() => cart.getCart());
        }
        const guest = getGuestCart().filter((x) => x.product_id !== productId);
        setGuestCart(guest);
        return Promise.resolve(guest);
      });
    },

    mergeGuestCart() {
      const guest = getGuestCart();
      if (guest.length === 0) return apiFetch('/api/cart').then((r) => (r.ok ? r.json() : []));
      return apiFetch('/api/cart/merge', {
        method: 'POST',
        body: JSON.stringify({ items: guest }),
      }).then((r) => r.json()).then(() => {
        setGuestCart([]);
        return cart.getCart();
      });
    },

    getCount() {
      return cart.getCart().then((items) => items.reduce((s, i) => s + (i.quantity || 0), 0));
    },
  };
})();
