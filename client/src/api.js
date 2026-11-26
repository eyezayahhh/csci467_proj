// client/src/api.js
async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export function getQuotes() {
  return request('/api/quotes');
}

export function getQuote(id) {
  return request(`/api/quotes/${id}`);
}

export function createQuote(quote) {
  return request('/api/quotes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(quote),
  });
}