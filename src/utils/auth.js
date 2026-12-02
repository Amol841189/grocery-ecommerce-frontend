
// Save authentication data after login or token refresh
export const saveAuth = (data) => {
    if (data.accessToken) {
        localStorage.setItem("token", data.accessToken);
    }

    if (data.userId) {
        localStorage.setItem("userId", data.userId);
    }

    if (data.role) {
        localStorage.setItem("role", data.role);
    }

    if (data.name) {
        localStorage.setItem("name", data.name);
    }

    if (data.email) {
        localStorage.setItem("email", data.email);
    }

    if (data.mobileNumber) {
        localStorage.setItem("mobileNumber", data.mobileNumber);
    }
};

// Get access token
export const getAuthToken = () => {
    return localStorage.getItem("token");
};

// Get user ID
export const getUserId = () => {
    return localStorage.getItem("userId");
};

// Get user role
export const getUserRole = () => {
    return localStorage.getItem("role");
};

// Check login status
export const isLoggedIn = () => {
    return !!getAuthToken();
};

// Clear local authentication data
export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("mobileNumber");
};
