const API = "http://localhost:5000/api/dashboard";

export const getDashboard = async () => {
  const res = await fetch(API);
  return res.json();
};
