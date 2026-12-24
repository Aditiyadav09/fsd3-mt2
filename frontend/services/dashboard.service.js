const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const API = `${API_BASE}/api/dashboard`;

export const getDashboard = async () => {
  const res = await fetch(API);
  return res.json();
};
