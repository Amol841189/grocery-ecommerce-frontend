import React from "react";

export default function OrderSummary({
  cartItems,
  subtotal,
  deliveryFee,
  total,
  paymentMethod,
  placingOrder,
  onPlaceOrder,
}) {
  return (
    <div className="order-summary">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="order-summary-header">
        <h2>Order Summary</h2>

        <span>
          {cartItems.length} item
          {cartItems.length !== 1 ? "s" : ""}
        </span>
      </div>


      {/* =================================================
          ITEMS
      ================================================= */}

      <div className="order-summary-items">

        {cartItems.map((item) => (
          <div
            className="order-summary-item"
            key={item.productId}
          >
            <div className="order-summary-item-info">

              <span className="order-summary-item-name">
                {item.productName}
              </span>

              <span className="order-summary-item-quantity">
                Qty: {item.quantity}
              </span>

            </div>

            <strong className="order-summary-item-price">
              ₹
              {(
                Number(item.price || 0) *
                Number(item.quantity || 0)
              ).toFixed(2)}
            </strong>

          </div>
        ))}

      </div>


      {/* =================================================
          PRICE
      ================================================= */}

      <div className="order-summary-prices">

        <div className="order-summary-row">
          <span>Subtotal</span>

          <strong>
            ₹{subtotal.toFixed(2)}
          </strong>
        </div>

        <div className="order-summary-row">
          <span>Delivery</span>

          <strong>
            {deliveryFee === 0
              ? "FREE"
              : `₹${deliveryFee.toFixed(2)}`}
          </strong>
        </div>

      </div>


      {/* =================================================
          TOTAL
      ================================================= */}

      <div className="order-summary-total">

        <span>Total</span>

        <strong>
          ₹{total.toFixed(2)}
        </strong>

      </div>


      {/* =================================================
          ORDER ACTION
      ================================================= */}

      <div className="order-summary-payment">

        <div className="checkout-payment-action">

          <button
            type="button"
            className="place-order-button"
            onClick={onPlaceOrder}
            disabled={placingOrder}
          >
            {placingOrder
              ? "Placing Order..."
              : paymentMethod === "COD"
                ? "Place Order"
                : "Continue to Payment"}
          </button>

        </div>

      </div>

    </div>
  );
}