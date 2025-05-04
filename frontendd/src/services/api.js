import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api', // Replace with your backend base URL if deployed
});

export const reportEmergency = (formData) => API.post('/emergency/report', formData);
export const getEmergencyStatus = (id) => API.get(`/emergency/status/${id}`);

export const getAssignedEmergencies = (responderId) => API.get(`/emergencies/assigned/${responderId}`);
export const updateEmergencyStatus = (emergencyId, status) =>
  API.put(`/emergencies/status/${emergencyId}`, { status });