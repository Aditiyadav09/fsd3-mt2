import React, { useState, useEffect } from "react";

function App() {
  const [complaints, setComplaints] = useState([]);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState("Dashboard");
  const [error, setError] = useState("");

  const API = "http://localhost:5000/api/complaints";

  // GET ALL COMPLAINTS
  const getData = async () => {
    try {
      const res = await fetch(API);

      if (!res.ok) throw new Error("Unable to fetch complaints");

      const data = await res.json();
      setComplaints(data);

      if (selected) {
        const updated = data.find((c) => c._id === selected._id);
        setSelected(updated || null);
      }

      setError("");
    } catch (err) {
      setError("Backend connection failed. Please check your server.");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // SUBMIT COMPLAINT
  const submitComplaint = async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target));

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");

      e.target.reset();
      await getData();
      setPage("All Complaints");
      alert("Complaint submitted successfully!");
    } catch (err) {
      alert("Unable to submit complaint.");
    }
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) throw new Error("Update failed");

      await getData();
    } catch (err) {
      alert("Unable to update status.");
    }
  };

  // DELETE COMPLAINT
  const deleteComplaint = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) {
      return;
    }

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      setSelected(null);
      await getData();
    } catch (err) {
      alert("Unable to delete complaint.");
    }
  };

  // DASHBOARD COUNTS
  const total = complaints.length;

  const pending = complaints.filter((c) => c.status === "Pending").length;

  const progress = complaints.filter((c) => c.status === "In Progress").length;

  const resolved = complaints.filter((c) => c.status === "Resolved").length;

  // COMMON STYLES
  const card = {
    background: "white",
    padding: "22px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px #00000012",
    marginBottom: "18px",
  };

  const button = {
    padding: "10px 18px",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    background: "#2563eb",
    color: "white",
    margin: "5px",
  };

  const input = {
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    marginBottom: "16px",
    border: "1px solid #d1d5db",
    borderRadius: "7px",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f1f5f9",
        fontFamily: "Arial, sans-serif",
        color: "#1e293b",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          background: "#1e3a8a",
          color: "white",
          padding: "22px 35px",
        }}
      >
        <h1>Campus Facility Complaint Management</h1>
        <p>Student Complaint Portal</p>
      </header>

      {/* NAVIGATION */}
      <nav
        style={{
          background: "white",
          padding: "15px",
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          boxShadow: "0 2px 5px #00000010",
        }}
      >
        {["Dashboard", "Submit Complaint", "All Complaints"].map((item) => (
          <button
            key={item}
            onClick={() => setPage(item)}
            style={{
              ...button,
              background: page === item ? "#1e3a8a" : "#64748b",
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      <main
        style={{
          maxWidth: "1100px",
          margin: "30px auto",
          padding: "15px",
        }}
      >
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* 1. DASHBOARD */}
        {page === "Dashboard" && (
          <div>
            <h2>Dashboard</h2>
            <p>Overview of campus complaints</p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "18px",
                marginTop: "25px",
              }}
            >
              {[
                ["Total Complaints", total, "#2563eb"],
                ["Pending", pending, "#eab308"],
                ["In Progress", progress, "#f97316"],
                ["Resolved", resolved, "#16a34a"],
              ].map(([title, count, color]) => (
                <div
                  key={title}
                  style={{
                    ...card,
                    borderTop: `5px solid ${color}`,
                  }}
                >
                  <h3>{title}</h3>
                  <h1 style={{ color, fontSize: "35px" }}>{count}</h1>
                </div>
              ))}
            </div>

            <div style={card}>
              <h3>Welcome to Campus Complaint Portal</h3>
              <p>
                Students can submit complaints regarding campus facilities and
                track their complaint status.
              </p>

              <button
                style={button}
                onClick={() => setPage("Submit Complaint")}
              >
                Submit New Complaint
              </button>
            </div>
          </div>
        )}

        {/* 2. SUBMIT COMPLAINT */}
        {page === "Submit Complaint" && (
          <div style={card}>
            <h2>Submit a Complaint</h2>
            <p>Fill in the details below.</p>

            <form onSubmit={submitComplaint}>
              <label>Student Name</label>
              <input
                style={input}
                name="studentName"
                placeholder="Enter your name"
                required
              />

              <label>Roll Number</label>
              <input
                style={input}
                name="rollNumber"
                placeholder="Enter roll number"
                required
              />

              <label>Email</label>
              <input
                style={input}
                name="email"
                type="email"
                placeholder="Enter email"
                required
              />

              <label>Complaint Category</label>
              <select name="category" style={input} required>
                <option value="">Select Category</option>
                <option>Classroom</option>
                <option>Laboratory</option>
                <option>Library</option>
                <option>Washroom</option>
                <option>Electricity</option>
                <option>Internet</option>
                <option>Other</option>
              </select>

              <label>Location</label>
              <input
                style={input}
                name="location"
                placeholder="Enter location"
                required
              />

              <label>Complaint Description</label>
              <textarea
                style={{ ...input, height: "110px" }}
                name="description"
                placeholder="Describe your complaint"
                required
              />

              <button type="submit" style={button}>
                Submit Complaint
              </button>
            </form>
          </div>
        )}

        {/* 3. ALL COMPLAINTS */}
        {page === "All Complaints" && (
          <div style={card}>
            <h2>All Complaints</h2>

            <button style={button} onClick={getData}>
              Refresh
            </button>

            {complaints.length === 0 ? (
              <p>No complaints available.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    marginTop: "20px",
                    minWidth: "650px",
                  }}
                >
                  <thead>
                    <tr style={{ background: "#dbeafe" }}>
                      {[
                        "Student",
                        "Roll Number",
                        "Category",
                        "Status",
                        "Action",
                      ].map((heading) => (
                        <th
                          key={heading}
                          style={{
                            padding: "14px",
                            textAlign: "left",
                          }}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {complaints.map((c) => (
                      <tr key={c._id}>
                        <td style={{ padding: "14px" }}>{c.studentName}</td>

                        <td style={{ padding: "14px" }}>{c.rollNumber}</td>

                        <td style={{ padding: "14px" }}>{c.category}</td>

                        <td style={{ padding: "14px" }}>{c.status}</td>

                        <td style={{ padding: "14px" }}>
                          <button
                            style={button}
                            onClick={() => {
                              setSelected(c);
                              setPage("Complaint Details");
                            }}
                          >
                            View
                          </button>

                          <button
                            style={{ ...button, background: "#dc2626" }}
                            onClick={() => deleteComplaint(c._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* 4. COMPLAINT DETAILS */}
        {page === "Complaint Details" && selected && (
          <div style={card}>
            <h2>Complaint Details</h2>

            <p>
              <b>Student Name:</b> {selected.studentName}
            </p>
            <p>
              <b>Roll Number:</b> {selected.rollNumber}
            </p>
            <p>
              <b>Email:</b> {selected.email}
            </p>
            <p>
              <b>Category:</b> {selected.category}
            </p>
            <p>
              <b>Location:</b> {selected.location}
            </p>
            <p>
              <b>Description:</b> {selected.description}
            </p>
            <p>
              <b>Current Status:</b> {selected.status}
            </p>

            <label>
              <b>Update Complaint Status:</b>
            </label>

            <select
              style={input}
              value={selected.status || "Pending"}
              onChange={(e) => updateStatus(selected._id, e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <button
              style={{ ...button, background: "#64748b" }}
              onClick={() => setPage("All Complaints")}
            >
              Back to Complaints
            </button>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer
        style={{
          background: "#1e3a8a",
          color: "white",
          padding: "20px",
          textAlign: "center",
          marginTop: "40px",
        }}
      >
        <p>Campus Facility Complaint Management System</p>
        <p>Aditi Yadav | Roll No: 2500320100077</p>
      </footer>
    </div>
  );
}

export default App;
