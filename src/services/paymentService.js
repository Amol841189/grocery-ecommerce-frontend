import api from "./api";

// =====================================================
// CREATE PAYMENT
// =====================================================

export async function createPayment(paymentData) {
  try {
    const response = await api.post("/payments", paymentData);

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Unable to create payment (${error.response?.status || "unknown"})`
    );
  }
}

// =====================================================
// UPDATE PAYMENT STATUS
// =====================================================

async function updatePaymentStatus(
  paymentId,
  path,
  razorpayPaymentId,
  razorpayOrderId,
  razorpaySignature
) {
  if (!paymentId) {
    throw new Error("Payment ID is missing.");
  }

  try {
    const response = await api.post(
      `/payments/${encodeURIComponent(paymentId)}/${path}`,
      {
        razorpayPaymentId,
        razorpayOrderId,
        razorpaySignature,
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        `Unable to update payment (${error.response?.status || "unknown"})`
    );
  }
}

// =====================================================
// MARK PAYMENT SUCCESS
// =====================================================

export function markPaymentSuccess(
  paymentId,
  razorpayPaymentId,
  razorpayOrderId,
  razorpaySignature
) {
  return updatePaymentStatus(
    paymentId,
    "success",
    razorpayPaymentId,
    razorpayOrderId,
    razorpaySignature
  );
}

// =====================================================
// MARK PAYMENT FAILED
// =====================================================

export function markPaymentFailed(paymentId, transactionId) {
  return updatePaymentStatus(
    paymentId,
    "failed",
    transactionId
  );
}
