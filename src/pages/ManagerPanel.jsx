import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";


function ManagerPanel() {

  const [leaves, setLeaves] = useState([]);

   const navigate = useNavigate();
   const role = localStorage.getItem("role");

    useEffect(() => {
    if (role !== "MANAGER") {
      alert("Access denied");
      navigate("/dashboard");
    }
  }, []);

    const fetchLeaves = () => {
    API.get("/leaves/all")
      .then(res => setLeaves(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const approve = (id) => {
    const comment = prompt("Enter approval comment:");

    API.post(`/leaves/approve/${id}?comment=${comment}`)
      .then(() => fetchLeaves());
  };

  const reject = (id) => {
    const comment = prompt("Enter rejection comment:");

    API.post(`/leaves/reject/${id}?comment=${comment}`)
      .then(() => fetchLeaves());
  };

  return (
     <div>
      <Navbar />

      <h2>Manager Panel</h2>

      {leaves.map(l => (
        <div key={l.id} style={{
          border: "1px solid #ccc",
          margin: "10px",
          padding: "10px"
        }}>
          <p><b>User ID:</b> {l.userId}</p>
          <p><b>Dates:</b> {l.startDate} → {l.endDate}</p>
          <p><b>Type:</b> {l.leaveType}</p>
          <p><b>Reason:</b> {l.reason}</p>
          <p><b>Manager Comment:</b> {l.managerComment || "No comment yet"}</p>
          <p style={{
            color:
              l.status === "APPROVED" ? "green" :
              l.status === "REJECTED" ? "red" : "orange"
          }}>
            <b>Status:</b> {l.status}
          </p>

          {l.status === "PENDING" && (
            <>
              <button onClick={() => approve(l.id)}>Approve</button>
              <button onClick={() => reject(l.id)}>Reject</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
export default ManagerPanel;