// ============================================
// SAVE AUTHENTICATION DATA
// ============================================

export const saveAuth = (data) => {

    if (!data || !data.token) {
        return;
    }


    localStorage.setItem(
        "token",
        data.token
    );


    if (data.user) {

        localStorage.setItem(
            "user",
            JSON.stringify(data.user)
        );

    }
};



// ============================================
// GET CURRENT USER
// ============================================

export const getCurrentUser = () => {

    const user =
        localStorage.getItem("user");

    if (!user) {
        return null;
    }


    try {

        return JSON.parse(user);

    } catch {

        return null;

    }
};



// ============================================
// GET TOKEN
// ============================================

export const getAuthToken = () => {

    return localStorage.getItem("token");

};



// ============================================
// CHECK LOGIN
// ============================================

export const isAuthenticated = () => {

    return Boolean(
        localStorage.getItem("token")
    );

};



// ============================================
// LOGOUT
// ============================================

export const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

};