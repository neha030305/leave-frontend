import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/apply.css";
import { useEffect } from "react";

function ApplyLeave() {

  const [form, setForm] = useState({
    startDate: "",
    endDate: "",
    leaveType: "SELECT LEAVE TYPE",
    reason: ""
  });

  const handleSubmit = async () => {

  if (!user) return;

  const remaining = user.totalLeaves - user.usedLeaves;

  if (remaining <= 0) {
    alert("No leaves remaining ❌");
    return;
  }

  try {
    await API.post("/leaves/apply", form);
    alert("Leave applied successfully!");
  } catch (err) {
    alert("Error applying leave");
  }
};

  const [user, setUser] = useState(null);

useEffect(() => {
  API.get("/leaves/me").then(res => setUser(res.data));
}, []);

  return (
    <div >
        <Navbar />
        <div className="apply-container">
        <div className="apply-card">

      <h2>Apply Leave</h2>
      
      <label>Start Date</label>
      <input type="date"
        onChange={e => setForm({ ...form, startDate: e.target.value })} />

      <label>End Date</label>
      <input type="date"
        onChange={e => setForm({ ...form, endDate: e.target.value })} />

      <label>Leave Type</label>
      <select
        onChange={e => setForm({ ...form, leaveType: e.target.value })}>
        <option value="SELECT LEAVE TYPE" disabled>
          Select Leave Type
        </option>
        <option value="SICK">Sick</option>
        <option value="CASUAL">Casual</option>
        <option value="PAID">Paid</option>
      </select>
        <label>Reason</label>
      <textarea placeholder="Reason"
        onChange={e => setForm({ ...form, reason: e.target.value })} />

      <button className="apply-btn" onClick={handleSubmit}>
        Apply Leave
      </button>
    </div>
    </div>
    </div>

  );
}

export default ApplyLeave;