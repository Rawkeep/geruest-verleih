// Dünner Fetch-Wrapper. Wirft bei !ok mit der Server-Fehlermeldung.
async function request(path, { method = "GET", body, headers } = {}) {
  const res = await fetch(path, {
    method,
    headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* leere/nicht-JSON-Antwort */
  }
  if (!res.ok || data.ok === false) {
    const err = new Error(data.error || `Fehler ${res.status}`);
    err.status = res.status;
    err.payload = data;
    throw err;
  }
  return data;
}

export const api = {
  products: () => request("/api/products"),
  product: (slug) => request(`/api/products/${encodeURIComponent(slug)}`),
  availability: (payload) => request("/api/availability", { method: "POST", body: payload }),
  createBooking: (payload) => request("/api/bookings", { method: "POST", body: payload }),
  contact: (payload) => request("/api/contact", { method: "POST", body: payload }),
  recordVisit: () => request("/api/visit", { method: "POST" }),
  // Admin
  adminBookings: (token, status) =>
    request(`/api/admin/bookings${status ? `?status=${status}` : ""}`, { headers: { "x-admin-token": token } }),
  adminInquiries: (token) => request("/api/admin/inquiries", { headers: { "x-admin-token": token } }),
  adminStats: (token) => request("/api/admin/stats", { headers: { "x-admin-token": token } }),
  adminSetStatus: (token, ref, status) =>
    request(`/api/admin/bookings/${encodeURIComponent(ref)}`, {
      method: "PATCH",
      body: { status },
      headers: { "x-admin-token": token },
    }),
};
