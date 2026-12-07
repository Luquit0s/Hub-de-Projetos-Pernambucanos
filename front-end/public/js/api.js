(function () {
  const API_URL = 'http://localhost:8000';

  function formatErrors(value) {
    if (Array.isArray(value)) return value.map(formatErrors).join(' ');
    if (value && typeof value === 'object') {
      return Object.entries(value)
        .map(([field, message]) => `${field}: ${formatErrors(message)}`)
        .join(' ');
    }
    return String(value);
  }

  async function apiRequest(path, options = {}) {
    const { auth = true, ...fetchOptions } = options;
    const headers = new Headers(fetchOptions.headers || {});
    if (fetchOptions.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const token = auth ? localStorage.getItem('access') : null;
    if (token) headers.set('Authorization', `Bearer ${token}`);

    const response = await fetch(`${API_URL}${path}`, {
      ...fetchOptions,
      headers,
    });
    const text = response.status === 204 ? '' : await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { detail: text };
      }
    }

    if (!response.ok) {
      const message = data?.detail || formatErrors(data || `Erro ${response.status}`);
      const error = new Error(message);
      error.status = response.status;
      error.data = data;
      throw error;
    }
    return data;
  }

  window.apiRequest = apiRequest;
})();
