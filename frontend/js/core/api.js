const API_BASE = '/api';
export async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, { headers: { Accept: 'application/json', ...(options.headers || {}) }, ...options });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) { const error = new Error(data.error || `HTTP_${response.status}`); error.status = response.status; throw error; }
  return data;
}
export function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]); }
export function formatPrice(value, currency = 'THB') { if (value === null || value === undefined || value === '') return 'ดูราคาที่ร้านค้า'; return new Intl.NumberFormat('th-TH', { style: 'currency', currency }).format(Number(value)); }
