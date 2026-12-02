import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCart,
  updateCartQuantity,
  removeFromCart,
} from "../../services/cartService";

import { API_BASE_URL } from "../../config/api";

import "./CartDrawer.css";

export default function CartDrawer({ open, onClose, onCartUpdated }) {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);

  const [loading, setLoading] = useState(false);

  // =====================================================
  // LOAD CART
  // =====================================================

  async function loadCart() {
    try {
      setLoading(true);

      const data = await getCart();

      setCart(data);
    } catch (error) {
      console.error("Cart loading error:", error);
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // LOAD WHEN OPEN
  // =====================================================

  useEffect(() => {
    if (open) {
      loadCart();
    }
  }, [open]);

  // =====================================================
  // UPDATE QUANTITY
  // =====================================================

  async function changeQuantity(productId, quantity) {
    try {
      const updatedCart = await updateCartQuantity(productId, quantity);

      // Update CartDrawer immediately
      setCart(updatedCart);

      // Tell Home.jsx that cart changed
      if (onCartUpdated) {
        onCartUpdated(updatedCart);
      }
    } catch (error) {
      console.error("Quantity update error:", error);

      alert(error.message);
    }
  }

  // =====================================================
  // REMOVE
  // =====================================================

  const handleRemove = async (productId) => {
    try {
      const updatedCart = await removeFromCart(productId);

      setCart(updatedCart);

      if (onCartUpdated) {
        onCartUpdated(updatedCart);
      }
    } catch (error) {
      console.error("Remove item failed:", error);
    }
  };

  // =====================================================
  // CLOSE WHEN ESCAPE PRESSED
  // =====================================================

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && open) {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  // =====================================================
  // OVERLAY
  // =====================================================

  if (!open) {
    return null;
  }

  // =====================================================
  // CART ITEMS
  // =====================================================

  const items = cart?.items || [];

  // =====================================================
  // TOTAL ITEMS
  // =====================================================

  const totalItems = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0,
  );

  // =====================================================
  // TOTAL
  // =====================================================

  const total = items.reduce((sum, item) => {
    const price = Number(item.discountPrice ?? item.price ?? 0);

    return sum + price * Number(item.quantity || 0);
  }, 0);

  // =====================================================
  // TOTAL MRP
  // =====================================================

  const totalMrp = items.reduce((sum, item) => {
    const mrp = Number(item.mrp ?? item.price ?? 0);

    return sum + mrp * Number(item.quantity || 0);
  }, 0);

  // =====================================================
  // TOTAL SAVINGS
  // =====================================================

  const totalSavings = totalMrp - total;

  function handleCheckout() {
    onClose();
    navigate("/checkout");
  }

  // =====================================================
  // IMAGE URL
  // =====================================================

  function getImageUrl(item) {
    if (!item.imageUrl) {
      return "https://placehold.co/100x100";
    }

    if (item.imageUrl.startsWith("http")) {
      return item.imageUrl;
    }

    return `${API_BASE_URL}${item.imageUrl}`;
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      {/* =================================================
                DARK OVERLAY
            ================================================= */}

      <div className="cart-overlay" onClick={onClose} />

      {/* =================================================
                CART DRAWER
            ================================================= */}

      <aside className="cart-drawer" aria-label="Shopping cart">
        {/* =================================================
                    HEADER
                ================================================= */}

        <div className="cart-header">
          <div className="cart-header-left">
            <h2>My Cart</h2>

            <span>
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>

          <button
            className="cart-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        {/* =================================================
                    LOADING
                ================================================= */}

        {loading && (
          <div className="cart-loading">
            <div className="cart-spinner" />

            <span>Loading cart...</span>
          </div>
        )}

        {/* =================================================
                    EMPTY CART
                ================================================= */}

        {!loading && items.length === 0 && (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>

            <h3>Your cart is empty</h3>

            <p>Add products to your cart</p>

            <button onClick={onClose}>Continue Shopping</button>
          </div>
        )}

        {/* =================================================
                    ITEMS
                ================================================= */}

        {!loading && items.length > 0 && (
          <div className="cart-items">
            {items.map((item) => {
              // ---------------------------------
              // IMAGE
              // ---------------------------------

              const imageUrl = getImageUrl(item);

              // ---------------------------------
              // MRP
              // ---------------------------------

              const mrp = Number(item.mrp ?? item.price ?? 0);

              // ---------------------------------
              // SELLING PRICE
              // ---------------------------------

              const price = Number(item.discountPrice ?? item.price ?? 0);

              // ---------------------------------
              // DISCOUNT
              // ---------------------------------

              const discount =
                mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

              // ---------------------------------
              // ITEM TOTAL
              // ---------------------------------

              const itemTotal = price * Number(item.quantity || 0);

              return (
                <div className="cart-item" key={item.productId}>
                  {/* =================================================
                                                PRODUCT IMAGE
                                            ================================================= */}

                  <div className="cart-image-wrapper">
                    {discount > 0 && (
                      <span className="cart-discount-badge">
                        {discount}% OFF
                      </span>
                    )}

                    <img
                      src={imageUrl}
                      alt={item.productName || "Product"}
                      onError={(event) => {
                        event.currentTarget.src =
                          "https://placehold.co/100x100";
                      }}
                    />
                  </div>

                  {/* =================================================
                                                PRODUCT INFORMATION
                                            ================================================= */}

                  <div className="cart-item-info">
                    {/* PRODUCT NAME */}
                    <h3 className="cart-product-name">
                      {item.productName || "Product Name"}
                    </h3>

                    {/* UNIT */}
                    {item.unit && <div className="cart-unit">{item.unit}</div>}

                    {/* PRICE + QUANTITY */}
                    <div className="cart-item-bottom">
                      <div className="cart-price-row">
                        <span className="cart-mrp">₹{mrp.toFixed(0)}</span>

                        <strong className="cart-price">
                          ₹{price.toFixed(0)}
                        </strong>

                        {discount > 0 && (
                          <span className="cart-discount">{discount}% OFF</span>
                        )}
                      </div>

                      <div className="cart-quantity">
                        <button
                          onClick={() => {
                            if (Number(item.quantity) === 1) {
                              handleRemove(item.productId);
                            } else {
                              changeQuantity(
                                item.productId,
                                Number(item.quantity) - 1,
                              );
                            }
                          }}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            changeQuantity(
                              item.productId,
                              Number(item.quantity) + 1,
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* REMOVE */}
                    <button
                      className="remove-item"
                      onClick={() => handleRemove(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* =================================================
                    BILL
                ================================================= */}

        {!loading && items.length > 0 && (
          <div className="cart-footer">
            {/* ITEM TOTAL */}

            <div className="bill-row">
              <span>Item total</span>

              <strong>₹ {totalMrp.toFixed(2)}</strong>
            </div>

            {/* DISCOUNT */}

            {totalSavings > 0 && (
              <div className="bill-row">
                <span>Product discount</span>

                <strong className="saving">- ₹{totalSavings.toFixed(2)}</strong>
              </div>
            )}

            {/* DELIVERY */}

            <div className="bill-row">
              <span>Delivery</span>

              <strong className="free">FREE</strong>
            </div>

            {/* GRAND TOTAL */}

            <div className="bill-total">
              <span>Grand Total</span>

              <strong>₹{total.toFixed(2)}</strong>
            </div>

            {/* SAVINGS MESSAGE */}

            {totalSavings > 0 && (
              <div className="savings-message">
                🎉 You saved ₹{totalSavings.toFixed(0)} on this order
              </div>
            )}

            {/* CHECKOUT */}

            <button className="checkout-button" onClick={handleCheckout}>
              <span>Proceed to Checkout</span>

              <span className="checkout-arrow">→</span>
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
