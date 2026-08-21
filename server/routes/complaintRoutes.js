const express = require("express");

const {
    createComplaint,
    getMyComplaints,
    getComplaintById
} = require("../controllers/complaintController");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();


// ============================================
// CREATE COMPLAINT
// ============================================
// Optional photo upload
// Field name: photo

router.post(
    "/",
    authenticateToken,
    authorizeRoles("resident"),
    upload.single("photo"),
    createComplaint
);


// ============================================
// VIEW RESIDENT'S OWN COMPLAINTS
// ============================================

router.get(
    "/",
    authenticateToken,
    authorizeRoles("resident"),
    getMyComplaints
);


// ============================================
// VIEW COMPLAINT DETAILS + HISTORY
// ============================================

router.get(
    "/:id",
    authenticateToken,
    getComplaintById
);


module.exports = router;