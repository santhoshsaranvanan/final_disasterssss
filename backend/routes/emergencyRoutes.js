const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  reportEmergency,
  getEmergencies,
  getEmergencyStatus,
  getAssignedEmergencies,
  updateEmergencyStatus
} = require("../controllers/emergencyController");
const { isAuthenticatedUser } = require("../middlewares/authenticate");

// Configure disk storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

// Init multer with storage
const upload = multer({ storage });

// ✅ Support multiple files: media and voice
router.post(
  "/",
  upload.fields([
    { name: "media", maxCount: 1 },
    { name: "voice", maxCount: 1 }
  ]),
  reportEmergency
);

// ✅ Get all emergencies
router.get("/", getEmergencies);

// ✅ Get status of emergency by ID
router.get("/status/:id", getEmergencyStatus);

router.get('/assigned/:id', getAssignedEmergencies);
router.put('/status/:emergencyId', updateEmergencyStatus);

module.exports = router;
