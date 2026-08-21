const express = require("express");

const {
    getDashboardStats
} = require("../controllers/dashboardController");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();


// ============================================
// ADMIN DASHBOARD
// ============================================

router.get(
    "/",
    authenticateToken,
    authorizeRoles("admin"),
    getDashboardStats
);


module.exports = router;