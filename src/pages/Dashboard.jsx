// src/pages/Dashboard.jsx
import { useEffect , useState} from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {

   const navigate = useNavigate();
   const role = localStorage.getItem("role");

   const [user, setUser] = useState(null);
    
   useEffect(() => {
  API.get("/leaves/me")
    .then(res => setUser(res.data))
    .catch(err => console.error(err));
}, []);

  return (
     <div>
      <Navbar />

      <div className="dashboard">
        <h2>Dashboard</h2>

        <div className="card-container">

          {/* Apply Leave */}
          <div className="card" onClick={() => navigate("/apply")}>
            <h3>Apply Leave</h3>
            <p>Submit leave requests</p>
          </div>

          {/* My Leaves */}
          <div className="card" onClick={() => navigate("/myleaves")}>
            <h3>My Leaves</h3>
            <p>Check your leave status</p>
          </div>

          <div className="card">
  <h3>Leave Balance</h3>

  {user ? (
    <>
      <p>Total: {user.totalLeaves}</p>
      <p>Used: {user.usedLeaves}</p>
      <p>Remaining: {user.totalLeaves - user.usedLeaves}</p>
    </>
  ) : (
    <p>Loading...</p>
  )}
</div>

          {/* Manager Panel (only for manager) */}
          {role === "MANAGER" && (
            <div className="card" onClick={() => navigate("/manager")}>
              <h3>Manager Panel</h3>
              <p>Approve or reject leaves</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
export default Dashboard;