const express = require("express");

const {
    getAllComplaints,
    updatePriority,
    updateStatus
} = require("../controllers/adminComplaintController");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();


// Get all complaints + filters
router.get(
    "/complaints",
    authenticateToken,
    authorizeRoles("admin"),
    getAllComplaints
);


// Update priority
router.patch(
    "/complaints/:id/priority",
    authenticateToken,
    authorizeRoles("admin"),
    updatePriority
);


// Update status
router.patch(
    "/complaints/:id/status",
    authenticateToken,
    authorizeRoles("admin"),
    updateStatus
);


module.exports = router;