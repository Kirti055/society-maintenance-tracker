import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar";

import {
    getComplaintById,
    updateComplaintStatus
} from "../../services/api";

import "./AdminComplaintDetails.css";


function AdminComplaintDetails() {

    const { id } = useParams();
    const navigate = useNavigate();


    // ============================================
    // DATA
    // ============================================

    const [complaint, setComplaint] =
        useState(null);

    const [history, setHistory] =
        useState([]);


    // ============================================
    // UI STATE
    // ============================================

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [saving, setSaving] =
        useState(false);


    // ============================================
    // STATUS FORM
    // ============================================

    const [newStatus, setNewStatus] =
        useState("");

    const [note, setNote] =
        useState("");


    // ============================================
    // LOAD COMPLAINT
    // ============================================

    const loadComplaint = async () => {

        try {

            setLoading(true);
            setError("");

            const data =
                await getComplaintById(id);

            setComplaint(data.complaint);
            setHistory(data.history || []);

            setNewStatus(
                data.complaint.status
            );

        } catch (err) {

            console.error(
                "Admin complaint details error:",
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


    useEffect(() => {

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


    // ============================================
    // UPDATE STATUS
    // ============================================

    const handleStatusUpdate = async () => {

        if (!complaint) {
            return;
        }


        if (complaint.status === "RESOLVED") {

            setError(
                "Resolved complaints cannot be modified."
            );

            return;
        }


        if (newStatus === complaint.status) {

            setError(
                "Please select a different status."
            );

            return;
        }


        try {

            setSaving(true);
            setError("");

            const data =
                await updateComplaintStatus(
                    complaint.id,
                    newStatus,
                    note.trim()
                );


            setComplaint(
                data.complaint
            );


            setNote("");


            // Reload history

            const refreshed =
                await getComplaintById(
                    complaint.id
                );

            setHistory(
                refreshed.history || []
            );

            setNewStatus(
                refreshed.complaint.status
            );


        } catch (err) {

            console.error(
                "Status update error:",
                err
            );

            setError(
                err.message ||
                "Failed to update complaint status"
            );

        } finally {

            setSaving(false);

        }
    };


    // ============================================
    // LOADING
    // ============================================

    if (loading) {

        return (
            <div className="admin-details-page">

                <Navbar />

                <main className="admin-details-main">

                    <div className="admin-details-state">
                        Loading complaint...
                    </div>

                </main>

            </div>
        );
    }


    // ============================================
    // ERROR / NOT FOUND
    // ============================================

    if (error && !complaint) {

        return (
            <div className="admin-details-page">

                <Navbar />

                <main className="admin-details-main">

                    <div className="admin-details-error">

                        <h2>
                            Unable to load complaint
                        </h2>

                        <p>
                            {error}
                        </p>

                        <button
                            onClick={() =>
                                navigate(
                                    "/admin/complaints"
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
        <div className="admin-details-page">

            <Navbar />


            <main className="admin-details-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="admin-details-header">

                    <div>

                        <button
                            className="admin-details-back"
                            onClick={() =>
                                navigate(
                                    "/admin/complaints"
                                )
                            }
                        >
                            ← Complaint Management
                        </button>

                        <p className="admin-details-label">
                            Complaint #{complaint.id}
                        </p>

                        <h1>
                            {complaint.category}
                        </h1>

                    </div>


                    <div className="admin-details-badges">

                        <span
                            className={`admin-status-badge status-${complaint.status.toLowerCase()}`}
                        >
                            {getStatusLabel(
                                complaint.status
                            )}
                        </span>


                        <span
                            className={`admin-priority-badge priority-${(
                                complaint.priority ||
                                "LOW"
                            ).toLowerCase()}`}
                        >
                            {getPriorityLabel(
                                complaint.priority
                            )} Priority
                        </span>


                        {complaint.overdue && (
                            <span className="admin-overdue-badge">
                                Overdue
                            </span>
                        )}

                    </div>

                </section>


                {/* =================================
                    ERROR
                ================================= */}

                {error && (
                    <div className="admin-details-error-message">
                        {error}
                    </div>
                )}


                <div className="admin-details-grid">

                    {/* =================================
                        COMPLAINT INFORMATION
                    ================================= */}

                    <section className="admin-details-card">

                        <div className="admin-card-heading">

                            <h2>
                                Complaint Details
                            </h2>

                        </div>


                        <div className="admin-details-content">

                            <div className="admin-detail-field">

                                <label>
                                    Description
                                </label>

                                <p className="admin-description">
                                    {complaint.description}
                                </p>

                            </div>


                            <div className="admin-detail-fields">

                                <div className="admin-detail-field">

                                    <label>
                                        Submitted
                                    </label>

                                    <p>
                                        {formatDate(
                                            complaint.created_at
                                        )}
                                    </p>

                                </div>


                                <div className="admin-detail-field">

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
                                    <div className="admin-detail-field">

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
                        RESIDENT INFORMATION
                    ================================= */}

                    <section className="admin-details-card">

                        <div className="admin-card-heading">

                            <h2>
                                Resident Information
                            </h2>

                        </div>


                        <div className="admin-details-content">

                            <div className="resident-detail">

                                <label>
                                    Name
                                </label>

                                <strong>
                                    {complaint.resident_name}
                                </strong>

                            </div>


                            <div className="resident-detail">

                                <label>
                                    Email
                                </label>

                                <span>
                                    {complaint.resident_email}
                                </span>

                            </div>


                            <div className="resident-detail">

                                <label>
                                    Resident ID
                                </label>

                                <span>
                                    #{complaint.resident_id}
                                </span>

                            </div>

                        </div>

                    </section>


                    {/* =================================
                        PHOTO
                    ================================= */}

                    {complaint.photo_url && (

                        <section className="admin-details-card">

                            <div className="admin-card-heading">

                                <h2>
                                    Attached Photo
                                </h2>

                            </div>


                            <div className="admin-photo-container">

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
                        STATUS MANAGEMENT
                    ================================= */}

                    <section className="admin-details-card status-management-card">

                        <div className="admin-card-heading">

                            <h2>
                                Update Status
                            </h2>

                        </div>


                        {complaint.status === "RESOLVED" ? (

                            <div className="resolved-message">

                                <strong>
                                    Complaint Resolved
                                </strong>

                                <p>
                                    This complaint has been
                                    resolved and can no longer
                                    be modified.
                                </p>

                            </div>

                        ) : (

                            <div className="status-form">

                                <div className="status-form-field">

                                    <label>
                                        New Status
                                    </label>

                                    <select
                                        value={newStatus}
                                        onChange={(e) =>
                                            setNewStatus(
                                                e.target.value
                                            )
                                        }
                                    >

                                        <option value="OPEN">
                                            Open
                                        </option>

                                        <option value="IN_PROGRESS">
                                            In Progress
                                        </option>

                                        <option value="RESOLVED">
                                            Resolved
                                        </option>

                                    </select>

                                </div>


                                <div className="status-form-field">

                                    <label>
                                        Note
                                    </label>

                                    <textarea
                                        value={note}
                                        onChange={(e) =>
                                            setNote(
                                                e.target.value
                                            )
                                        }
                                        placeholder="Add a note about this status update..."
                                        rows="4"
                                    />

                                </div>


                                <button
                                    className="update-status-button"
                                    onClick={
                                        handleStatusUpdate
                                    }
                                    disabled={
                                        saving ||
                                        newStatus ===
                                            complaint.status
                                    }
                                >
                                    {saving
                                        ? "Updating..."
                                        : "Update Status"}
                                </button>

                            </div>

                        )}

                    </section>


                    {/* =================================
                        HISTORY
                    ================================= */}

                    <section className="admin-details-card admin-history-card">

                        <div className="admin-card-heading">

                            <div>

                                <h2>
                                    Status History
                                </h2>

                                <span>
                                    {history.length}{" "}
                                    {history.length === 1
                                        ? "update"
                                        : "updates"}
                                </span>

                            </div>

                        </div>


                        <div className="admin-history-content">

                            {history.length === 0 ? (

                                <div className="history-empty">
                                    No history available.
                                </div>

                            ) : (

                                history.map(
                                    (item, index) => (

                                        <div
                                            className="admin-history-item"
                                            key={item.id}
                                        >

                                            <div className="admin-timeline">

                                                <div
                                                    className={`admin-timeline-dot ${
                                                        index ===
                                                        history.length - 1
                                                            ? "active"
                                                            : ""
                                                    }`}
                                                />

                                                {index !==
                                                    history.length - 1 && (
                                                    <div className="admin-timeline-line" />
                                                )}

                                            </div>


                                            <div className="admin-history-details">

                                                <div className="admin-history-top">

                                                    <div>

                                                        <strong>
                                                            {getStatusLabel(
                                                                item.new_status
                                                            )}
                                                        </strong>

                                                        {item.old_status && (
                                                            <span>
                                                                from{" "}
                                                                {getStatusLabel(
                                                                    item.old_status
                                                                )}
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

export default AdminComplaintDetails;