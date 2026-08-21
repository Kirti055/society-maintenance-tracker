import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { getAdminComplaints } from "../../services/api";

import "./AdminDashboard.css";


function AdminDashboard() {

    const navigate = useNavigate();

    const [complaints, setComplaints] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ============================================
    // FETCH ALL COMPLAINTS
    // ============================================

    useEffect(() => {

        const loadComplaints = async () => {

            try {

                setLoading(true);
                setError("");

                const data =
                    await getAdminComplaints();

                setComplaints(
                    data.complaints || []
                );

            } catch (err) {

                console.error(
                    "Admin dashboard error:",
                    err
                );

                setError(
                    err.message ||
                    "Failed to load complaints"
                );

            } finally {

                setLoading(false);

            }
        };


        loadComplaints();

    }, []);


    // ============================================
    // STATISTICS
    // ============================================

    const total =
        complaints.length;


    const open =
        complaints.filter(
            (complaint) =>
                complaint.status === "OPEN"
        ).length;


    const inProgress =
        complaints.filter(
            (complaint) =>
                complaint.status === "IN_PROGRESS"
        ).length;


    const resolved =
        complaints.filter(
            (complaint) =>
                complaint.status === "RESOLVED"
        ).length;


    const highPriority =
        complaints.filter(
            (complaint) =>
                complaint.priority === "HIGH"
        ).length;


    const overdue =
        complaints.filter(
            (complaint) =>
                complaint.overdue
        ).length;


    // ============================================
    // RECENT COMPLAINTS
    // ============================================

    const recentComplaints =
        complaints.slice(0, 5);


    // ============================================
    // DATE FORMAT
    // ============================================

    const formatDate = (date) => {

        if (!date) {
            return "—";
        }

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );
    };


    // ============================================
    // STATUS LABEL
    // ============================================

    const getStatusLabel = (status) => {

        if (status === "IN_PROGRESS") {
            return "In Progress";
        }

        if (status === "RESOLVED") {
            return "Resolved";
        }

        return "Open";
    };


    // ============================================
    // PRIORITY LABEL
    // ============================================

    const getPriorityLabel = (priority) => {

        if (!priority) {
            return "Low";
        }

        return (
            priority.charAt(0) +
            priority.slice(1).toLowerCase()
        );
    };


    return (
        <div className="admin-page">

            <Navbar />


            <main className="admin-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="admin-welcome">

                    <div>

                        <p className="admin-label">
                            Administration
                        </p>

                        <h1>
                            Admin Dashboard
                        </h1>

                        <p>
                            Monitor and manage society
                            maintenance requests.
                        </p>

                    </div>


                    <div className="admin-actions">

                        <button
                            className="admin-secondary-button"
                            onClick={() =>
                                navigate(
                                    "/admin/notices"
                                )
                            }
                        >
                            Notice Management
                        </button>


                        <button
                            className="admin-primary-button"
                            onClick={() =>
                                navigate(
                                    "/admin/complaints"
                                )
                            }
                        >
                            Manage Complaints
                        </button>

                    </div>

                </section>


                {/* =================================
                    ERROR
                ================================= */}

                {error && (
                    <div className="admin-error">
                        {error}
                    </div>
                )}


                {/* =================================
                    MAIN STATISTICS
                ================================= */}

                <section className="admin-stats-grid">

                    <div className="admin-stat-card">

                        <div className="admin-stat-icon total">
                            T
                        </div>

                        <div>

                            <span>
                                Total Complaints
                            </span>

                            <strong>
                                {loading ? "—" : total}
                            </strong>

                        </div>

                    </div>


                    <div className="admin-stat-card">

                        <div className="admin-stat-icon open">
                            O
                        </div>

                        <div>

                            <span>
                                Open
                            </span>

                            <strong>
                                {loading ? "—" : open}
                            </strong>

                        </div>

                    </div>


                    <div className="admin-stat-card">

                        <div className="admin-stat-icon progress">
                            P
                        </div>

                        <div>

                            <span>
                                In Progress
                            </span>

                            <strong>
                                {loading
                                    ? "—"
                                    : inProgress}
                            </strong>

                        </div>

                    </div>


                    <div className="admin-stat-card">

                        <div className="admin-stat-icon resolved">
                            R
                        </div>

                        <div>

                            <span>
                                Resolved
                            </span>

                            <strong>
                                {loading
                                    ? "—"
                                    : resolved}
                            </strong>

                        </div>

                    </div>

                </section>


                {/* =================================
                    ATTENTION CARDS
                ================================= */}

                <section className="attention-grid">

                    <div className="attention-card high">

                        <div>

                            <span>
                                High Priority
                            </span>

                            <strong>
                                {loading
                                    ? "—"
                                    : highPriority}
                            </strong>

                        </div>

                        <p>
                            Complaints requiring
                            attention
                        </p>

                    </div>


                    <div className="attention-card overdue">

                        <div>

                            <span>
                                Overdue
                            </span>

                            <strong>
                                {loading
                                    ? "—"
                                    : overdue}
                            </strong>

                        </div>

                        <p>
                            Open for more than
                            7 days
                        </p>

                    </div>

                </section>


                {/* =================================
                    RECENT COMPLAINTS
                ================================= */}

                <section className="admin-recent-section">

                    <div className="admin-section-heading">

                        <div>

                            <h2>
                                Recent Complaints
                            </h2>

                            <p>
                                Latest maintenance requests
                                from residents
                            </p>

                        </div>


                        <button
                            onClick={() =>
                                navigate(
                                    "/admin/complaints"
                                )
                            }
                        >
                            View All
                        </button>

                    </div>


                    <div className="admin-complaints-container">

                        {loading ? (

                            <div className="admin-empty-state">
                                Loading complaints...
                            </div>

                        ) : recentComplaints.length === 0 ? (

                            <div className="admin-empty-state">

                                <h3>
                                    No complaints
                                </h3>

                                <p>
                                    There are currently no
                                    maintenance complaints.
                                </p>

                            </div>

                        ) : (

                            recentComplaints.map(
                                (complaint) => (

                                    <div
                                        className="admin-complaint-row"
                                        key={complaint.id}
                                        onClick={() =>
                                            navigate(
                                                `/admin/complaints/${complaint.id}`
                                            )
                                        }
                                    >

                                        <div className="admin-complaint-info">

                                            <div className="admin-complaint-title">

                                                <h3>
                                                    {complaint.category}
                                                </h3>

                                                <span>
                                                    #{complaint.id}
                                                </span>

                                            </div>


                                            <p>
                                                {complaint.description}
                                            </p>


                                            <div className="admin-complaint-meta">

                                                <span>
                                                    {complaint.resident_name}
                                                </span>

                                                <span>
                                                    {formatDate(
                                                        complaint.created_at
                                                    )}
                                                </span>

                                            </div>

                                        </div>


                                        <div className="admin-row-right">

                                            <span
                                                className={`admin-status status-${complaint.status.toLowerCase()}`}
                                            >
                                                {getStatusLabel(
                                                    complaint.status
                                                )}
                                            </span>


                                            <span
                                                className={`admin-priority priority-${(
                                                    complaint.priority ||
                                                    "LOW"
                                                ).toLowerCase()}`}
                                            >
                                                {getPriorityLabel(
                                                    complaint.priority
                                                )}
                                            </span>

                                        </div>

                                    </div>

                                )
                            )

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default AdminDashboard;