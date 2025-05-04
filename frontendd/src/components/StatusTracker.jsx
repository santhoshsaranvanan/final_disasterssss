import { useEffect, useState } from "react";
import axios from "axios";

const StatusTracker = ({ emergencyId }) => {
  const [status, setStatus] = useState("Waiting for status...");

  useEffect(() => {
    if (!emergencyId) return;

    const fetchStatus = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/emergencies/status/${emergencyId}`);
        setStatus(res.data.status || "Unknown");
      } catch (err) {
        setStatus("Error fetching status");
        console.error(err);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);

    return () => clearInterval(interval);
  }, [emergencyId]);

  return (
    <div className="alert alert-info mt-3">
      <strong>Status:</strong> {status}
    </div>
  );
};

export default StatusTracker;
