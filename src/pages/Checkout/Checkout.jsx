import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../../components/Header/Header";

import { clearCart } from "../../services/cartService";
import { createOrder } from "../../services/orderService";

import useCheckoutCart from "./hooks/useCheckoutCart";
import useCustomer from "./hooks/useCustomer";
import useCheckoutAddress from "./hooks/useCheckoutAddress";

import CheckoutBreadcrumb from "./components/CheckoutBreadcrumb";
import DeliveryAddress from "./components/DeliveryAddress";
import PaymentMethod from "./components/PaymentMethod";
import OrderSummary from "./components/OrderSummary";
import AddressModal from "./components/AddressModal";

import "./Checkout.css";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [placingOrder, setPlacingOrder] = useState(false);

  // Cart
  const {
    cartItems,
    subtotal,
    deliveryFee,
    total,
    loading: cartLoading,
  } = useCheckoutCart();

  // Customer
  const {
    customer,
    loading: customerLoading,
  } = useCustomer();

  // Address
  const {
    addresses,
    address,

    addressSaved,

    showAddressForm,
    showAddressModal,

    loading: addressLoading,

    setShowAddressForm,
    setShowAddressModal,

    handleAddressChange,
    handleSaveAddress,
    handleSelectAddress,
    handleEditAddress,
    handleRemoveAddress,
    handleCancelAddressForm,
    handleAddAddress,
  } = useCheckoutAddress();

  async function handlePlaceOrder() {
    if (placingOrder) {
      return;
    }

    if (!addressSaved) {
      alert("Please add a delivery address.");
      return;
    }

    if (!cartItems.length) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setPlacingOrder(true);

      const orderData = {
        address,
        paymentMethod,
        items: cartItems,
        subtotal,
        deliveryFee,
        total,
      };

      console.log("Order details:", orderData);

      const order = await createOrder(orderData);

      console.log("Order Created:", order);

      // Online payment
      if (paymentMethod !== "COD") {
        navigate("/payment", {
          state: {
            order,
            address,
            paymentMethod,
          },
        });

        return;
      }

      // COD
      await clearCart();

      sessionStorage.removeItem("checkoutAddress");

      alert("Order placed successfully.");

      navigate("/orders", {
        state: {
          order,
          address,
        },
      });
    } catch (error) {
      console.error("Failed to place order:", error);

      alert(
        error.message ||
          "Unable to place order. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  }

  // Loading
  if (
    cartLoading ||
    addressLoading ||
    customerLoading
  ) {
    return (
      <>
        <Header />

        <div className="checkout-loading">
          Loading checkout...
        </div>
      </>
    );
  }

  // Empty cart
  if (!cartItems.length) {
    return (
      <>
        <Header />

        <main className="checkout-page">
          <div className="checkout-empty">
            <div className="checkout-empty-icon">
              🛒
            </div>

            <h2>Your cart is empty</h2>

            <p>
              Add some products before proceeding to
              checkout.
            </p>

            <button
              type="button"
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="checkout-page">
        <CheckoutBreadcrumb />

        <div className="checkout-title">
          <h1>Checkout</h1>

          <p>
            Complete your details to place your order.
          </p>
        </div>

        <div className="checkout-layout">

          {/* Left */}
          <section className="checkout-main">
            <DeliveryAddress
              address={address}
              addresses={addresses}
              showAddressForm={showAddressForm}
              addressSaved={addressSaved}
              showAddressModal={showAddressModal}
              onShowAddressModal={() =>
                setShowAddressModal(true)
              }
              onCloseAddressModal={() =>
                setShowAddressModal(false)
              }
              onSelectAddress={handleSelectAddress}
              onAddressChange={handleAddressChange}
              onSaveAddress={handleSaveAddress}
              onEditAddress={handleEditAddress}
              onRemoveAddress={handleRemoveAddress}
              onShowForm={() =>
                setShowAddressForm(true)
              }
              onCancel={handleCancelAddressForm}
            />

            <PaymentMethod
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
            />
          </section>

          {/* Right */}
          <section className="checkout-right">
            <OrderSummary
              cartItems={cartItems}
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              total={total}
              paymentMethod={paymentMethod}
              placingOrder={placingOrder}
              onPlaceOrder={handlePlaceOrder}
            />
          </section>
        </div>

        <AddressModal
          open={showAddressModal}
          addresses={addresses}
          selectedAddress={address}
          onClose={() =>
            setShowAddressModal(false)
          }
          onSelectAddress={handleSelectAddress}
          onAddAddress={handleAddAddress}
        />
      </main>
    </>
  );
}