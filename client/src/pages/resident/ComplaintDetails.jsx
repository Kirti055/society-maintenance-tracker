import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { getComplaintById } from "../../services/api";

import "./ComplaintDetails.css";


function ComplaintDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [complaint, setComplaint] = useState(null);
    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ============================================
    // FETCH COMPLAINT
    // ============================================

    useEffect(() => {

        const loadComplaint = async () => {

            try {

                setLoading(true);
                setError("");

                const data =
                    await getComplaintById(id);

                setComplaint(data.complaint);
                setHistory(data.history || []);

            } catch (err) {

                console.error(
                    "Complaint details error:",
                    err
                );

                setError(
                    err.message ||
                    "Failed to load complaint"
                );

            } finally {

                setLoading(false);

            }
        };


        loadComplaint();

    }, [id]);


    // ============================================
    // DATE FORMAT
    // ============================================

    const formatDate = (date) => {

        if (!date) {
            return "—";
        }

        return new Date(date).toLocaleString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit"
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


    // ============================================
    // LOADING
    // ============================================

    if (loading) {

        return (
            <div className="complaint-details-page">

                <Navbar />

                <main className="details-main">

                    <div className="details-state">
                        Loading complaint...
                    </div>

                </main>

            </div>
        );
    }


    // ============================================
    // ERROR
    // ============================================

    if (error || !complaint) {

        return (
            <div className="complaint-details-page">

                <Navbar />

                <main className="details-main">

                    <div className="details-error">

                        <h2>
                            Unable to load complaint
                        </h2>

                        <p>
                            {error ||
                                "Complaint not found"}
                        </p>

                        <button
                            onClick={() =>
                                navigate(
                                    "/resident/complaints"
                                )
                            }
                        >
                            ← Back to Complaints
                        </button>

                    </div>

                </main>

            </div>
        );
    }


    return (
        <div className="complaint-details-page">

            <Navbar />


            <main className="details-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="details-header">

                    <div>

                        <button
                            className="details-back"
                            onClick={() =>
                                navigate(
                                    "/resident/complaints"
                                )
                            }
                        >
                            ← My Complaints
                        </button>

                        <p className="details-label">
                            Complaint #{complaint.id}
                        </p>

                        <h1>
                            {complaint.category}
                        </h1>

                    </div>


                    <div className="details-status-group">

                        <span
                            className={`status-badge status-${complaint.status.toLowerCase()}`}
                        >
                            {getStatusLabel(
                                complaint.status
                            )}
                        </span>


                        <span
                            className={`priority-badge priority-${(
                                complaint.priority ||
                                "LOW"
                            ).toLowerCase()}`}
                        >
                            {getPriorityLabel(
                                complaint.priority
                            )} Priority
                        </span>


                        {complaint.overdue && (
                            <span className="overdue-badge">
                                Overdue
                            </span>
                        )}

                    </div>

                </section>


                <div className="details-grid">

                    {/* =================================
                        COMPLAINT INFORMATION
                    ================================= */}

                    <section className="details-card">

                        <div className="card-heading">

                            <h2>
                                Complaint Details
                            </h2>

                        </div>


                        <div className="details-content">

                            <div className="detail-field">

                                <label>
                                    Description
                                </label>

                                <p className="description">
                                    {complaint.description}
                                </p>

                            </div>


                            <div className="detail-fields-row">

                                <div className="detail-field">

                                    <label>
                                        Submitted
                                    </label>

                                    <p>
                                        {formatDate(
                                            complaint.created_at
                                        )}
                                    </p>

                                </div>


                                <div className="detail-field">

                                    <label>
                                        Last Updated
                                    </label>

                                    <p>
                                        {formatDate(
                                            complaint.updated_at
                                        )}
                                    </p>

                                </div>


                                {complaint.resolved_at && (
                                    <div className="detail-field">

                                        <label>
                                            Resolved
                                        </label>

                                        <p>
                                            {formatDate(
                                                complaint.resolved_at
                                            )}
                                        </p>

                                    </div>
                                )}

                            </div>

                        </div>

                    </section>


                    {/* =================================
                        PHOTO
                    ================================= */}

                    {complaint.photo_url && (

                        <section className="details-card">

                            <div className="card-heading">

                                <h2>
                                    Attached Photo
                                </h2>

                            </div>


                            <div className="photo-container">

                                <img
                                    src={
                                        complaint.photo_url
                                    }
                                    alt="Complaint"
                                />

                            </div>

                        </section>

                    )}


                    {/* =================================
                        HISTORY
                    ================================= */}

                    <section className="details-card history-card">

                        <div className="card-heading">

                            <h2>
                                Complaint History
                            </h2>

                            <span>
                                {history.length}{" "}
                                {history.length === 1
                                    ? "update"
                                    : "updates"}
                            </span>

                        </div>


                        <div className="history-content">

                            {history.length === 0 ? (

                                <div className="history-empty">
                                    No history available.
                                </div>

                            ) : (

                                history.map(
                                    (item, index) => (

                                        <div
                                            className="history-item"
                                            key={item.id}
                                        >

                                            <div className="timeline">

                                                <div
                                                    className={`timeline-dot ${
                                                        index ===
                                                        history.length - 1
                                                            ? "active"
                                                            : ""
                                                    }`}
                                                />

                                                {index !==
                                                    history.length - 1 && (
                                                    <div className="timeline-line" />
                                                )}

                                            </div>


                                            <div className="history-details">

                                                <div className="history-top">

                                                    <div>

                                                        <strong>
                                                            {item.new_status ===
                                                            "IN_PROGRESS"
                                                                ? "In Progress"
                                                                : item.new_status ===
                                                                  "RESOLVED"
                                                                ? "Resolved"
                                                                : "Open"}
                                                        </strong>

                                                        {item.old_status && (
                                                            <span>
                                                                from{" "}
                                                                {item.old_status ===
                                                                "IN_PROGRESS"
                                                                    ? "In Progress"
                                                                    : item.old_status ===
                                                                      "RESOLVED"
                                                                    ? "Resolved"
                                                                    : "Open"}
                                                            </span>
                                                        )}

                                                    </div>


                                                    <time>
                                                        {formatDate(
                                                            item.created_at
                                                        )}
                                                    </time>

                                                </div>


                                                <p className="history-actor">
                                                    Updated by{" "}
                                                    <strong>
                                                        {item.actor_name}
                                                    </strong>
                                                    {" "}
                                                    ({item.actor_role})
                                                </p>


                                                {item.note && (
                                                    <div className="history-note">
                                                        {item.note}
                                                    </div>
                                                )}

                                            </div>

                                        </div>

                                    )
                                )

                            )}

                        </div>

                    </section>

                </div>

            </main>

        </div>
    );
}

export default ComplaintDetails;