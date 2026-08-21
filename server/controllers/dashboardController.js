const pool = require("../config/db");


// ============================================
// ADMIN DASHBOARD
// ============================================

const getDashboardStats = async (req, res) => {
    try {

        const overdueDays = Number(process.env.OVERDUE_DAYS) || 7;


        // ============================================
        // TOTAL COMPLAINTS
        // ============================================

        const totalResult = await pool.query(
            `
            SELECT COUNT(*) AS total
            FROM complaints
            `
        );


        const totalComplaints =
            Number(totalResult.rows[0].total);


        // ============================================
        // COMPLAINTS BY STATUS
        // ============================================

        const statusResult = await pool.query(
            `
            SELECT
                status,
                COUNT(*) AS count

            FROM complaints

            GROUP BY status

            ORDER BY status
            `
        );


        const byStatus = statusResult.rows.map((row) => ({
            status: row.status,
            count: Number(row.count)
        }));


        // ============================================
        // COMPLAINTS BY CATEGORY
        // ============================================

        const categoryResult = await pool.query(
            `
            SELECT
                category,
                COUNT(*) AS count

            FROM complaints

            GROUP BY category

            ORDER BY count DESC
            `
        );


        const byCategory = categoryResult.rows.map((row) => ({
            category: row.category,
            count: Number(row.count)
        }));


        // ============================================
        // OVERDUE COMPLAINT COUNT
        // ============================================

        const overdueResult = await pool.query(
            `
            SELECT COUNT(*) AS count

            FROM complaints

            WHERE status != 'RESOLVED'

            AND created_at <
                CURRENT_TIMESTAMP
                - INTERVAL '1 day' * $1
            `,
            [overdueDays]
        );


        const overdueComplaints =
            Number(overdueResult.rows[0].count);


        // ============================================
        // RESPONSE
        // ============================================

        res.json({
            success: true,

            dashboard: {
                totalComplaints,

                byStatus,

                byCategory,

                overdueComplaints,

                overdueDays
            }
        });


    } catch (error) {

        console.error(
            "Dashboard stats error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};


module.exports = {
    getDashboardStats
};