const express = require("express");

const {
    createNotice,
    getNotices,
    getAdminNotices,
    deleteNotice
} = require("../controllers/noticeController");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();


// ============================================
// RESIDENT — VIEW NOTICES
// ============================================

router.get(
    "/",
    authenticateToken,
    authorizeRoles("resident"),
    getNotices
);


module.exports = router;