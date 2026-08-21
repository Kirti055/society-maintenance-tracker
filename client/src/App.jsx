import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

import ResidentDashboard
    from "./pages/resident/ResidentDashboard";

import CreateComplaint
    from "./pages/resident/CreateComplaint";

import MyComplaints
    from "./pages/resident/MyComplaints";

import ComplaintDetails
    from "./pages/resident/ComplaintDetails";

import NoticeBoard
    from "./pages/resident/NoticeBoard";

import AdminDashboard
    from "./pages/admin/AdminDashboard";

import AdminComplaints
    from "./pages/admin/AdminComplaints";

import AdminComplaintDetails
    from "./pages/admin/AdminComplaintDetails";

import AdminNotices
    from "./pages/admin/AdminNotices";

import "./App.css";


function App() {

    return (
        <BrowserRouter>

            <Routes>

                {/* =================================
                    PUBLIC ROUTES
                ================================= */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />


                {/* =================================
                    RESIDENT ROUTES
                ================================= */}

                <Route
                    path="/resident/dashboard"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "resident"
                            ]}
                        >
                            <ResidentDashboard />
                        </ProtectedRoute>
                    }
                />


                {/* Create Complaint */}

                <Route
                    path="/resident/complaints/new"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "resident"
                            ]}
                        >
                            <CreateComplaint />
                        </ProtectedRoute>
                    }
                />


                {/* My Complaints */}

                <Route
                    path="/resident/complaints"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "resident"
                            ]}
                        >
                            <MyComplaints />
                        </ProtectedRoute>
                    }
                />


                {/* Complaint Details */}

                <Route
                    path="/resident/complaints/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "resident"
                            ]}
                        >
                            <ComplaintDetails />
                        </ProtectedRoute>
                    }
                />


                {/* Notice Board */}

                <Route
                    path="/resident/notices"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "resident"
                            ]}
                        >
                            <NoticeBoard />
                        </ProtectedRoute>
                    }
                />


                {/* =================================
                    ADMIN ROUTES
                ================================= */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "admin"
                            ]}
                        >
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/complaints"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "admin"
                            ]}
                        >
                            <AdminComplaints />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/complaints/:id"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "admin"
                            ]}
                        >
                            <AdminComplaintDetails />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/notices"
                    element={
                        <ProtectedRoute
                            allowedRoles={[
                                "admin"
                            ]}
                        >
                            <AdminNotices />
                        </ProtectedRoute>
                    }
                />


                {/* =================================
                    FALLBACK
                ================================= */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}


export default App;