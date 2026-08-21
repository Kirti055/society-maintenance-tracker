import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { getNotices } from "../../services/api";

import "./NoticeBoard.css";


function NoticeBoard() {

    const navigate = useNavigate();

    const [notices, setNotices] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ============================================
    // FETCH NOTICES
    // ============================================

    useEffect(() => {

        const loadNotices = async () => {

            try {

                setLoading(true);
                setError("");

                const data =
                    await getNotices();

                setNotices(
                    data.notices || []
                );

            } catch (err) {

                console.error(
                    "Notice board error:",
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


        loadNotices();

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


    return (
        <div className="notice-board-page">

            <Navbar />


            <main className="notice-board-main">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="notice-header">

                    <div>

                        <button
                            className="notice-back"
                            onClick={() =>
                                navigate(
                                    "/resident/dashboard"
                                )
                            }
                        >
                            ← Dashboard
                        </button>

                        <p className="notice-label">
                            Society Communication
                        </p>

                        <h1>
                            Notice Board
                        </h1>

                        <p>
                            Stay updated with the latest
                            society announcements.
                        </p>

                    </div>

                </section>


                {/* =================================
                    ERROR
                ================================= */}

                {error && (
                    <div className="notice-error">
                        {error}
                    </div>
                )}


                {/* =================================
                    NOTICES
                ================================= */}

                {loading ? (

                    <div className="notice-state">
                        Loading notices...
                    </div>

                ) : notices.length === 0 ? (

                    <div className="notice-state">

                        <div className="notice-empty-icon">
                            N
                        </div>

                        <h2>
                            No notices yet
                        </h2>

                        <p>
                            There are currently no society
                            announcements.
                        </p>

                    </div>

                ) : (

                    <section className="notices-list">

                        {notices.map((notice) => (

                            <article
                                className={`notice-card ${
                                    notice.is_important
                                        ? "important"
                                        : ""
                                }`}
                                key={notice.id}
                            >

                                <div className="notice-card-top">

                                    <div className="notice-title-area">

                                        <h2>
                                            {notice.title}
                                        </h2>

                                        {notice.is_important && (
                                            <span className="important-badge">
                                                Important
                                            </span>
                                        )}

                                    </div>

                                </div>


                                <p className="notice-content">
                                    {notice.content}
                                </p>


                                <div className="notice-meta">

                                    <span>
                                        Posted{" "}
                                        {formatDate(
                                            notice.created_at
                                        )}
                                    </span>

                                    <span>
                                        By{" "}
                                        <strong>
                                            {notice.created_by_name}
                                        </strong>
                                    </span>

                                </div>

                            </article>

                        ))}

                    </section>

                )}

            </main>

        </div>
    );
}

export default NoticeBoard;