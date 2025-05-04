const Emergency = require("../models/emergencyModel");
const User = require("../models/userModel");
const ErrorHandler = require("../utils/errorHandler");
exports.reportEmergency = async (req, res) => {
    try {
      const { type, latitude, longitude, description } = req.body;
        // Fetch the logged-in user (set in middleware)
        console.log("userr",req.user)
    const loggedInUser = await User.findById("681593298af4c6fe3b585dac");
    console.log("userr",loggedInUser)
    if (!loggedInUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Assign responder if user is a responder
    let assignedResponder = null;
    if (loggedInUser.role === "responder") {
      assignedResponder = loggedInUser._id;
    }
      const newEmergency = new Emergency({
        userId: loggedInUser._id,
 // assuming you're using authentication middleware
        userName:loggedInUser.name,
        userEmail: loggedInUser.email,
        type,
        location: {
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude)
        },
        description,
         assignedResponder,
      status: assignedResponder ? "Assigned" : "Pending"
      });
    
      // ✅ Attach media file if available
      if (req.files?.media?.[0]) {
        newEmergency.mediaUrl = req.files.media[0].path;
      }
  
      // ✅ Attach voice file if available
      if (req.files?.voice?.[0]) {
        newEmergency.voiceUrl = req.files.voice[0].path;
      }
  
      console.log("Media file received:", req.files?.media);
      console.log("Voice file received:", req.files?.voice);
  
      await newEmergency.save();
  
      res.status(201).json({
        success: true,
        message: "Emergency reported successfully",
        emergencyId: newEmergency._id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Error reporting emergency" });
    }
  };

exports.getEmergencyStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const emergency = await Emergency.findById(id);
    if (!emergency) {
      return res.status(404).json({ success: false, message: "Emergency not found" });
    }
    res.json({ success: true, status: emergency.status });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching status" });
  }
};

exports.getEmergencies = async (req, res) => {
  try {
    const emergencies = await Emergency.find().sort({ timestamp: -1 });
    res.json(emergencies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Get emergencies assigned to a specific responder
exports.getAssignedEmergencies = async (req, res) => {
  try {
    const responderId = req.params.id;
    const emergencies = await Emergency.find({ assignedResponder: responderId });
    res.status(200).json(emergencies);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// Update status of emergency
exports.updateEmergencyStatus = async (req, res) => {
  try {
    const { emergencyId } = req.params;
    const { status } = req.body;

    const updated = await Emergency.findByIdAndUpdate(emergencyId, { status }, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Update Failed', error: err.message });
  }
};