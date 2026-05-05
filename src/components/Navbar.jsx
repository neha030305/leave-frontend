import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="nav-left">Leave Management</div>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/apply">Apply Leave</Link>
        <Link to="/myleaves">My Leaves</Link>
        {role === "MANAGER" && (
          <Link to="/manager">Manager</Link>
        )}
      </div>
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;