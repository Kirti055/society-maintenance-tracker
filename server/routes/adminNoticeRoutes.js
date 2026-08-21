const express = require("express");

const {
    createNotice,
    getAdminNotices,
    deleteNotice
} = require("../controllers/noticeController");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();


// ============================================
// CREATE NOTICE
// ============================================

router.post(
    "/",
    authenticateToken,
    authorizeRoles("admin"),
    createNotice
);


// ============================================
// VIEW ALL NOTICES
// ============================================

router.get(
    "/",
    authenticateToken,
    authorizeRoles("admin"),
    getAdminNotices
);


// ============================================
// DELETE NOTICE
// ============================================

router.delete(
    "/:id",
    authenticateToken,
    authorizeRoles("admin"),
    deleteNotice
);


module.exports = router;