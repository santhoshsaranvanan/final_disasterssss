import { useEffect } from "react";

const LocationFetcher = ({ onLocationDetected }) => {
  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        onLocationDetected(coords);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Failed to get your location. Please enable location access.");
      }
    );
  }, [onLocationDetected]);

  return null; // No UI component
};

export default LocationFetcher;
