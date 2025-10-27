import * as api from '../services/api'
import { toast } from 'react-toastify';

export const fetchAssignedEmergencies = (responderId) => async (dispatch) => {
  try {
    const { data } = await api.getAssignedEmergencies(responderId);
    // console.log("dataaaaaaaaaaaaaaaaaasss",data)
    dispatch({ type: 'FETCH_ASSIGNED', payload: data });
  } catch (error) {
    toast.error('Failed to fetch emergencies');
  }
};

export const updateStatus = (emergencyId, status) => async (dispatch) => {
  try {
    const { data } = await api.updateEmergencyStatus(emergencyId, status);
    dispatch({ type: 'UPDATE_STATUS', payload: data });
    toast.success(`Marked as ${status}`);
  } catch (error) {
    toast.error('Status update failed');
  }
};
