const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000";


// ============================================
// GET AUTH TOKEN
// ============================================

const getToken = () => {
    return localStorage.getItem("token");
};


// ============================================
// GENERIC API REQUEST
// ============================================

const apiRequest = async (
    endpoint,
    options = {}
) => {

    const token = getToken();

    const headers = {
        ...(options.headers || {})
    };


    // Don't manually set Content-Type when
    // sending FormData. The browser will set
    // multipart/form-data with the correct boundary.
    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }


    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }


    const response = await fetch(
        `${API_URL}${endpoint}`,
        {
            ...options,
            headers
        }
    );


    let data;

    try {
        data = await response.json();
    } catch {
        data = {
            success: false,
            message: "Invalid server response"
        };
    }


    if (!response.ok) {

        throw new Error(
            data.message || "Something went wrong"
        );

    }


    return data;
};


// ============================================
// AUTH API
// ============================================

export const registerUser = async (
    name,
    email,
    password
) => {

    return apiRequest(
        "/api/auth/register",
        {
            method: "POST",

            body: JSON.stringify({
                name,
                email,
                password
            })
        }
    );
};


export const loginUser = async (
    email,
    password
) => {

    return apiRequest(
        "/api/auth/login",
        {
            method: "POST",

            body: JSON.stringify({
                email,
                password
            })
        }
    );
};


// ============================================
// COMPLAINT API
// ============================================

export const createComplaint = async ({
    category,
    description,
    photo
}) => {

    const formData = new FormData();

    formData.append(
        "category",
        category
    );

    formData.append(
        "description",
        description
    );


    if (photo) {
        formData.append(
            "photo",
            photo
        );
    }


    return apiRequest(
        "/api/complaints",
        {
            method: "POST",
            body: formData
        }
    );
};


export const getMyComplaints = async () => {

    return apiRequest(
        "/api/complaints"
    );
};


export const getComplaintById = async (
    id
) => {

    return apiRequest(
        `/api/complaints/${id}`
    );
};


// ============================================
// NOTICE API
// ============================================

export const getNotices = async () => {

    return apiRequest(
        "/api/notices"
    );
};


// ============================================
// ADMIN COMPLAINT API
// ============================================

export const getAdminComplaints = async (
    filters = {}
) => {

    const params = new URLSearchParams();


    if (filters.category) {
        params.append(
            "category",
            filters.category
        );
    }

    if (filters.status) {
        params.append(
            "status",
            filters.status
        );
    }

    if (filters.priority) {
        params.append(
            "priority",
            filters.priority
        );
    }

    if (filters.from) {
        params.append(
            "from",
            filters.from
        );
    }

    if (filters.to) {
        params.append(
            "to",
            filters.to
        );
    }


    const queryString =
        params.toString();


    return apiRequest(
        `/api/admin/complaints${
            queryString
                ? `?${queryString}`
                : ""
        }`
    );
};


export const updateComplaintPriority = async (
    id,
    priority
) => {

    return apiRequest(
        `/api/admin/complaints/${id}/priority`,
        {
            method: "PATCH",

            body: JSON.stringify({
                priority
            })
        }
    );
};


export const updateComplaintStatus = async (
    id,
    status,
    note
) => {

    return apiRequest(
        `/api/admin/complaints/${id}/status`,
        {
            method: "PATCH",

            body: JSON.stringify({
                status,
                note
            })
        }
    );
};


// ============================================
// ADMIN NOTICE API
// ============================================

export const createNotice = async ({
    title,
    content,
    isImportant
}) => {

    return apiRequest(
        "/api/admin/notices",
        {
            method: "POST",

            body: JSON.stringify({
                title,
                content,
                is_important: isImportant
            })
        }
    );
};


export const getAdminNotices = async () => {

    return apiRequest(
        "/api/admin/notices"
    );
};


export const deleteNotice = async (
    id
) => {

    return apiRequest(
        `/api/admin/notices/${id}`,
        {
            method: "DELETE"
        }
    );
};


// ============================================
// ADMIN DASHBOARD API
// ============================================

export const getDashboardStats = async () => {

    return apiRequest(
        "/api/admin/dashboard"
    );
};