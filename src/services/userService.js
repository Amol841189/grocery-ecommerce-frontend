import api from "./api";

// =====================================================
// GET ALL USERS
// =====================================================

export async function getAllUsers() {
  try {
    const response = await api.get("/users");

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to fetch users (${error.response?.status || "unknown"})`
    );
  }
}

// =====================================================
// GET USER BY ID
// =====================================================

export async function getUserById(userId) {
  try {
    const response = await api.get(
      `/users/${encodeURIComponent(userId)}`
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to load customer (${error.response?.status || "unknown"})`
    );
  }
}
