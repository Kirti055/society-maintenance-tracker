const pool = require("../config/db");
const {
    sendComplaintStatusEmail
} = require("../services/emailService");


// ============================================
// GET ALL COMPLAINTS
// ============================================

const getAllComplaints = async (req, res) => {
    try {

        const overdueDays = Number(process.env.OVERDUE_DAYS) || 7;

        const {
            category,
            status,
            priority,
            from,
            to
        } = req.query;

        let query = `
            SELECT
                c.id,
                c.category,
                c.description,
                c.photo_url,
                c.status,
                c.priority,
                c.created_at,
                c.updated_at,
                c.resolved_at,

                u.id AS resident_id,
                u.name AS resident_name,
                u.email AS resident_email

            FROM complaints c

            JOIN users u
                ON c.resident_id = u.id

            WHERE 1 = 1
        `;

        const values = [];
        let paramIndex = 1;


        // Filter by category
        if (category) {
            query += ` AND c.category = $${paramIndex}`;
            values.push(category);
            paramIndex++;
        }


        // Filter by status
        if (status) {
            query += ` AND c.status = $${paramIndex}`;
            values.push(status);
            paramIndex++;
        }


        // Filter by priority
        if (priority) {
            query += ` AND c.priority = $${paramIndex}`;
            values.push(priority);
            paramIndex++;
        }


        // Filter from date
        if (from) {
            query += ` AND c.created_at >= $${paramIndex}`;
            values.push(from);
            paramIndex++;
        }


        // Filter to date
        if (to) {
            query += ` AND c.created_at <= $${paramIndex}`;
            values.push(to);
            paramIndex++;
        }


        // Overdue complaints first
        query += `
            ORDER BY
                CASE
                    WHEN c.status != 'RESOLVED'
                    AND c.created_at <
                        CURRENT_TIMESTAMP - INTERVAL '1 day' * $${paramIndex}
                    THEN 0
                    ELSE 1
                END,

                CASE c.priority
                    WHEN 'HIGH' THEN 0
                    WHEN 'MEDIUM' THEN 1
                    WHEN 'LOW' THEN 2
                END,

                c.created_at DESC
        `;

        values.push(overdueDays);


        const result = await pool.query(query, values);


        // Determine overdue status
        const complaints = result.rows.map((complaint) => {

            const createdAt = new Date(complaint.created_at);
            const now = new Date();

            const daysOpen =
                (now - createdAt) /
                (1000 * 60 * 60 * 24);

            const overdue =
                complaint.status !== "RESOLVED" &&
                daysOpen > overdueDays;

            return {
                ...complaint,
                overdue
            };
        });


        res.json({
            success: true,
            count: complaints.length,
            complaints
        });


    } catch (error) {

        console.error("Get all complaints error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch complaints"
        });
    }
};



// ============================================
// UPDATE PRIORITY
// ============================================

const updatePriority = async (req, res) => {

    try {

        const { id } = req.params;
        const { priority } = req.body;


        const validPriorities = [
            "LOW",
            "MEDIUM",
            "HIGH"
        ];


        if (!validPriorities.includes(priority)) {

            return res.status(400).json({
                success: false,
                message: "Priority must be LOW, MEDIUM, or HIGH"
            });

        }


        const result = await pool.query(
            `
            UPDATE complaints

            SET
                priority = $1,
                updated_at = CURRENT_TIMESTAMP

            WHERE id = $2

            RETURNING *
            `,
            [
                priority,
                id
            ]
        );


        if (result.rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });

        }


        res.json({
            success: true,
            message: "Priority updated successfully",
            complaint: result.rows[0]
        });


    } catch (error) {

        console.error("Update priority error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update priority"
        });
    }
};



// ============================================
// UPDATE STATUS
// ============================================

const updateStatus = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            status,
            note
        } = req.body;


        const validStatuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED"
        ];


        if (!validStatuses.includes(status)) {

            return res.status(400).json({
                success: false,
                message:
                    "Status must be OPEN, IN_PROGRESS, or RESOLVED"
            });

        }


        // ============================================
        // GET CURRENT COMPLAINT + RESIDENT DETAILS
        // ============================================

        const complaintResult = await pool.query(
            `
            SELECT
                c.*,
                u.name AS resident_name,
                u.email AS resident_email

            FROM complaints c

            JOIN users u
                ON c.resident_id = u.id

            WHERE c.id = $1
            `,
            [id]
        );


        if (complaintResult.rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });

        }


        const complaint = complaintResult.rows[0];


        // ============================================
        // DON'T ALLOW CHANGES AFTER RESOLUTION
        // ============================================

        if (complaint.status === "RESOLVED") {

            return res.status(400).json({
                success: false,
                message:
                    "Resolved complaints cannot be modified"
            });

        }


        // ============================================
        // DON'T CREATE DUPLICATE STATUS HISTORY
        // ============================================

        if (complaint.status === status) {

            return res.status(400).json({
                success: false,
                message:
                    "Complaint already has this status"
            });

        }


        // ============================================
        // UPDATE COMPLAINT STATUS
        // ============================================

        let resolvedAt = null;

        if (status === "RESOLVED") {
            resolvedAt = new Date();
        }


        const updatedComplaint = await pool.query(
            `
            UPDATE complaints

            SET
                status = $1,
                updated_at = CURRENT_TIMESTAMP,
                resolved_at = $2

            WHERE id = $3

            RETURNING *
            `,
            [
                status,
                resolvedAt,
                id
            ]
        );


        // ============================================
        // ADD STATUS HISTORY RECORD
        // ============================================

        await pool.query(
            `
            INSERT INTO complaint_history
                (
                    complaint_id,
                    actor_id,
                    old_status,
                    new_status,
                    note
                )

            VALUES
                ($1, $2, $3, $4, $5)
            `,
            [
                id,
                req.user.id,
                complaint.status,
                status,
                note || null
            ]
        );


        // ============================================
        // SEND EMAIL NOTIFICATION
        // ============================================

        await sendComplaintStatusEmail({
            residentEmail: complaint.resident_email,
            residentName: complaint.resident_name,
            complaintId: complaint.id,
            oldStatus: complaint.status,
            newStatus: status,
            note: note || null
        });


        // ============================================
        // RESPONSE
        // ============================================

        res.json({
            success: true,
            message: "Complaint status updated successfully",
            complaint: updatedComplaint.rows[0]
        });


    } catch (error) {

        console.error("Update status error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update complaint status"
        });
    }
};



// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
    getAllComplaints,
    updatePriority,
    updateStatus
};