const pool = require("../config/db");
const {
    sendImportantNoticeEmail
} = require("../services/emailService");


// ============================================
// CREATE NOTICE
// ============================================

const createNotice = async (req, res) => {
    try {

        const {
            title,
            content,
            is_important
        } = req.body;


        // ============================================
        // VALIDATION
        // ============================================

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required"
            });
        }


        // Convert incoming value to boolean
        const important =
            is_important === true ||
            is_important === "true";


        // ============================================
        // INSERT NOTICE
        // ============================================

        const result = await pool.query(
            `
            INSERT INTO notices
                (
                    title,
                    content,
                    is_important,
                    created_by
                )
            VALUES
                ($1, $2, $3, $4)
            RETURNING *
            `,
            [
                title.trim(),
                content.trim(),
                important,
                req.user.id
            ]
        );


        const notice = result.rows[0];


        // ============================================
        // SEND EMAIL TO ALL RESIDENTS
        // ONLY FOR IMPORTANT NOTICES
        // ============================================

        if (important) {

            const residentsResult = await pool.query(
                `
                SELECT
                    id,
                    name,
                    email
                FROM users
                WHERE role = 'resident'
                `
            );


            // Send email to every resident
            for (const resident of residentsResult.rows) {

                await sendImportantNoticeEmail({
                    residentEmail: resident.email,
                    residentName: resident.name,
                    title: notice.title,
                    content: notice.content
                });

            }
        }


        // ============================================
        // RESPONSE
        // ============================================

        res.status(201).json({
            success: true,
            message: "Notice created successfully",
            notice
        });


    } catch (error) {

        console.error("Create notice error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create notice"
        });
    }
};



// ============================================
// GET ALL NOTICES — RESIDENT
// ============================================

const getNotices = async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                n.id,
                n.title,
                n.content,
                n.is_important,
                n.created_at,
                u.name AS created_by_name

            FROM notices n

            JOIN users u
                ON n.created_by = u.id

            ORDER BY
                n.is_important DESC,
                n.created_at DESC
            `
        );


        res.json({
            success: true,
            count: result.rows.length,
            notices: result.rows
        });


    } catch (error) {

        console.error("Get notices error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch notices"
        });
    }
};



// ============================================
// GET ALL NOTICES — ADMIN
// ============================================

const getAdminNotices = async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                n.id,
                n.title,
                n.content,
                n.is_important,
                n.created_at,
                u.name AS created_by_name

            FROM notices n

            JOIN users u
                ON n.created_by = u.id

            ORDER BY
                n.is_important DESC,
                n.created_at DESC
            `
        );


        res.json({
            success: true,
            count: result.rows.length,
            notices: result.rows
        });


    } catch (error) {

        console.error("Get admin notices error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch notices"
        });
    }
};



// ============================================
// DELETE NOTICE
// ============================================

const deleteNotice = async (req, res) => {

    try {

        const { id } = req.params;


        const result = await pool.query(
            `
            DELETE FROM notices
            WHERE id = $1
            RETURNING *
            `,
            [id]
        );


        if (result.rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Notice not found"
            });

        }


        res.json({
            success: true,
            message: "Notice deleted successfully",
            notice: result.rows[0]
        });


    } catch (error) {

        console.error("Delete notice error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete notice"
        });
    }
};



// ============================================
// EXPORT
// ============================================

module.exports = {
    createNotice,
    getNotices,
    getAdminNotices,
    deleteNotice
};