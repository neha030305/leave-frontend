import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/table.css";

function MyLeaves() {

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/leaves/my")
      .then(res => {
        console.log(res.data);
        setLeaves(res.data);
        setLoading(false);
       })
       .catch(err => {
        alert("Error fetching leaves");
        setLoading(false);
       });
       
  }, []);
   
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
      <div>
      <Navbar />

      <div className="table-container">
        <h2>My Leaves</h2>

        <table>
          <thead>
            <tr>
              <th>Start</th>
              <th>End</th>
              <th>Type</th>
              <th>Status</th>
              <th>Reason</th>
              <th>Manager Comment</th>
            </tr>
          </thead>

          <tbody>
            {leaves.map(l => (
              <tr key={l.id}>
                <td>{l.startDate}</td>
                <td>{l.endDate}</td>
                <td>{l.leaveType}</td>
                <td>{l.status}</td>
                <td>{l.reason}</td>
                <td>{l.managerComment || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MyLeaves;