// src/utils/api.js

// ✅ Si usas EMULADOR Android:
// const API_BASE = "http://10.0.2.2:3001";

// ✅ Si usas CELULAR físico: usa la IP de tu PC en la misma red WiFi
// Ejemplo:
const API_BASE = "http://192.168.1.100:3001";

async function http(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}

export const api = {
  health: () => http("/health"),
  createTimer: (body) => http("/timers", { method: "POST", body: JSON.stringify(body || {}) }),
  start: (id) => http(`/timers/${id}/start`, { method: "POST" }),
  pause: (id) => http(`/timers/${id}/pause`, { method: "POST" }),
  reset: (id) => http(`/timers/${id}/reset`, { method: "POST" }),
  patch: (id, body) => http(`/timers/${id}`, { method: "PATCH", body: JSON.stringify(body || {}) }),
};
