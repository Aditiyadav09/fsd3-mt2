import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getComplaint, updateComplaint } from "../../services/complaint.service";

function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getComplaint(id).then(setComplaint).catch((requestError) => setError(requestError.message));
  }, [id]);

  const changeStatus = async (status) => {
    try {
      setComplaint(await updateComplaint(id, { status }));
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  if (error) return <p className="error-message">{error}</p>;
  if (!complaint) return <p className="empty-state">Loading complaint...</p>;

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Record details</p><h2>Complaint Details</h2></div>
        <Link className="secondary-button" to="/complaints">Back to Complaints</Link>
      </div>
      <section className="detail-card">
        <dl className="detail-grid">
          <div><dt>Student Name</dt><dd>{complaint.studentName}</dd></div>
          <div><dt>Roll Number</dt><dd>{complaint.rollNumber}</dd></div>
          <div><dt>Email</dt><dd>{complaint.email}</dd></div>
          <div><dt>Category</dt><dd>{complaint.category}</dd></div>
          <div><dt>Location</dt><dd>{complaint.location}</dd></div>
          <div><dt>Status</dt><dd><StatusBadge status={complaint.status} /></dd></div>
        </dl>
        <div className="description-block"><strong>Description</strong><p>{complaint.description}</p></div>
        <label className="status-control">Update Complaint Status
          <select value={complaint.status} onChange={(event) => changeStatus(event.target.value)}>
            <option>Pending</option><option>In Progress</option><option>Resolved</option>
          </select>
        </label>
      </section>
    </div>
  );
}

export default ComplaintDetails;