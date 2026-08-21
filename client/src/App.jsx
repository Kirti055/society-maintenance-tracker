import { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState(null);

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Get JWT token saved in browser
    const token = localStorage.getItem("token");

    const handlePhotoChange = (event) => {
        const file = event.target.files[0];

        if (!file) {
            setPhoto(null);
            setPreview(null);
            return;
        }

        // Basic frontend validation
        if (!file.type.startsWith("image/")) {
            setError("Please select an image file.");
            setPhoto(null);
            setPreview(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            setPhoto(null);
            setPreview(null);
            return;
        }

        setError("");
        setPhoto(file);

        // Create preview
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
    };


    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage("");
        setError("");

        if (!token) {
            setError(
                "No login token found. Please save your resident JWT in localStorage first."
            );
            return;
        }

        if (!category || !description) {
            setError("Category and description are required.");
            return;
        }

        try {
            setLoading(true);

            // FormData is required for file upload
            const formData = new FormData();

            formData.append("category", category);
            formData.append("description", description);

            // Photo is optional
            if (photo) {
                formData.append("photo", photo);
            }

            const response = await fetch(
                `${API_URL}/api/complaints`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to create complaint"
                );
            }

            setMessage(
                "Complaint created successfully!"
            );

            console.log("Created complaint:", data.complaint);

            // Clear form
            setCategory("");
            setDescription("");
            setPhoto(null);
            setPreview(null);

            // Reset file input
            document.getElementById("photo").value = "";

        } catch (err) {

            console.error("Create complaint error:", err);

            setError(
                err.message || "Something went wrong."
            );

        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="app">

            {/* Header */}
            <header className="header">
                <div>
                    <h1>Society Maintenance Tracker</h1>
                    <p>Resident Portal</p>
                </div>
            </header>


            {/* Main Content */}
            <main className="main">

                <div className="complaint-card">

                    <div className="card-header">
                        <h2>Raise a Complaint</h2>

                        <p>
                            Report an issue in your society and
                            optionally attach a photo.
                        </p>
                    </div>


                    {/* Success Message */}
                    {message && (
                        <div className="success-message">
                            ✓ {message}
                        </div>
                    )}


                    {/* Error Message */}
                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}


                    <form onSubmit={handleSubmit}>

                        {/* Category */}
                        <div className="form-group">

                            <label htmlFor="category">
                                Complaint Category
                            </label>

                            <select
                                id="category"
                                value={category}
                                onChange={(e) =>
                                    setCategory(e.target.value)
                                }
                                required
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

                                <option value="Maintenance">
                                    Maintenance
                                </option>

                                <option value="Other">
                                    Other
                                </option>
                            </select>

                        </div>


                        {/* Description */}
                        <div className="form-group">

                            <label htmlFor="description">
                                Description
                            </label>

                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) =>
                                    setDescription(e.target.value)
                                }
                                placeholder="Describe the issue..."
                                rows="6"
                                required
                            />

                        </div>


                        {/* Photo */}
                        <div className="form-group">

                            <label htmlFor="photo">
                                Complaint Photo
                                <span className="optional">
                                    Optional
                                </span>
                            </label>

                            <div className="file-input-wrapper">

                                <input
                                    id="photo"
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoChange}
                                />

                            </div>

                            <p className="file-help">
                                JPG, JPEG or PNG. Maximum size: 5 MB.
                            </p>

                        </div>


                        {/* Image Preview */}
                        {preview && (
                            <div className="preview-section">

                                <p>Photo Preview</p>

                                <img
                                    src={preview}
                                    alt="Complaint preview"
                                    className="photo-preview"
                                />

                            </div>
                        )}


                        {/* Submit */}
                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Submitting..."
                                : "Submit Complaint"}
                        </button>

                    </form>

                </div>

            </main>

        </div>
    );
}

export default App;