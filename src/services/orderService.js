import api from "./api";
import { getUserId } from "../utils/auth";

// =====================================================
// CREATE ORDER
// =====================================================

export async function createOrder(orderData) {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User not logged in");
  }

  try {
    const response = await api.post("/orders", {
      userId,
      ...orderData,
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Unable to place order (${error.response?.status || "unknown"})`
    );
  }
}
