import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ComplaintList({ complaints, onDelete }) {
  if (!complaints.length) {
    return <p className="empty-state">No complaints match the current filters.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="complaint-table">
        <thead>
          <tr><th>Student</th><th>Roll Number</th><th>Category</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td>{complaint.studentName}</td>
              <td>{complaint.rollNumber}</td>
              <td>{complaint.category}</td>
              <td><StatusBadge status={complaint.status} /></td>
              <td className="table-actions">
                <Link className="secondary-button" to={`/complaints/${complaint._id}`}>View</Link>
                <button className="danger-button" onClick={() => onDelete(complaint._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;