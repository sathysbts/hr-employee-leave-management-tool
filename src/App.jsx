import { useState } from "react";

function App() {
  const [employee, setEmployee] = useState("");
  const [reason, setReason] = useState("");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");
  const [leaves, setLeaves] = useState([]);

  const applyLeave = () => {
    if (!employee || !reason || !date) {
      alert("Please fill all fields");
      return;
    }

    const newLeave = {
      employee,
      reason,
      date,
      status: "Pending",
    };

    setLeaves([...leaves, newLeave]);

    setEmployee("");
    setReason("");
    setDate("");
  };

  const updateStatus = (index, status) => {
    const updatedLeaves = [...leaves];
    updatedLeaves[index].status = status;
    setLeaves(updatedLeaves);
  };

  const deleteLeave = (index) => {
    const updatedLeaves = leaves.filter((_, i) => i !== index);
    setLeaves(updatedLeaves);
  };

  const filteredLeaves = leaves.filter((leave) =>
    leave.employee.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
        fontFamily: "Arial",
        backgroundColor: "#f4f6f8",
        minHeight: "100vh",
      }}
    >
      <h1>HR Employee Leave Management Tool</h1>

      <h3>Total Leave Requests: {leaves.length}</h3>

      <input
        type="text"
        placeholder="Employee Name"
        value={employee}
        onChange={(e) => setEmployee(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Leave Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br />
      <br />

      <button onClick={applyLeave}>
        Apply Leave
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Leave History</h2>

      {filteredLeaves.map((leave, index) => (
        <div
          key={index}
          style={{
            background: "white",
            margin: "10px auto",
            padding: "10px",
            width: "60%",
            borderRadius: "8px",
          }}
        >
          <p><strong>Name:</strong> {leave.employee}</p>
          <p><strong>Reason:</strong> {leave.reason}</p>
          <p><strong>Date:</strong> {leave.date}</p>
          <p><strong>Status:</strong> {leave.status}</p>

          <button onClick={() => updateStatus(index, "Approved")}>
            Approve
          </button>

          <button
            onClick={() => updateStatus(index, "Rejected")}
            style={{ marginLeft: "10px" }}
          >
            Reject
          </button>

          <button
            onClick={() => deleteLeave(index)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;