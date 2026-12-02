import api from "./api";
import { getUserId } from "../utils/auth";

// GET USER ORDERS
export async function getUserOrders() {
    const userId = getUserId();

    if (!userId) {
        throw new Error("User not logged in");
    }

    try {
        const response = await api.get(
            `/orders/user/${userId}`
        );

        const data = response.data;

        if (!data) {
            return [];
        }

        return Array.isArray(data)
            ? data
            : data.orders || [];

    } catch (error) {
        console.error(
            "Get user orders failed:",
            error.response?.status,
            error.response?.data
        );

        throw new Error(
            error.response?.data?.message ||
            `Unable to load orders (${error.response?.status || "Network error"})`
        );
    }
}


// CANCEL ORDER
export async function cancelOrder(orderId) {
    if (!orderId) {
        throw new Error("Order ID is required");
    }

    try {
        const response = await api.patch(
            `/orders/${orderId}/cancel`
        );

        return response.data;

    } catch (error) {
        console.error(
            "Cancel order failed:",
            error.response?.status,
            error.response?.data
        );

        throw new Error(
            error.response?.data?.message ||
            `Unable to cancel order (${error.response?.status || "Network error"})`
        );
    }
}