import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import { createComplaint } from "../../services/api";

import "./CreateComplaint.css";


function CreateComplaint() {

    const navigate = useNavigate();


    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [photo, setPhoto] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // ============================================
    // PHOTO CHANGE
    // ============================================

    const handlePhotoChange = (event) => {

        const file = event.target.files?.[0];

        if (!file) {
            setPhoto(null);
            return;
        }


        // Basic client-side validation
        if (!file.type.startsWith("image/")) {

            setError(
                "Please select a valid image file."
            );

            event.target.value = "";
            return;
        }


        // 5 MB limit
        if (file.size > 5 * 1024 * 1024) {

            setError(
                "Image size must be less than 5 MB."
            );

            event.target.value = "";
            return;
        }


        setError("");
        setPhoto(file);
    };


    // ============================================
    // SUBMIT
    // ============================================

    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");
        setSuccess("");


        if (!category.trim()) {

            setError(
                "Please select a complaint category."
            );

            return;
        }


        if (!description.trim()) {

            setError(
                "Please enter a complaint description."
            );

            return;
        }


        try {

            setLoading(true);


            await createComplaint({
                category: category.trim(),
                description: description.trim(),
                photo
            });


            setSuccess(
                "Complaint submitted successfully!"
            );


            // Give the user a moment to see success message
            setTimeout(() => {

                navigate(
                    "/resident/dashboard"
                );

            }, 1000);


        } catch (err) {

            console.error(
                "Create complaint error:",
                err
            );

            setError(
                err.message ||
                "Failed to create complaint."
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="create-complaint-page">

            <Navbar />


            <main className="create-complaint-main">

                <div className="form-header">

                    <button
                        className="back-button"
                        onClick={() =>
                            navigate(
                                "/resident/dashboard"
                            )
                        }
                    >
                        ← Back to Dashboard
                    </button>


                    <p className="page-label">
                        Maintenance Request
                    </p>

                    <h1>
                        Raise a Complaint
                    </h1>

                    <p>
                        Tell us about the issue and our
                        maintenance team will look into it.
                    </p>

                </div>


                <form
                    className="complaint-form"
                    onSubmit={handleSubmit}
                >

                    {error && (
                        <div className="form-message error">
                            {error}
                        </div>
                    )}


                    {success && (
                        <div className="form-message success">
                            {success}
                        </div>
                    )}


                    {/* =================================
                        CATEGORY
                    ================================= */}

                    <div className="form-group">

                        <label htmlFor="category">
                            Category
                            <span>*</span>
                        </label>

                        <select
                            id="category"
                            value={category}
                            onChange={(e) =>
                                setCategory(
                                    e.target.value
                                )
                            }
                            disabled={loading}
                        >

                            <option value="">
                                Select a category
                            </option>

                            <option value="Plumbing">
                                Plumbing
                            </option>

                            <option value="Electrical">
                                Electrical
                            </option>

                            <option value="Cleaning">
                                Cleaning
                            </option>

                            <option value="Security">
                                Security
                            </option>

                            <option value="Lift">
                                Lift / Elevator
                            </option>

                            <option value="Water Supply">
                                Water Supply
                            </option>

                            <option value="Parking">
                                Parking
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>


                    {/* =================================
                        DESCRIPTION
                    ================================= */}

                    <div className="form-group">

                        <label htmlFor="description">
                            Description
                            <span>*</span>
                        </label>

                        <textarea
                            id="description"
                            rows="6"
                            value={description}
                            onChange={(e) =>
                                setDescription(
                                    e.target.value
                                )
                            }
                            placeholder="Describe the issue in detail..."
                            disabled={loading}
                            maxLength="2000"
                        />

                        <div className="character-count">
                            {description.length}/2000
                        </div>

                    </div>


                    {/* =================================
                        PHOTO
                    ================================= */}

                    <div className="form-group">

                        <label htmlFor="photo">
                            Photo
                            <span className="optional">
                                Optional
                            </span>
                        </label>

                        <div className="upload-box">

                            <input
                                id="photo"
                                type="file"
                                accept="image/*"
                                onChange={
                                    handlePhotoChange
                                }
                                disabled={loading}
                            />

                            <p>
                                Upload a photo showing
                                the issue.
                            </p>

                            <small>
                                JPG, PNG, WEBP — maximum 5 MB
                            </small>

                        </div>


                        {photo && (
                            <div className="selected-file">

                                <span>
                                    {photo.name}
                                </span>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setPhoto(null)
                                    }
                                >
                                    Remove
                                </button>

                            </div>
                        )}

                    </div>


                    {/* =================================
                        ACTIONS
                    ================================= */}

                    <div className="form-actions">

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() =>
                                navigate(
                                    "/resident/dashboard"
                                )
                            }
                            disabled={loading}
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Submitting..."
                                : "Submit Complaint"}
                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
}

export default CreateComplaint;