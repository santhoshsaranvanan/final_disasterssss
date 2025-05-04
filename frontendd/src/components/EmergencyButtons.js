import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { reportEmergency } from "../redux/slices/emergencySlice";
import { toast } from "react-toastify";
import LocationFetcher from "./LocationFetcher";
import StatusTracker from "./StatusTracker";

const EmergencyButton = ({ type }) => {
  const dispatch = useDispatch();
  const [coords, setCoords] = useState(null);
  const [emergencyId, setEmergencyId] = useState(null);

  const handleLocation = (location) => {
    setCoords(location);
  };

  const handleClick = async () => {
    if (!coords) {
      alert("Location not available yet. Please wait...");
      return;
    }

    const formData = new FormData();
    formData.append("type", type);
    formData.append("location", JSON.stringify(coords));

    try {
      const response = await dispatch(reportEmergency(formData)).unwrap();
      setEmergencyId(response._id); // Assuming response contains the emergency ID
      toast.success(`${type} emergency reported!`);
    } catch (error) {
      toast.error("Failed to report emergency.");
    }
  };

  return (
    <div>
      {/* Auto fetch geolocation */}
      <LocationFetcher onLocationDetected={handleLocation} />

      {/* Emergency Button */}
      <button className="btn btn-danger m-2" onClick={handleClick}>
        {type}
      </button>

      {/* Live status tracking */}
      {emergencyId && <StatusTracker emergencyId={emergencyId} />}
    </div>
  );
};

export default EmergencyButton;
