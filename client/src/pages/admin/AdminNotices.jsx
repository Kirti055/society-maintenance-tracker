import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

import {
    createNotice,
    getAdminNotices,
    deleteNotice
} from "../../services/api";

import "./AdminNotices.css";


function AdminNotices() {

    const navigate = useNavigate();


    // ============================================
    // DATA
    // ============================================

    const [notices, setNotices] = useState([]);


    // ============================================
    // FORM
    // ============================================

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isImportant, setIsImportant] =
        useState(false);


    // ============================================
    // UI STATE
    // ============================================

    const [loading, setLoading] =
        useState(true);

    const [creating, setCreating] =
        useState(false);

    const [deleting, setDeleting] =
        useState(null);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");


    // ============================================
    // LOAD NOTICES
    // ============================================

    const loadNotices = async () => {

        try {

            setLoading(true);
            setError("");

            const data =
                await getAdminNotices();

            setNotices(
                data.notices || []
            );

        } catch (err) {

            console.error(
                "Get admin notices error:",
                err
            );

            setError(
                err.message ||
                "Failed to load notices"
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        loadNotices();

    }, []);


    // ============================================
    // CREATE NOTICE
    // ============================================

    const handleCreateNotice = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");


        if (!title.trim() || !content.trim()) {

            setError(
                "Title and content are required."
            );

            return;
        }


        try {

            setCreating(true);


            const data =
                await createNotice({
                    title: title.trim(),
                    content: content.trim(),
                    isImportant
                });


            // Add newly created notice
            // to the beginning of the list

            setNotices(
                (current) => [
                    data.notice,
                    ...current
                ]
            );


            // Clear form

            setTitle("");
            setContent("");
            setIsImportant(false);


            setSuccess(
                "Notice created successfully."
            );


        } catch (err) {

            console.error(
                "Create notice error:",
                err
            );

            setError(
                err.message ||
                "Failed to create notice"
            );

        } finally {

            setCreating(false);

        }
    };


    // ============================================
    // DELETE NOTICE
    // ============================================

    const handleDeleteNotice = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this notice?"
            );


        if (!confirmed) {
            return;
        }


        try {

            setDeleting(id);
            setError("");
            setSuccess("");


            await deleteNotice(id);


            setNotices(
                (current) =>
                    current.filter(
                        (notice) =>
                            notice.id !== id
                    )
            );


            setSuccess(
                "Notice deleted successfully."
            );


        } catch (err) {

            console.error(
                "Delete notice error:",
                err
            );

            setError(
                err.message ||
                "Failed to delete notice"
            );

        } finally {

            setDeleting(null);

        }
    };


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


    return (
        <div className="admin-notices-page">

            <Navbar />


            <main className="admin-notices-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="admin-notices-header">

                    <div>

                        <button
                            className="admin-notices-back"
                            onClick={() =>
                                navigate(
                                    "/admin/dashboard"
                                )
                            }
                        >
                            ← Admin Dashboard
                        </button>

                        <p className="admin-notices-label">
                            Administration
                        </p>

                        <h1>
                            Notice Management
                        </h1>

                        <p>
                            Publish important announcements
                            for society residents.
                        </p>

                    </div>

                </section>


                {/* =================================
                    MESSAGES
                ================================= */}

                {error && (
                    <div className="admin-notices-error">
                        {error}
                    </div>
                )}


                {success && (
                    <div className="admin-notices-success">
                        {success}
                    </div>
                )}


                {/* =================================
                    CREATE NOTICE
                ================================= */}

                <section className="create-notice-card">

                    <div className="notice-card-heading">

                        <div>

                            <h2>
                                Create New Notice
                            </h2>

                            <p>
                                This notice will be visible
                                to all residents.
                            </p>

                        </div>

                    </div>


                    <form
                        className="notice-form"
                        onSubmit={handleCreateNotice}
                    >

                        {/* Title */}

                        <div className="notice-form-field">

                            <label>
                                Title
                            </label>

                            <input
                                type="text"
                                value={title}
                                onChange={(e) =>
                                    setTitle(
                                        e.target.value
                                    )
                                }
                                placeholder="Enter notice title"
                                maxLength="150"
                            />

                        </div>


                        {/* Content */}

                        <div className="notice-form-field">

                            <label>
                                Content
                            </label>

                            <textarea
                                value={content}
                                onChange={(e) =>
                                    setContent(
                                        e.target.value
                                    )
                                }
                                placeholder="Write the announcement..."
                                rows="6"
                            />

                        </div>


                        {/* Important */}

                        <label className="important-checkbox">

                            <input
                                type="checkbox"
                                checked={isImportant}
                                onChange={(e) =>
                                    setIsImportant(
                                        e.target.checked
                                    )
                                }
                            />

                            <span>
                                Mark as important
                            </span>

                        </label>


                        {/* Submit */}

                        <button
                            type="submit"
                            className="create-notice-button"
                            disabled={creating}
                        >
                            {creating
                                ? "Publishing..."
                                : "Publish Notice"}
                        </button>

                    </form>

                </section>


                {/* =================================
                    EXISTING NOTICES
                ================================= */}

                <section className="admin-notices-list-card">

                    <div className="notice-list-heading">

                        <div>

                            <h2>
                                Published Notices
                            </h2>

                            <p>
                                {loading
                                    ? "Loading..."
                                    : `${notices.length} notice${
                                        notices.length === 1
                                            ? ""
                                            : "s"
                                    }`}
                            </p>

                        </div>

                    </div>


                    {loading ? (

                        <div className="notices-state">
                            Loading notices...
                        </div>

                    ) : notices.length === 0 ? (

                        <div className="notices-state">

                            <h3>
                                No notices yet
                            </h3>

                            <p>
                                Create your first notice
                                above.
                            </p>

                        </div>

                    ) : (

                        <div className="notices-list">

                            {notices.map(
                                (notice) => (

                                    <article
                                        className={`admin-notice-item ${
                                            notice.is_important
                                                ? "important"
                                                : ""
                                        }`}
                                        key={notice.id}
                                    >

                                        <div className="notice-item-content">

                                            <div className="notice-item-title">

                                                <h3>
                                                    {notice.title}
                                                </h3>

                                                {notice.is_important && (
                                                    <span className="important-badge">
                                                        Important
                                                    </span>
                                                )}

                                            </div>


                                            <p className="notice-item-text">
                                                {notice.content}
                                            </p>


                                            <div className="notice-item-meta">

                                                <span>
                                                    Posted by{" "}
                                                    <strong>
                                                        {
                                                            notice.created_by_name
                                                        }
                                                    </strong>
                                                </span>

                                                <span>
                                                    {formatDate(
                                                        notice.created_at
                                                    )}
                                                </span>

                                            </div>

                                        </div>


                                        <button
                                            className="delete-notice-button"
                                            onClick={() =>
                                                handleDeleteNotice(
                                                    notice.id
                                                )
                                            }
                                            disabled={
                                                deleting ===
                                                notice.id
                                            }
                                        >
                                            {deleting ===
                                            notice.id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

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


export default AdminNotices;