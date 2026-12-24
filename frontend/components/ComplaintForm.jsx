import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addComplaint } from "../services/complaint.service";

function ComplaintForm() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    setSubmitting(true);
    setError("");

    try {
      await addComplaint(data);
      navigate("/complaints");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="complaint-form" onSubmit={submit}>
      {error && <p className="error-message">{error}</p>}
      <label>Student Name
        <input name="studentName" placeholder="Enter your name" required />
      </label>
      <label>Roll Number
        <input name="rollNumber" placeholder="Enter roll number" required />
      </label>
      <label>Email
        <input name="email" type="email" placeholder="Enter email" required />
      </label>
      <label>Complaint Category
        <select name="category" defaultValue="" required>
          <option value="" disabled>Select Category</option>
          {["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"].map((category) =>
            <option key={category}>{category}</option>
          )}
        </select>
      </label>
      <label>Location
        <input name="location" placeholder="Enter location" required />
      </label>
      <label>Complaint Description
        <textarea name="description" placeholder="Describe your complaint" required />
      </label>
      <button className="primary-button" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Complaint"}
      </button>
    </form>
  );
}

export default ComplaintForm;
