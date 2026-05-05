import { useEffect, useState } from "react";
import API from "../services/api";

function LeaveBalance() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/leaves/me").then(res => setUser(res.data));
  }, []);

  if (!user) return null;

  return (
    <div style={{ margin: "20px" }}>
      <h3>Leave Balance</h3>

      <p>Total: {user.totalLeaves}</p>
      <p>Used: {user.usedLeaves}</p>
      <p>Remaining: {user.totalLeaves - user.usedLeaves}</p>
    </div>
  );
}

export default LeaveBalance;