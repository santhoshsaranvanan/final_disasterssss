import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const reportEmergency = createAsyncThunk("emergency/report", async (formData) => {
  const res = await axios.post("http://localhost:8000/api/emergencies", formData);
  return res.data;
});

const emergencySlice = createSlice({
  name: "emergency",
  initialState: { status: "", data: [] },
  extraReducers: (builder) => {
    builder
      .addCase(reportEmergency.pending, (state) => {
        state.status = "loading";
      })
      .addCase(reportEmergency.fulfilled, (state, action) => {
        state.status = "success";
        state.data.push(action.payload);
      });
  },                        
});

export default emergencySlice.reducer;
