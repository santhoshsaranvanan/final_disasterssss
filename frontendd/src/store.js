import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from './slices/authSlice';
import emergencyReducers from "./slices/emergencySlice";
import { emergencyReducer } from './slices/emergencyReducer';
const reducer = combineReducers({
  authState: authReducer,
  emergency: emergencyReducers,
  emergencies: emergencyReducer,
  
  
//   emergency: emergencyReducer,
});

const store = configureStore({
  reducer,
  // No need to manually add thunk - it's included by default
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  
});

export default store;