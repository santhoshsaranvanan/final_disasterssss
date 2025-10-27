const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  userName:{
    type:String
  },
  userEmail:{
    type:String
  },
  type: {
    type: String,
    required: true,
  },
  description: String,

  // Media Uploads
  media: String,
  mediaUrl: String,
  voice: String,
  voiceUrl: String,

  // Location Info
  location: {
    latitude: Number,
    longitude: Number,
    // or use this if you're using Google Maps-style lat/lng:
    // lat: Number,
    // lng: Number,
  },

  // Status and Assignment
  status: {
    type: String,
    enum: ['Pending', 'Assigned', 'En Route', 'Resolved'],
    default: 'Pending',
  },
  assignedResponder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  mapsLink:String,

  // Timestamps
  timestamp: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Emergency', emergencySchema);
