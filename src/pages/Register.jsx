// src/pages/Register.jsx
import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/auth.css";
import { useNavigate } from "react-router-dom";

function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully!");
      navigate("/");
    } catch (err) {
      alert("Error registering");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

      <input placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <button onClick={handleRegister}>Register</button>
      <div className="auth-link">
          <p onClick={() => navigate("/")} style={{ cursor: "pointer", color: "blue" }}>
            Already have account? Login
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;