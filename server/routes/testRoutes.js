const express = require("express");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();


router.get(
    "/profile",
    authenticateToken,
    (req, res) => {
        res.json({
            success: true,
            message: "You can access this protected route",
            user: req.user
        });
    }
);


router.get(
    "/resident-only",
    authenticateToken,
    authorizeRoles("resident"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome, resident!"
        });
    }
);


router.get(
    "/admin-only",
    authenticateToken,
    authorizeRoles("admin"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome, admin!"
        });
    }
);


module.exports = router;