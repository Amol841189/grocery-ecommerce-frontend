import api from "./api";
import { getUserId } from "../utils/auth";

// =====================================================
// GET USER ADDRESSES
// =====================================================

export async function getUserAddresses() {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User ID not found");
  }

  try {
    const response = await api.get(
      `/users/${encodeURIComponent(userId)}/addresses`
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to get addresses: ${error.response?.status || "unknown"}`
    );
  }
}

// =====================================================
// CREATE ADDRESS
// =====================================================

export async function createAddress(address) {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User ID not found");
  }

  try {
    const response = await api.post(
      `/users/${encodeURIComponent(userId)}/addresses`,
      address
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to create address: ${error.response?.status || "unknown"}`
    );
  }
}

// =====================================================
// UPDATE ADDRESS
// =====================================================

export async function updateAddress(addressId, address) {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User ID not found");
  }

  try {
    const response = await api.put(
      `/users/${encodeURIComponent(userId)}/addresses/${encodeURIComponent(addressId)}`,
      address
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to update address: ${error.response?.status || "unknown"}`
    );
  }
}

// =====================================================
// SET DEFAULT ADDRESS
// =====================================================

export async function setDefaultAddress(addressId) {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User ID not found");
  }

  try {
    const response = await api.patch(
      `/users/${encodeURIComponent(userId)}/addresses/${encodeURIComponent(addressId)}/default`
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to set default address: ${error.response?.status || "unknown"}`
    );
  }
}

// =====================================================
// DELETE ADDRESS
// =====================================================

export async function deleteAddress(addressId) {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User ID not found");
  }

  try {
    await api.delete(
      `/users/${encodeURIComponent(userId)}/addresses/${encodeURIComponent(addressId)}`
    );

    return true;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Failed to delete address: ${error.response?.status || "unknown"}`
    );
  }
}
