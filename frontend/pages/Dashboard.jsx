import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState({ total: 0, pending: 0, progress: 0, resolved: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard().then(setData).catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Overview</p><h2>Dashboard</h2></div>
      </div>
      {error && <p className="error-message">{error}</p>}
      <div className="stat-grid">
        <article className="stat-card total"><span>Total Complaints</span><strong>{data.total}</strong></article>
        <article className="stat-card pending"><span>Pending</span><strong>{data.pending}</strong></article>
        <article className="stat-card progress"><span>In Progress</span><strong>{data.progress}</strong></article>
        <article className="stat-card resolved"><span>Resolved</span><strong>{data.resolved}</strong></article>
      </div>
      <section className="welcome-card">
        <h3>Welcome to the Campus Complaint Portal</h3>
        <p>Submit facility issues and track their status as they are reviewed.</p>
      </section>
    </div>
  );
}

export default Dashboard;
