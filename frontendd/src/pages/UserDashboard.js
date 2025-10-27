import React, { useState, useEffect } from 'react';
import StatusTracker from "../components/StatusTracker";
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import MediaUpload from '../components/MediaUpload';
import LocationFetcher from '../components/LocationFetcher';
import { reportEmergency } from '../slices/emergencySlice';
import VoiceRecorder from "../components/VoiceRecorder";

const UserDashboard = () => {
  const [media, setMedia] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [voice, setVoice] = useState(null);
  const [voicePreview, setVoicePreview] = useState(null);
  const [coords, setCoords] = useState(null);
  const [emergencyId, setEmergencyId] = useState(null);
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();
  const emergencyTypes = ["Fire", "Medical", "Flood", "Earthquake"];

  // 🟡 Memoize media preview
  useEffect(() => {
    if (media) {
      const url = URL.createObjectURL(media);
      setMediaPreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setMediaPreview(null);
    }
  }, [media]);

  // 🔵 Memoize voice preview
  useEffect(() => {
    if (voice) {
      const url = URL.createObjectURL(voice);
      setVoicePreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setVoicePreview(null);
    }
  }, [voice]);

  // ✅ Updated function to fetch current location when button clicked
  const handleCustomReport = async (type) => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    toast.info("Fetching your current location...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const formData = new FormData();
        formData.append("type", type);
        formData.append("latitude", latitude);
        formData.append("longitude", longitude);
        formData.append("description", description);
        if (media) formData.append("media", media);
        if (voice) formData.append("voice", voice, "voice-message.webm");

        try {
          const action = await dispatch(reportEmergency(formData));
          const id = action?.payload?.emergencyId;
          if (id) {
            setEmergencyId(id);
            toast.success(`${type} emergency reported successfully!`);
          } else {
            toast.error("Failed to retrieve emergency ID.");
          }
        } catch (err) {
          toast.error("Failed to report emergency.");
        }
      },
      (error) => {
        console.error("Location error:", error);
        toast.error("Unable to fetch your location. Please enable GPS.");
      },
      { enableHighAccuracy: true,
    timeout: 15000,
    maximumAge: 0, }
    );
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Report Emergency</h2>

      {/* Keep your location fetcher if you want to auto-detect on load */}
      <LocationFetcher onLocationDetected={(c) => setCoords(c)} />

      <div className="d-flex flex-wrap">
        {emergencyTypes.map((type) => (
          <button
            key={type}
            className="btn btn-outline-danger m-2"
            onClick={() => handleCustomReport(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <form>
        <VoiceRecorder setAudioBlob={setVoice} />

        {voice && voicePreview && (
          <div className="mb-3">
            <label><strong>Recorded Voice:</strong></label>
            <div className="d-flex align-items-center">
              <audio controls src={voicePreview} className="me-2" />
              <button
                className="btn btn-sm btn-danger"
                onClick={() => setVoice(null)}
                type="button"
              >
                Delete
              </button>
            </div>
          </div>
        )}

        <div className="form-group mb-3">
          <label htmlFor="description"><strong>Describe the emergency</strong></label>
          <textarea
            id="description"
            className="form-control"
            rows="3"
            placeholder="Describe what’s happening..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
      </form>

      <MediaUpload setMedia={setMedia} />

      {media && mediaPreview && (
        <div className="mb-3">
          <label><strong>Uploaded Media:</strong></label>
          <div className="d-flex align-items-center">
            {media.type.startsWith("image") ? (
              <img
                src={mediaPreview}
                alt="Preview"
                style={{ height: 100 }}
                className="me-2"
              />
            ) : (
              <video
                src={mediaPreview}
                controls
                style={{ height: 100 }}
                className="me-2"
              />
            )}
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setMedia(null)}
              type="button"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {emergencyId && <StatusTracker emergencyId={emergencyId} />}
    </div>
  );
};

export default UserDashboard;
