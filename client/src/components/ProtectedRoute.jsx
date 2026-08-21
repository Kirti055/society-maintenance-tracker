import { Navigate } from "react-router-dom";
import { getCurrentUser, isAuthenticated } from "../services/auth";

function ProtectedRoute({
    children,
    allowedRoles
}) {

    // User is not logged in
    if (!isAuthenticated()) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    const user = getCurrentUser();


    // User data is missing
    if (!user) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    // Check role if roles were provided
    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {

        if (user.role === "admin") {

            return (
                <Navigate
                    to="/admin/dashboard"
                    replace
                />
            );

        }


        return (
            <Navigate
                to="/resident/dashboard"
                replace
            />
        );

    }


    return children;
}

export default ProtectedRoute;