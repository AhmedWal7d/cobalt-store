const TOKEN_KEY = 'cobalt.token';

export const getToken = () => localStorage.getItem(TOKEN_KEY) || '';
export const setToken = (token) => {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
};

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const error = new Error((data && data.error) || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

const qs = (params) => {
  const search = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') search.set(k, v);
  });
  const s = search.toString();
  return s ? `?${s}` : '';
};

export const api = {
  categories: () => request('/categories'),
  products: (params) => request(`/products${qs(params)}`),
  product: (slug) => request(`/products/${encodeURIComponent(slug)}`),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  register: (body) => request('/auth/register', { method: 'POST', body }),
  me: () => request('/auth/me', { auth: true }),
  createOrder: (body) => request('/orders', { method: 'POST', body, auth: true }),
  myOrders: () => request('/orders/mine', { auth: true }),
  adminStats: () => request('/admin/stats', { auth: true }),
  adminOrders: () => request('/admin/orders', { auth: true }),
  adminSetStatus: (id, status) => request(`/admin/orders/${id}`, { method: 'PATCH', body: { status }, auth: true }),
  adminProducts: () => request('/admin/products', { auth: true }),
  adminCreateProduct: (body) => request('/admin/products', { method: 'POST', body, auth: true }),
  adminUpdateProduct: (id, body) => request(`/admin/products/${id}`, { method: 'PUT', body, auth: true }),
  adminDeleteProduct: (id) => request(`/admin/products/${id}`, { method: 'DELETE', auth: true }),
  adminCategories: () => request('/admin/categories', { auth: true }),
  adminCreateCategory: (body) => request('/admin/categories', { method: 'POST', body, auth: true }),
  adminUpdateCategory: (slug, body) => request(`/admin/categories/${slug}`, { method: 'PUT', body, auth: true }),
  adminDeleteCategory: (slug) => request(`/admin/categories/${slug}`, { method: 'DELETE', auth: true }),
  adminUsers: () => request('/admin/users', { auth: true }),
  adminSetRole: (id, role) => request(`/admin/users/${id}`, { method: 'PATCH', body: { role }, auth: true }),
  adminDeleteUser: (id) => request(`/admin/users/${id}`, { method: 'DELETE', auth: true })
};
