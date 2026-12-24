const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const API = `${API_BASE}/api/complaints`;

const request = async (url, options) => {
  const res = await fetch(url, options);
  let data;

  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
};

export const getComplaints = async () => {
  return request(API);
};

export const addComplaint = async (data) => {
  return request(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const getComplaint = async (id) => {
  return request(`${API}/${id}`);
};

export const updateComplaint = async (id, data) => {
  return request(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const deleteComplaint = async (id) => {
  return request(`${API}/${id}`, {
    method: "DELETE",
  });
};
