const pool = require("../config/db");
const cloudinary = require("../config/cloudinary");


// ============================================
// CREATE COMPLAINT
// ============================================

const createComplaint = async (req, res) => {
    try {

        const { category, description } = req.body;


        // Validate required fields
        if (!category || !description) {
            return res.status(400).json({
                success: false,
                message: "Category and description are required"
            });
        }


        // ============================================
        // UPLOAD PHOTO TO CLOUDINARY
        // ============================================

        let photoUrl = null;

        if (req.file) {

            const uploadResult = await new Promise((resolve, reject) => {

                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "society-maintenance/complaints",
                        resource_type: "image"
                    },
                    (error, result) => {

                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }

                    }
                );


                uploadStream.end(req.file.buffer);

            });


            photoUrl = uploadResult.secure_url;
        }


        // ============================================
        // CREATE COMPLAINT
        // ============================================

        const result = await pool.query(
            `INSERT INTO complaints
                (
                    resident_id,
                    category,
                    description,
                    photo_url
                )
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                req.user.id,
                category.trim(),
                description.trim(),
                photoUrl
            ]
        );


        const complaint = result.rows[0];


        // ============================================
        // CREATE INITIAL HISTORY ENTRY
        // ============================================

        await pool.query(
            `INSERT INTO complaint_history
                (
                    complaint_id,
                    actor_id,
                    old_status,
                    new_status,
                    note
                )
             VALUES ($1, $2, $3, $4, $5)`,
            [
                complaint.id,
                req.user.id,
                null,
                "OPEN",
                "Complaint created"
            ]
        );


        // ============================================
        // RESPONSE
        // ============================================

        res.status(201).json({
            success: true,
            message: "Complaint created successfully",
            complaint
        });


    } catch (error) {

        console.error("Create complaint error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create complaint"
        });
    }
};



// ============================================
// GET MY COMPLAINTS
// ============================================

const getMyComplaints = async (req, res) => {

    try {

        const result = await pool.query(
            `SELECT
                id,
                category,
                description,
                photo_url,
                status,
                priority,
                created_at,
                updated_at,
                resolved_at
             FROM complaints
             WHERE resident_id = $1
             ORDER BY created_at DESC`,
            [req.user.id]
        );


        res.json({
            success: true,
            complaints: result.rows
        });


    } catch (error) {

        console.error("Get complaints error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch complaints"
        });
    }
};



// ============================================
// GET COMPLAINT BY ID
// ============================================

const getComplaintById = async (req, res) => {

    try {

        const { id } = req.params;


        // ============================================
        // GET COMPLAINT
        // ============================================

        const complaintResult = await pool.query(
            `SELECT
                c.*,
                u.name AS resident_name,
                u.email AS resident_email
             FROM complaints c
             JOIN users u
                ON c.resident_id = u.id
             WHERE c.id = $1`,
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
        // RESIDENT ACCESS CONTROL
        // ============================================

        if (
            req.user.role === "resident" &&
            complaint.resident_id !== req.user.id
        ) {

            return res.status(403).json({
                success: false,
                message: "Access denied"
            });

        }


        // ============================================
        // GET COMPLAINT HISTORY
        // ============================================

        const historyResult = await pool.query(
            `SELECT
                ch.id,
                ch.old_status,
                ch.new_status,
                ch.note,
                ch.created_at,
                u.name AS actor_name,
                u.role AS actor_role
             FROM complaint_history ch
             JOIN users u
                ON ch.actor_id = u.id
             WHERE ch.complaint_id = $1
             ORDER BY ch.created_at ASC`,
            [id]
        );


        res.json({
            success: true,
            complaint,
            history: historyResult.rows
        });


    } catch (error) {

        console.error("Get complaint error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch complaint"
        });
    }
};



// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
    createComplaint,
    getMyComplaints,
    getComplaintById
};