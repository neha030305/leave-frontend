import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ApplyLeave from "./pages/ApplyLeave";
import MyLeaves from "./pages/MyLeaves";
import ManagerPanel from "./pages/ManagerPanel";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/apply" element={<ApplyLeave />} />
        <Route path="/myleaves" element={<MyLeaves />} />
        <Route path="/manager" element={<ManagerPanel />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;