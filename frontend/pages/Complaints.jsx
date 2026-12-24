import { useCallback, useEffect, useState } from "react";
import ComplaintList from "../components/ComplaintList";
import { deleteComplaint, getComplaints } from "../../services/complaint.service";

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollSearch, setRollSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setComplaints(await getComplaints());
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadInitialComplaints = async () => {
      try {
        const data = await getComplaints();
        if (!cancelled) {
          setComplaints(data);
          setError("");
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError.message);
        }
      }
    };

    loadInitialComplaints();
    return () => {
      cancelled = true;
    };
  }, []);

  const removeComplaint = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await deleteComplaint(id);
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const filtered = complaints.filter((complaint) =>
    complaint.rollNumber?.toLowerCase().includes(rollSearch.trim().toLowerCase()) &&
    (category === "All" || complaint.category === category) &&
    (status === "All" || complaint.status === status)
  );

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Complaint records</p><h2>All Complaints</h2></div>
        <button className="secondary-button" onClick={load}>Refresh</button>
      </div>
      {error && <p className="error-message">{error}</p>}
      <div className="filter-grid">
        <label>Search Roll Number
          <input value={rollSearch} onChange={(event) => setRollSearch(event.target.value)} placeholder="Enter roll number" />
        </label>
        <label>Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All</option>{["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
          </select>
        </label>
      </div>
      <ComplaintList complaints={filtered} onDelete={removeComplaint} />
    </div>
  );
}

export default Complaints;