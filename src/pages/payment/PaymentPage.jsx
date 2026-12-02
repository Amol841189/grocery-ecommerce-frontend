import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  createPayment,
  markPaymentSuccess,
  markPaymentFailed,
} from "../../services/paymentService";

import { clearCart } from "../../services/cartService";
import { getRazorpayConfig } from "../../services/razorpayService";

import "./PaymentPage.css";

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;
  const address = location.state?.address;
  const paymentMethod = location.state?.paymentMethod;

  const [isProcessing, setIsProcessing] = useState(false);

  // =================================================
  // CHECK ORDER
  // =================================================

  if (!order) {
    return (
      <main className="payment-page">
        <div className="payment-card">
          <h2>Payment Information Not Available</h2>

          <p>
            Your payment information is not available. Please go back to the
            checkout page and try again.
          </p>

          <button type="button" onClick={() => navigate("/checkout")}>
            Back To Checkout
          </button>
        </div>
      </main>
    );
  }

  // =====================================================
  // START PAYMENT
  // =====================================================

  async function handlePayment() {
    if (isProcessing) {
      return;
    }

    try {
      setIsProcessing(true);

      // =================================================
      // CHECK RAZORPAY CHECKOUT
      // =================================================

      if (!window.Razorpay) {
        throw new Error(
          "Razorpay Checkout is not loaded. Please refresh the page.",
        );
      }

      // =================================================
      // CREATE PAYMENT
      // =================================================

      const payment = await createPayment({
        orderId: order.orderId,
        paymentMethod: paymentMethod,
      });

      console.log("Payment created:", payment);
      console.log("Payment ID:", payment.paymentId);
      console.log("Razorpay Order ID:", payment.razorpayOrderId);

      // =================================================
      // GET RAZORPAY CONFIG
      // =================================================

      const razorpayConfig = await getRazorpayConfig();

      console.log("Razorpay Key ID:", razorpayConfig.keyId);

      // =================================================
      // RAZORPAY OPTIONS
      // =================================================
      const options = {
        // =================================================
        // RAZORPAY CONFIG
        // =================================================

        key: razorpayConfig.keyId,

        amount: Math.round(Number(payment.amount) * 100),

        currency: "INR",

        name: "Ecommerce App",

        description: `Payment for Order ${order.orderId}`,

        order_id: payment.razorpayOrderId,

        // =================================================
        // CUSTOMER DETAILS
        // =================================================

        prefill: {
          name: address?.fullName || "",
          contact: address?.mobileNumber || "",
        },

        // =================================================
        // NOTES
        // =================================================

        notes: {
          orderId: order.orderId,
          paymentId: payment.paymentId,
        },

        // =================================================
        // THEME
        // =================================================

        theme: {
          color: "#3399cc",
        },

        // =================================================
        // PAYMENT SUCCESS
        // =================================================

        handler: async function (response) {
          console.log("Razorpay Payment ID:", response.razorpay_payment_id);

          console.log("Razorpay Order ID:", response.razorpay_order_id);

          console.log("Razorpay Signature:", response.razorpay_signature);

          try {
            // =============================================
            // VALIDATE RAZORPAY RESPONSE
            // =============================================

            if (
              !response.razorpay_payment_id ||
              !response.razorpay_order_id ||
              !response.razorpay_signature
            ) {
              throw new Error("Razorpay payment details are missing.");
            }

            // =============================================
            // UPDATE BACKEND PAYMENT
            // =============================================

            const result = await markPaymentSuccess(
              payment.paymentId,
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature,
            );

            console.log("Payment success response:", result);

            console.log("Final payment status:", result?.status);

            // =============================================
            // VERIFY BACKEND SUCCESS
            // =============================================

            if (result?.status !== "SUCCESS") {
              throw new Error(
                "Payment was completed, but order confirmation failed.",
              );
            }

            // =============================================
            // CLEAR CART
            // =============================================

            await clearCart();

            // =============================================
            // SUCCESS
            // =============================================

            alert("Payment successful!");

            navigate("/orders", {
              state: {
                order: {
                  ...order,
                  status: "CONFIRMED",
                  paymentStatus: "SUCCESS",
                },
                address,
              },
            });
          } catch (error) {
            console.error("Failed to update successful payment:", error);

            alert(
              error.message ||
                "Payment was completed, but order confirmation failed.",
            );
          } finally {
            setIsProcessing(false);
          }
        },

        // =================================================
        // RAZORPAY MODAL
        // =================================================

        modal: {
          ondismiss: function () {
            console.log("Razorpay Checkout closed by user.");

            setIsProcessing(false);
          },
        },
      };
      // =================================================
      // CREATE RAZORPAY INSTANCE
      // =================================================

      const razorpay = new window.Razorpay(options);

      // =================================================
      // PAYMENT FAILED
      // =================================================

      razorpay.on("payment.failed", async function (response) {
        console.error("Razorpay payment failed:", response.error);

        try {
          const transactionId = response.error?.metadata?.payment_id || null;

          await markPaymentFailed(payment.paymentId, transactionId);

          alert(response.error?.description || "Payment failed.");
        } catch (error) {
          console.error("Failed to update payment failure:", error);

          alert(error.message || "Payment failed.");
        } finally {
          setIsProcessing(false);
        }
      });

      // =================================================
      // OPEN RAZORPAY
      // =================================================

      razorpay.open();
    } catch (error) {
      console.error("Unable to start payment:", error);

      alert(error.message || "Unable to start payment. Please try again.");

      setIsProcessing(false);
    }
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <main className="payment-page">
      <div className="payment-card">
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="payment-header">
          <h1>Complete Payment</h1>

          <p>Securely complete your payment for this order.</p>
        </div>

        {/* =================================================
            ORDER
        ================================================= */}

        <div className="payment-order">
          <div className="payment-row">
            <span>Order ID</span>
            <strong>{order.orderId}</strong>
          </div>

          <div className="payment-row">
            <span>Items</span>
            <strong>{order.totalItems || order.items?.length || 0}</strong>
          </div>

          <div className="payment-row">
            <span>Item Total</span>
            <strong>₹{Number(order.itemTotal || 0).toFixed(2)}</strong>
          </div>

          <div className="payment-row">
            <span>Delivery Fee</span>
            <strong>₹{Number(order.deliveryFee || 0).toFixed(2)}</strong>
          </div>

          <div className="payment-total">
            <span>Total Amount</span>

            <strong>₹{Number(order.grandTotal || 0).toFixed(2)}</strong>
          </div>
        </div>

        {/* =================================================
            DELIVERY ADDRESS PREVIEW
        ================================================= */}

        {address && (
          <div className="payment-address">
            <strong>Delivery Address</strong>

            <p>
              {address.fullName}
              <br />
              {address.addressLine1}
              {address.addressLine2 && (
                <>
                  <br />
                  {address.addressLine2}
                </>
              )}
              <br />
              {address.city}, {address.state}
              <br />
              {address.postalCode}, {address.country}
              {address.mobileNumber && (
                <>
                  <br />
                  Mobile: {address.mobileNumber}
                </>
              )}
            </p>
          </div>
        )}

        {/* =================================================
            PAYMENT METHOD
        ================================================= */}

        <div className="payment-method">
          <div className="payment-method-icon">💳</div>

          <div>
            <strong>
              {paymentMethod === "UPI"
                ? "UPI Payment"
                : paymentMethod === "CARD"
                  ? "Credit / Debit Card"
                  : paymentMethod === "NET_BANKING"
                    ? "Net Banking"
                    : "Online Payment"}
            </strong>

            <p>Pay securely using the available online payment options.</p>
          </div>
        </div>

        {/* =================================================
            PAY BUTTON
        ================================================= */}

        <button
          type="button"
          className="pay-now-button"
          onClick={handlePayment}
          disabled={isProcessing}
        >
          {isProcessing
            ? "Processing Payment..."
            : `Pay ₹${Number(order.grandTotal || 0).toFixed(2)}`}
        </button>

        {/* =================================================
            BACK BUTTON
        ================================================= */}

        <button
          type="button"
          className="back-payment-button"
          onClick={() => navigate("/checkout")}
          disabled={isProcessing}
        >
          Back to Checkout
        </button>
      </div>
    </main>
  );
}
