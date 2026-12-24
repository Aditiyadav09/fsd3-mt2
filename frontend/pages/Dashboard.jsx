import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    getDashboard().then(setData);
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <h3>Total: {data.total}</h3>
      <h3>Pending: {data.pending}</h3>
      <h3>In Progress: {data.progress}</h3>
      <h3>Resolved: {data.resolved}</h3>
    </div>
  );
}

export default Dashboard;
