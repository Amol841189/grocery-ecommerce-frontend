import api from "../../services/api";

import {
    saveAuth, logout
} from "../../utils/auth";


// ===============================
// LOGIN
// ===============================
export const login = async (email, password) => {

    try {

        const response = await api.post("/auth/login", {
            email,
            password,
        });

        const data = response.data;

        // Save access token + user information
        saveAuth(data);

        return data;

    } catch (error) {

        if (error.response?.status === 401) {
            throw new Error("Invalid email or password");
        }

        throw new Error(
            error.response?.data?.message ||
            "Login failed"
        );
    }
};


// ===============================
// REGISTER
// ===============================
export const register = async (formData) => {

    try {

        const response = await api.post(
            "/auth/register",
            formData
        );

        return response.data;

    } catch (error) {

        if (error.response?.status === 409) {

            throw new Error(
                error.response?.data?.message ||
                "Email or mobile number already registered"
            );
        }

        throw new Error(
            error.response?.data?.message ||
            "Registration failed"
        );
    }
};


// ===============================
// LOGOUT
// ===============================
export const logoutUser = async () => {

    try {

        // Call backend logout
        await api.post("/auth/logout");

    } catch (error) {

        console.error(
            "Backend logout failed:",
            error
        );

    } finally {

        // Always clear local authentication data
        logout();
    }
};