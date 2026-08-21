import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import {
    getAdminComplaints,
    updateComplaintPriority
} from "../../services/api";

import "./AdminComplaints.css";


function AdminComplaints() {

    const navigate = useNavigate();


    // ============================================
    // DATA
    // ============================================

    const [complaints, setComplaints] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ============================================
    // FILTERS
    // ============================================

    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");


    // ============================================
    // PRIORITY UPDATE
    // ============================================

    const [updatingPriority, setUpdatingPriority] =
        useState(null);


    // ============================================
    // FETCH COMPLAINTS
    // ============================================

    const loadComplaints = async () => {

        try {

            setLoading(true);
            setError("");

            const data =
                await getAdminComplaints({
                    category,
                    status,
                    priority,
                    from,
                    to
                });

            setComplaints(
                data.complaints || []
            );

        } catch (err) {

            console.error(
                "Admin complaints error:",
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


    useEffect(() => {

        loadComplaints();

    }, [
        category,
        status,
        priority,
        from,
        to
    ]);


    // ============================================
    // RESET FILTERS
    // ============================================

    const resetFilters = () => {

        setCategory("");
        setStatus("");
        setPriority("");
        setFrom("");
        setTo("");

    };


    // ============================================
    // UPDATE PRIORITY
    // ============================================

    const handlePriorityChange = async (
        complaintId,
        newPriority
    ) => {

        try {

            setUpdatingPriority(
                complaintId
            );

            await updateComplaintPriority(
                complaintId,
                newPriority
            );


            setComplaints(
                (current) =>
                    current.map(
                        (complaint) =>
                            complaint.id === complaintId
                                ? {
                                    ...complaint,
                                    priority:
                                        newPriority
                                }
                                : complaint
                    )
            );

        } catch (err) {

            console.error(
                "Priority update error:",
                err
            );

            setError(
                err.message ||
                "Failed to update priority"
            );

        } finally {

            setUpdatingPriority(null);

        }
    };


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

    const getStatusLabel = (statusValue) => {

        if (statusValue === "IN_PROGRESS") {
            return "In Progress";
        }

        if (statusValue === "RESOLVED") {
            return "Resolved";
        }

        return "Open";
    };


    // ============================================
    // PRIORITY LABEL
    // ============================================

    const getPriorityLabel = (priorityValue) => {

        if (!priorityValue) {
            return "Low";
        }

        return (
            priorityValue.charAt(0) +
            priorityValue
                .slice(1)
                .toLowerCase()
        );
    };


    return (
        <div className="admin-complaints-page">

            <Navbar />


            <main className="admin-complaints-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="admin-complaints-header">

                    <div>

                        <button
                            className="admin-back-button"
                            onClick={() =>
                                navigate(
                                    "/admin/dashboard"
                                )
                            }
                        >
                            ← Admin Dashboard
                        </button>

                        <p className="admin-page-label">
                            Administration
                        </p>

                        <h1>
                            Complaint Management
                        </h1>

                        <p>
                            Review and manage maintenance
                            complaints from residents.
                        </p>

                    </div>

                </section>


                {/* =================================
                    ERROR
                ================================= */}

                {error && (
                    <div className="admin-complaints-error">
                        {error}
                    </div>
                )}


                {/* =================================
                    FILTERS
                ================================= */}

                <section className="filters-card">

                    <div className="filters-header">

                        <div>

                            <h2>
                                Filters
                            </h2>

                            <p>
                                Narrow down the complaint
                                list.
                            </p>

                        </div>


                        <button
                            className="reset-filters"
                            onClick={resetFilters}
                        >
                            Reset Filters
                        </button>

                    </div>


                    <div className="filters-grid">

                        {/* Category */}

                        <div className="filter-field">

                            <label>
                                Category
                            </label>

                            <input
                                type="text"
                                placeholder="e.g. Plumbing"
                                value={category}
                                onChange={(e) =>
                                    setCategory(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        {/* Status */}

                        <div className="filter-field">

                            <label>
                                Status
                            </label>

                            <select
                                value={status}
                                onChange={(e) =>
                                    setStatus(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    All Statuses
                                </option>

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


                        {/* Priority */}

                        <div className="filter-field">

                            <label>
                                Priority
                            </label>

                            <select
                                value={priority}
                                onChange={(e) =>
                                    setPriority(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="">
                                    All Priorities
                                </option>

                                <option value="HIGH">
                                    High
                                </option>

                                <option value="MEDIUM">
                                    Medium
                                </option>

                                <option value="LOW">
                                    Low
                                </option>

                            </select>

                        </div>


                        {/* From */}

                        <div className="filter-field">

                            <label>
                                From Date
                            </label>

                            <input
                                type="date"
                                value={from}
                                onChange={(e) =>
                                    setFrom(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        {/* To */}

                        <div className="filter-field">

                            <label>
                                To Date
                            </label>

                            <input
                                type="date"
                                value={to}
                                onChange={(e) =>
                                    setTo(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>

                </section>


                {/* =================================
                    RESULTS
                ================================= */}

                <section className="admin-results-card">

                    <div className="results-header">

                        <div>

                            <h2>
                                Complaints
                            </h2>

                            <span>
                                {loading
                                    ? "Loading..."
                                    : `${complaints.length} complaint${
                                        complaints.length === 1
                                            ? ""
                                            : "s"
                                    }`}
                            </span>

                        </div>

                    </div>


                    {loading ? (

                        <div className="admin-results-state">
                            Loading complaints...
                        </div>

                    ) : complaints.length === 0 ? (

                        <div className="admin-results-state">

                            <h3>
                                No complaints found
                            </h3>

                            <p>
                                Try changing your filters.
                            </p>

                        </div>

                    ) : (

                        <div className="complaints-table-wrapper">

                            <table className="complaints-table">

                                <thead>

                                    <tr>

                                        <th>
                                            Complaint
                                        </th>

                                        <th>
                                            Resident
                                        </th>

                                        <th>
                                            Date
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Priority
                                        </th>

                                        <th>
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {complaints.map(
                                        (complaint) => (

                                            <tr
                                                key={
                                                    complaint.id
                                                }
                                            >

                                                {/* Complaint */}

                                                <td>

                                                    <div className="table-complaint">

                                                        <div className="table-title">

                                                            <strong>
                                                                {
                                                                    complaint.category
                                                                }
                                                            </strong>

                                                            <span>
                                                                #
                                                                {
                                                                    complaint.id
                                                                }
                                                            </span>

                                                        </div>

                                                        <p>
                                                            {
                                                                complaint.description
                                                            }
                                                        </p>

                                                        {complaint.photo_url && (
                                                            <small>
                                                                📷 Photo
                                                                attached
                                                            </small>
                                                        )}

                                                    </div>

                                                </td>


                                                {/* Resident */}

                                                <td>

                                                    <div className="resident-cell">

                                                        <strong>
                                                            {
                                                                complaint.resident_name
                                                            }
                                                        </strong>

                                                        <span>
                                                            {
                                                                complaint.resident_email
                                                            }
                                                        </span>

                                                    </div>

                                                </td>


                                                {/* Date */}

                                                <td>

                                                    <span className="date-cell">

                                                        {
                                                            formatDate(
                                                                complaint.created_at
                                                            )
                                                        }

                                                    </span>

                                                </td>


                                                {/* Status */}

                                                <td>

                                                    <span
                                                        className={`table-status status-${complaint.status.toLowerCase()}`}
                                                    >
                                                        {
                                                            getStatusLabel(
                                                                complaint.status
                                                            )
                                                        }
                                                    </span>

                                                </td>


                                                {/* Priority */}

                                                <td>

                                                    <select
                                                        className={`priority-select priority-${(
                                                            complaint.priority ||
                                                            "LOW"
                                                        ).toLowerCase()}`}
                                                        value={
                                                            complaint.priority ||
                                                            "LOW"
                                                        }
                                                        disabled={
                                                            updatingPriority ===
                                                            complaint.id
                                                        }
                                                        onChange={(e) =>
                                                            handlePriorityChange(
                                                                complaint.id,
                                                                e.target.value
                                                            )
                                                        }
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                    >

                                                        <option value="LOW">
                                                            Low
                                                        </option>

                                                        <option value="MEDIUM">
                                                            Medium
                                                        </option>

                                                        <option value="HIGH">
                                                            High
                                                        </option>

                                                    </select>

                                                </td>


                                                {/* Action */}

                                                <td>

                                                    <button
                                                        className="manage-button"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/complaints/${complaint.id}`
                                                            )
                                                        }
                                                    >
                                                        Manage
                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}

export default AdminComplaints;