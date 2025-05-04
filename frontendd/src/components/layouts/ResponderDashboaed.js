import React from 'react';
import { useSelector } from 'react-redux';
import { MapContainer } from 'react-leaflet';
import { Marker, Popup, TileLayer } from 'react-leaflet';

const ResponderDashboard = () => {
  const emergencyDetails = useSelector((state) => state.emergency.emergencyDetails);
  const responderStatus = useSelector((state) => state.emergency.responderStatus);

  return (
    <div>
      <h2>Incoming Emergency</h2>
      {emergencyDetails && (
        <div>
          <p>Type: {emergencyDetails.type}</p>
          <p>Description: {emergencyDetails.description}</p>
          <MapContainer center={[emergencyDetails.location.latitude, emergencyDetails.location.longitude]} zoom={13} style={{ height: '400px', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[emergencyDetails.location.latitude, emergencyDetails.location.longitude]}>
              <Popup>{emergencyDetails.type}</Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
      <button onClick={() => dispatch(setResponderStatus('en route'))}>
        Accept Emergency
      </button>
    </div>
  );
};

export default ResponderDashboard;
