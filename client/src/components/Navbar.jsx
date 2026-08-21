import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/auth";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();
    const user = getCurrentUser();

    const handleLogout = () => {

        logout();

        navigate("/login", {
            replace: true
        });
    };


    return (
        <header className="navbar">

            <div
                className="navbar-brand"
                onClick={() =>
                    navigate(
                        user?.role === "admin"
                            ? "/admin/dashboard"
                            : "/resident/dashboard"
                    )
                }
            >
                <div className="brand-icon">
                    SM
                </div>

                <div>
                    <h2>
                        Society Maintenance
                    </h2>

                    <span>
                        Tracker
                    </span>
                </div>
            </div>


            <div className="navbar-right">

                <div className="user-info">

                    <span className="user-name">
                        {user?.name || "User"}
                    </span>

                    <span className="user-role">
                        {user?.role || ""}
                    </span>

                </div>


                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </header>
    );
}

export default Navbar;