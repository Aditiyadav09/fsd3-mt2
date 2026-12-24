import { addComplaint } from "../services/complaint.service";

function ComplaintForm() {
  const submit = async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));
    await addComplaint(data);

    alert("Complaint Submitted!");
    e.target.reset();
  };

  return (
    <form onSubmit={submit}>
      <input name="studentName" placeholder="Name" required />
      <input name="rollNumber" placeholder="Roll Number" required />
      <input name="email" type="email" placeholder="Email" required />

      <select name="category">
        <option>Classroom</option>
        <option>Laboratory</option>
        <option>Library</option>
        <option>Washroom</option>
        <option>Electricity</option>
        <option>Internet</option>
        <option>Other</option>
      </select>

      <input name="location" placeholder="Location" required />
      <textarea name="description" placeholder="Description" required />

      <button>Submit Complaint</button>
    </form>
  );
}

export default ComplaintForm;
