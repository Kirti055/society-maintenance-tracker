import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { getCurrentUser } from "../../services/auth";
import { getMyComplaints } from "../../services/api";

import "./ResidentDashboard.css";


function ResidentDashboard() {

    const navigate = useNavigate();

    const user = getCurrentUser();

    const [complaints, setComplaints] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ============================================
    // FETCH COMPLAINTS
    // ============================================

    useEffect(() => {

        const loadComplaints = async () => {

            try {

                setLoading(true);
                setError("");

                const data =
                    await getMyComplaints();

                setComplaints(
                    data.complaints || []
                );

            } catch (err) {

                console.error(
                    "Dashboard error:",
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


    // ============================================
    // RECENT COMPLAINTS
    // ============================================

    const recentComplaints =
        complaints.slice(0, 5);


    // ============================================
    // FORMAT DATE
    // ============================================

    const formatDate = (date) => {

        if (!date) {
            return "";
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


    return (
        <div className="resident-page">

            <Navbar />


            <main className="resident-main">

                {/* =================================
                    WELCOME SECTION
                ================================= */}

                <section className="welcome-section">

                    <div className="welcome-content">

                        <p className="welcome-label">
                            Resident Portal
                        </p>

                        <h1>
                            Welcome back,{" "}
                            {user?.name || "Resident"}!
                        </h1>

                        <p className="welcome-text">
                            Here's an overview of your
                            maintenance complaints.
                        </p>

                    </div>


                    <div className="dashboard-actions">

                        {/* Notice Board */}

                        <button
                            className="notice-button"
                            onClick={() =>
                                navigate(
                                    "/resident/notices"
                                )
                            }
                        >
                            Notice Board
                        </button>


                        {/* Raise Complaint */}

                        <button
                            className="raise-button"
                            onClick={() =>
                                navigate(
                                    "/resident/complaints/new"
                                )
                            }
                        >
                            + Raise Complaint
                        </button>

                    </div>

                </section>


                {/* =================================
                    ERROR
                ================================= */}

                {error && (
                    <div className="dashboard-error">
                        {error}
                    </div>
                )}


                {/* =================================
                    STAT CARDS
                ================================= */}

                <section className="stats-grid">

                    {/* TOTAL */}

                    <div className="stat-card">

                        <div className="stat-icon total-icon">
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


                    {/* OPEN */}

                    <div className="stat-card">

                        <div className="stat-icon open-icon">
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


                    {/* IN PROGRESS */}

                    <div className="stat-card">

                        <div className="stat-icon progress-icon">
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


                    {/* RESOLVED */}

                    <div className="stat-card">

                        <div className="stat-icon resolved-icon">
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
                    RECENT COMPLAINTS
                ================================= */}

                <section className="recent-section">

                    <div className="section-heading">

                        <div>

                            <h2>
                                Recent Complaints
                            </h2>

                            <p>
                                Your latest maintenance
                                requests
                            </p>

                        </div>


                        <button
                            className="view-all-button"
                            onClick={() =>
                                navigate(
                                    "/resident/complaints"
                                )
                            }
                        >
                            View All
                        </button>

                    </div>


                    <div className="complaints-container">

                        {/* LOADING */}

                        {loading ? (

                            <div className="empty-state">
                                Loading complaints...
                            </div>

                        ) : recentComplaints.length === 0 ? (

                            /* EMPTY */

                            <div className="empty-state">

                                <h3>
                                    No complaints yet
                                </h3>

                                <p>
                                    You haven't raised any
                                    maintenance complaints.
                                </p>

                                <button
                                    onClick={() =>
                                        navigate(
                                            "/resident/complaints/new"
                                        )
                                    }
                                >
                                    Raise your first complaint
                                </button>

                            </div>

                        ) : (

                            /* COMPLAINT LIST */

                            recentComplaints.map(
                                (complaint) => (

                                    <div
                                        className="complaint-row"
                                        key={complaint.id}
                                        onClick={() =>
                                            navigate(
                                                `/resident/complaints/${complaint.id}`
                                            )
                                        }
                                    >

                                        <div className="complaint-info">

                                            <h3>
                                                {complaint.category}
                                            </h3>

                                            <p>
                                                {complaint.description}
                                            </p>

                                            <span>
                                                {formatDate(
                                                    complaint.created_at
                                                )}
                                            </span>

                                        </div>


                                        <div
                                            className={`status-badge status-${complaint.status.toLowerCase()}`}
                                        >
                                            {getStatusLabel(
                                                complaint.status
                                            )}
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

export default ResidentDashboard;