(function () {
  const API = window.MIAOU_API || 'http://localhost:3000';

  function apiFetch(path, options) {
    const url = API + path;
    return fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(options && options.headers),
      },
    });
  }

  window.auth = {
    getCurrentUser() {
      return apiFetch('/api/users/me')
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);
    },

    login(email, password) {
      return apiFetch('/api/users/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }).then((r) => {
        const data = r.json().then((d) => d).catch(() => ({}));
        if (!r.ok) return data.then((d) => Promise.reject(d));
        return data;
      });
    },

    register(name, email, password) {
      return apiFetch('/api/users/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      }).then((r) => {
        const data = r.json().then((d) => d).catch(() => ({}));
        if (!r.ok) return data.then((d) => Promise.reject(d));
        return data;
      });
    },

    logout() {
      return apiFetch('/api/users/logout', { method: 'POST' })
        .then((r) => r.json())
        .catch(() => ({}));
    },

    updateProfile(data) {
      return apiFetch('/api/users/me', {
        method: 'PATCH',
        body: JSON.stringify(data),
      }).then((r) => {
        const out = r.json().then((d) => d).catch(() => ({}));
        if (!r.ok) return out.then((d) => Promise.reject(d));
        return out;
      });
    },
  };
})();
