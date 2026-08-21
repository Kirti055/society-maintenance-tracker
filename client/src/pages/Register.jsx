import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
import { saveAuth } from "../services/auth";
import "./Auth.css";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {

            const data = await registerUser(
                name,
                email,
                password
            );

            /*
             * If registration returns a token,
             * log the user in automatically.
             */
            if (data.token) {

                saveAuth(data);

                const role =
                    data.user?.role;

                if (role === "admin") {
                    navigate("/admin/dashboard");
                } else {
                    navigate("/resident/dashboard");
                }

            } else {

                /*
                 * If the backend only returns a success
                 * message, go to login.
                 */
                navigate("/");

            }

        } catch (err) {

            console.error(
                "Registration error:",
                err
            );

            setError(
                err.message ||
                "Registration failed"
            );

        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-header">

                    <h1>
                        Society Maintenance Tracker
                    </h1>

                    <p>
                        Create your resident account
                    </p>

                </div>


                <form
                    className="auth-form"
                    onSubmit={handleSubmit}
                >

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}


                    <div className="form-group">

                        <label htmlFor="name">
                            Full Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            placeholder="Enter your name"
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label htmlFor="email">
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            placeholder="Enter your email"
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            placeholder="Create a password"
                            minLength="6"
                            required
                        />

                    </div>


                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating account..."
                            : "Create Account"}
                    </button>

                </form>


                <div className="auth-footer">

                    <span>
                        Already have an account?
                    </span>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/")
                        }
                    >
                        Sign In
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Register;