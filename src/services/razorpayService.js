import api from "./api";

// =====================================================
// GET RAZORPAY CONFIG
// =====================================================

export async function getRazorpayConfig() {
  try {
    const response = await api.get("/payments/razorpay/config");

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Unable to get Razorpay config (${error.response?.status || "unknown"})`
    );
  }
}
