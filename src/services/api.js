import axios from "axios";

import {
    API_BASE_URL,
} from "../config/api";

import {
    getAuthToken,
    saveAuth,
    logout,
} from "../utils/auth";

const api = axios.create({
    baseURL: `${API_BASE_URL}/api/v1`,

    headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
    },

    // IMPORTANT:
    // Allows browser to send HttpOnly refresh-token cookie
    withCredentials: true,
});


// ===============================
// REQUEST INTERCEPTOR
// ===============================
api.interceptors.request.use(
    (config) => {

        const token = getAuthToken();

console.log("API REQUEST:", config.method?.toUpperCase(), config.url);
console.log("ACCESS TOKEN PRESENT:", token);

if (token) {
    config.headers.Authorization = `Bearer ${token}`;
}

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)
);


// ===============================
// RESPONSE INTERCEPTOR
// ===============================
api.interceptors.response.use(
    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        // Access token expired
        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            try {

                // ===============================
                // CALL REFRESH API
                // ===============================
                //
                // We DO NOT send refreshToken manually.
                //
                // Browser automatically sends:
                // HttpOnly refreshToken cookie
                //
                const response = await axios.post(
                    `${API_BASE_URL}/api/v1/auth/refresh`,
                    {},

                    {
                        headers: {
                            "Content-Type": "application/json",
                            "ngrok-skip-browser-warning": "true",
                        },

                        // Send HttpOnly cookie
                        withCredentials: true,
                    }
                );

                const newAuthData = response.data;

                // ===============================
                // SAVE NEW ACCESS TOKEN
                // ===============================
                saveAuth(newAuthData);

                // ===============================
                // RETRY ORIGINAL REQUEST
                // ===============================
                originalRequest.headers.Authorization =
                    `Bearer ${newAuthData.accessToken}`;

                return api(originalRequest);

            } catch (refreshError) {

                console.error(
                    "Refresh token failed:",
                    refreshError
                );

                // Refresh token invalid/expired
                logout();

                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;