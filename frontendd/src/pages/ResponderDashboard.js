import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAssignedEmergencies, updateStatus } from '../actions/emergencyActions';
import { Button, Card } from 'react-bootstrap';
import { toast } from 'react-toastify';

const ResponderDashboard = ({ responderId }) => {
  const dispatch = useDispatch();
  const { assigned } = useSelector((state) => state.emergencies);
  
  useEffect(() => {
    dispatch(fetchAssignedEmergencies(responderId));
  }, [dispatch, responderId]);

  const handleStatusChange = (id, status) => {
    dispatch(updateStatus(id, status));
    toast.success(`Status updated to ${status}`);
  };

  return (
    <div className="dashboard-container container mt-4">
      <h2 className="mb-4">Assigned Emergencies</h2>

      {assigned.map((emergency) => (
        <Card key={emergency._id} className="mb-3 shadow-sm">
          <Card.Body>
            <Card.Title className="text-danger">{emergency.type}</Card.Title>
            <Card.Text>
            <strong>Name:</strong> {emergency.userName || "N/A"} <br />
            <strong>Email:</strong> {emergency.userEmail || "N/A"} <br />
              <strong>Description:</strong> {emergency.description || "N/A"} <br />
              <strong>Location:</strong> {emergency.location?.latitude}, {emergency.location?.longitude} <br />
              <strong>Status:</strong> {emergency.status} <br />
              <strong>Google Map:<a>{emergency.mapsLink} </a> </strong>
            </Card.Text>

            {emergency.mediaUrl && (
  <div className="mb-2">
    <strong>Media:</strong><br />
    {emergency.mediaUrl.endsWith('.mp4') || emergency.mediaUrl.endsWith('.webm') ? (
      <video
        src={`/${emergency.mediaUrl.replace(/\\/g, '/')}`}
        controls
        style={{ maxWidth: "100%", height: "200px" }}
      />
    ) : (
      <img
        src={`/${emergency.mediaUrl.replace(/\\/g, '/')}`}
        alt="Uploaded media"
        style={{ maxWidth: "100%", height: "200px" }}
      />
    )}
  </div>
)}

{emergency.voiceUrl && (
  <div className="mb-2">
    <strong>Voice Message:</strong><br />
    <audio
      controls
      src={`/${emergency.voiceUrl.replace(/\\/g, '/')}`}
    />
  </div>
)}

            <div className="mt-3">
              <Button
                variant="info"
                onClick={() => handleStatusChange(emergency._id, 'En Route')}
                className="me-2"
              >
                En Route
              </Button>
              <Button
                variant="success"
                onClick={() => handleStatusChange(emergency._id, 'Resolved')}
              >
                Resolved
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default ResponderDashboard;
