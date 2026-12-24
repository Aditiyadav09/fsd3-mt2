const API = "http://localhost:5000/api/complaints";

export const getComplaints = async () => {
  const res = await fetch(API);
  return res.json();
};

export const addComplaint = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getComplaint = async (id) => {
  const res = await fetch(`${API}/${id}`);
  return res.json();
};

export const updateComplaint = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteComplaint = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
  return res.json();
};
