const API_URL = "http://localhost:5000/api/complaints";

// Get all complaints
export const getComplaints = async () => {
  const response = await fetch(API_URL);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch complaints");
  }

  return Array.isArray(result) ? result : result.complaints || [];
};

// Get single complaint
export const getComplaint = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch complaint");
  }

  return result.complaint || result;
};

// Add complaint
export const addComplaint = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to submit complaint");
  }

  return result;
};

// Update complaint
export const updateComplaint = async (id, data) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update complaint");
  }

  return result;
};

// Delete complaint
export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete complaint");
  }

  return result;
};
