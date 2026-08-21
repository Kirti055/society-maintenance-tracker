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

const router = express.Router();


// Create complaint
router.post(
    "/",
    authenticateToken,
    authorizeRoles("resident"),
    createComplaint
);


// View resident's own complaints
router.get(
    "/",
    authenticateToken,
    authorizeRoles("resident"),
    getMyComplaints
);


// View complaint details + history
router.get(
    "/:id",
    authenticateToken,
    getComplaintById
);


module.exports = router;