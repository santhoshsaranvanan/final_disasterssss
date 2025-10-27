const Emergency = require("../models/emergencyModel");
const User = require("../models/userModel");
const ErrorHandler = require("../utils/errorHandler");
const sendEmail = require("../utils/email"); // ✅ add this line
const path = require("path"); 

exports.reportEmergency = async (req, res) => {
  try {
    
    const { type, latitude, longitude, description } = req.body;
    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
    console.log("userr", req.user);

    const loggedInUser = await User.findById("68ff1552afa539c4943c8062");
    console.log("userr", loggedInUser);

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
      userName: loggedInUser.name,
      userEmail: loggedInUser.email,
      type,
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      },
      description,
      assignedResponder,
      mapsLink,
      status: assignedResponder ? "Assigned" : "Pending",
    });

    // ✅ Attach media file if available
    if (req.files?.media?.[0]) {
      newEmergency.mediaUrl = req.files.media[0].path;
    }

    // ✅ Attach voice file if available
    if (req.files?.voice?.[0]) {
      newEmergency.voiceUrl = req.files.voice[0].path;
    }

    // console.log("Media file received:", req.files?.media);
    // console.log("Voice file received:", req.files?.voice);

    await newEmergency.save();
     // ✅ Attach files for inline embedding
    const attachments = [];

    if (newEmergency.mediaUrl) {
      attachments.push({
        filename: path.basename(newEmergency.mediaUrl),
        path: path.resolve(newEmergency.mediaUrl), // absolute path for local file
        cid: "emergencyImage",
      });
    }

    if (newEmergency.voiceUrl) {
      attachments.push({
        filename: path.basename(newEmergency.voiceUrl),
        path: path.resolve(newEmergency.voiceUrl),
        cid: "emergencyAudio",
      });
    }
    
    // ✅ Send an email notification (after saving)
    try {
      
      await sendEmail({
      email: "sansanthosh965@gmail.com",
      subject: `🚨 New Emergency Reported by ${loggedInUser.name}`,
      message: `A new emergency has been reported.`,
      html: `
        <h2>🚨 Emergency Report Details</h2>

        <p><b>Name:</b> ${loggedInUser.name}</p>
        <p><b>Email:</b> ${loggedInUser.email}</p>
        <p><b>Type:</b> ${type}</p>
        <p><b>Description:</b> ${description}</p>
        <p><b>Location:</b> Latitude ${latitude}, Longitude ${longitude}</p>
        <p><b>Google Maps:</b> <a href="${mapsLink}" target="_blank">View on Google Maps</a></p>

        ${
          newEmergency.mediaUrl
            ? `<p><b>Image Preview:</b><br>
               <img src="cid:emergencyImage" width="400" 
                    style="border-radius:10px; margin:10px 0;"/></p>`
            : `<p><i>No image uploaded</i></p>`
        }

        <hr/>
        <p><b>Emergency ID:</b> ${newEmergency._id}</p>
      `,
      attachments,
    });

  console.log("✅ Email sent successfully!");
} catch (mailErr) {
  console.error("❌ Failed to send email:", mailErr.message);
}


    res.status(201).json({
      success: true,
      message: "Emergency reported successfully and email sent.",
      emergencyId: newEmergency._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error reporting emergency" });
  }
};

// --- Remaining functions unchanged ---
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

exports.getAssignedEmergencies = async (req, res) => {
  try {
    const responderId = req.params.id;
    const emergencies = await Emergency.find({ assignedResponder: responderId });
    res.status(200).json(emergencies);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

exports.updateEmergencyStatus = async (req, res) => {
  try {
    const { emergencyId } = req.params;
    const { status } = req.body;

    const updated = await Emergency.findByIdAndUpdate(emergencyId, { status }, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: "Update Failed", error: err.message });
  }
};
