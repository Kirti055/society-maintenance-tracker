import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { getMyComplaints } from "../../services/api";

import "./MyComplaints.css";


function MyComplaints() {

    const navigate = useNavigate();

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
                    "My complaints error:",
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

        switch (status) {

            case "IN_PROGRESS":
                return "In Progress";

            case "RESOLVED":
                return "Resolved";

            default:
                return "Open";
        }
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
        <div className="my-complaints-page">

            <Navbar />


            <main className="my-complaints-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="complaints-page-header">

                    <div>

                        <button
                            className="back-button"
                            onClick={() =>
                                navigate(
                                    "/resident/dashboard"
                                )
                            }
                        >
                            ← Dashboard
                        </button>

                        <p className="page-label">
                            Resident Portal
                        </p>

                        <h1>
                            My Complaints
                        </h1>

                        <p>
                            View and track all your
                            maintenance complaints.
                        </p>

                    </div>


                    <button
                        className="new-complaint-button"
                        onClick={() =>
                            navigate(
                                "/resident/complaints/new"
                            )
                        }
                    >
                        + Raise Complaint
                    </button>

                </section>


                {/* =================================
                    ERROR
                ================================= */}

                {error && (
                    <div className="complaints-error">
                        {error}
                    </div>
                )}


                {/* =================================
                    CONTENT
                ================================= */}

                <section className="complaints-card">

                    {loading ? (

                        <div className="complaints-state">
                            Loading complaints...
                        </div>

                    ) : complaints.length === 0 ? (

                        <div className="complaints-state">

                            <div className="empty-icon">
                                !
                            </div>

                            <h2>
                                No complaints yet
                            </h2>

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
                                Raise a Complaint
                            </button>

                        </div>

                    ) : (

                        <div className="complaints-list">

                            {complaints.map(
                                (complaint) => (

                                    <article
                                        className="complaint-card"
                                        key={complaint.id}
                                        onClick={() =>
                                            navigate(
                                                `/resident/complaints/${complaint.id}`
                                            )
                                        }
                                    >

                                        <div className="complaint-card-main">

                                            <div className="complaint-title-row">

                                                <h2>
                                                    {complaint.category}
                                                </h2>

                                                <span
                                                    className={`status-badge status-${complaint.status.toLowerCase()}`}
                                                >
                                                    {getStatusLabel(
                                                        complaint.status
                                                    )}
                                                </span>

                                            </div>


                                            <p className="complaint-description">
                                                {complaint.description}
                                            </p>


                                            <div className="complaint-meta">

                                                <span>
                                                    Submitted{" "}
                                                    {formatDate(
                                                        complaint.created_at
                                                    )}
                                                </span>


                                                <span>
                                                    Priority:{" "}
                                                    <strong
                                                        className={`priority-${(
                                                            complaint.priority ||
                                                            "LOW"
                                                        ).toLowerCase()}`}
                                                    >
                                                        {getPriorityLabel(
                                                            complaint.priority
                                                        )}
                                                    </strong>
                                                </span>


                                                {complaint.photo_url && (
                                                    <span>
                                                        📷 Photo attached
                                                    </span>
                                                )}

                                            </div>

                                        </div>


                                        <div className="complaint-card-right">

                                            {complaint.overdue && (
                                                <span className="overdue-badge">
                                                    Overdue
                                                </span>
                                            )}

                                            <span className="arrow">
                                                →
                                            </span>

                                        </div>

                                    </article>

                                )
                            )}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default MyComplaints;