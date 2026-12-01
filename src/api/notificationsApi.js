// In-app notifications posted by the super admin.
const BASE = import.meta.env.VITE_BACKEND_BASE;

async function handle(res) {
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) throw new Error(data?.error || data?.detail || "Something went wrong");
  return data;
}

function init(token, method = "GET") {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  return { method, headers, credentials: "include" };
}

export const getNotifications = (token) =>
  fetch(`${BASE}/api/notifications/`, init(token)).then(handle);

export const markNotificationRead = (token, id) =>
  fetch(`${BASE}/api/notifications/${id}/read/`, init(token, "POST")).then(handle);

export const markAllNotificationsRead = (token) =>
  fetch(`${BASE}/api/notifications/read-all/`, init(token, "POST")).then(handle);
