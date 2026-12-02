import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import Header from "../../components/Header/Header";

import {
  cancelOrder,
  getUserOrders,
} from "../../services/customerOrderService";

import { getImageUrl } from "../../config/api";

import { downloadInvoice } from "../../services/invoiceService";

import {
  Package,
  Check,
  Truck,
  Clock3,
  CircleX,
  ArrowRight,
  CalendarDays,
  ShoppingBag,
  CreditCard,
  Eye,
  MapPin,
  FileText,
} from "lucide-react";

import "./Orders.css";

export default function Orders() {
  const location = useLocation();

  // =====================================================
  // STATE
  // =====================================================

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [cancellingOrderId, setCancellingOrderId] = useState(null);

  const [downloadingInvoiceId, setDownloadingInvoiceId] = useState(null);

  // =====================================================
  // LOAD ORDERS
  // =====================================================

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      setLoading(true);
      setLoadError("");

      const data = await getUserOrders();

      const newOrder = location.state?.order;

      const navigationAddress =
        location.state?.address || location.state?.order?.address;

      const loadedOrders = data.map((order) =>
        normalizeOrder(order, navigationAddress),
      );

      if (
        newOrder &&
        !loadedOrders.some(
          (order) => order.orderId === (newOrder.orderId || newOrder.id),
        )
      ) {
        loadedOrders.unshift(normalizeOrder(newOrder, navigationAddress));
      }

      setOrders(loadedOrders);
    } catch (error) {
      console.error("Failed to load orders:", error);

      setLoadError(error.message || "Unable to load your orders.");
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // NORMALIZE ORDER
  // =====================================================

  function normalizeOrder(order, fallbackAddress) {
    const items = order.items || order.orderItems || [];

    const address = order.address ||
      order.deliveryAddress ||
      order.shippingAddress || {
        fullName: order.fullName,
        mobileNumber: order.mobileNumber,
        addressLine1: order.addressLine1,
        addressLine2: order.addressLine2,
        city: order.city,
        state: order.state,
        postalCode: order.postalCode,
        country: order.country,
      };

    const hasAddress = address && Object.values(address).some(Boolean);

    return {
      ...order,

      orderId: order.orderId || order.id,

      date: order.date || order.createdAt,

      items,

      itemCount: order.itemCount || items.length,

      amount: Number(
        order.amount ??
          order.total ??
          order.totalAmount ??
          order.grandTotal ??
          0,
      ),

      payment:
        order.payment ||
        order.paymentStatus ||
        order.paymentMethod ||
        "Pending",

      status: order.status || "PAYMENT_PENDING",

      address: hasAddress ? address : fallbackAddress,
    };
  }

  // =====================================================
  // CAN CANCEL ORDER
  // =====================================================

  const canCancelOrder = (status) =>
    [
      "PAYMENT_PENDING",
      "CONFIRMED",
      "PROCESSING",
      "PENDING",
      "Pending",
      "Processing",
    ].includes(String(status));

  // =====================================================
  // ACTIVE ORDER
  // =====================================================

  const isActiveOrder = (status) =>
    ![
      "DELIVERED",
      "CANCELLED",
      "PAYMENT_FAILED",
      "Delivered",
      "Cancelled",
    ].includes(String(status));

  // =====================================================
  // FORMAT STATUS
  // =====================================================

  function formatStatus(status) {
    return String(status || "Pending")
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (character) => character.toUpperCase());
  }

  // =====================================================
  // ORDER ITEMS
  // =====================================================

  function getOrderItems(order) {
    return Array.isArray(order.items) ? order.items : [];
  }

  // =====================================================
  // ITEM IMAGE
  // =====================================================

  function getItemImage(item) {
    return (
      getImageUrl(item.imageUrl || item.productImage || item.image) ||
      "https://placehold.co/64x64/eaf7ea/238823?text=Item"
    );
  }

  // =====================================================
  // ADDRESS TEXT
  // =====================================================

  function getAddressText(address) {
    if (!address) {
      return "Delivery address unavailable";
    }

    if (typeof address === "string") {
      return address;
    }

    if (address.address) {
      return getAddressText(address.address);
    }

    if (address.fullAddress || address.formattedAddress) {
      return address.fullAddress || address.formattedAddress;
    }

    return (
      [
        address.fullName,

        address.addressLine1 ||
          address.addressLine ||
          address.line1 ||
          address.street,

        address.addressLine2 || address.line2,

        address.city || address.town,

        address.state || address.province,

        address.postalCode || address.zipCode || address.pincode,
      ]
        .filter(Boolean)
        .join(", ") || "Delivery address unavailable"
    );
  }

  // =====================================================
  // CANCEL ORDER
  // =====================================================

  async function handleCancelOrder(order) {
    if (!canCancelOrder(order.status) || cancellingOrderId) {
      return;
    }

    const confirmed = window.confirm(
      `Cancel order ${order.orderId}? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingOrderId(order.orderId);

      const cancelledOrder = await cancelOrder(order.orderId);

      setOrders((previous) =>
        previous.map((item) =>
          item.orderId === order.orderId
            ? {
                ...item,
                ...cancelledOrder,
                status: cancelledOrder.status || "Cancelled",
              }
            : item,
        ),
      );
    } catch (error) {
      console.error("Failed to cancel order:", error);

      alert(error.message || "Unable to cancel order.");
    } finally {
      setCancellingOrderId(null);
    }
  }

  // =====================================================
  // DOWNLOAD INVOICE
  // =====================================================

  const handleDownloadInvoice = async (orderId) => {
    if (downloadingInvoiceId) {
      return;
    }

    try {
      setDownloadingInvoiceId(orderId);

      await downloadInvoice(orderId);
    } catch (error) {
      console.error("Invoice download failed:", error);

      alert(error.message || "Unable to download invoice. Please try again.");
    } finally {
      setDownloadingInvoiceId(null);
    }
  };

  // =====================================================
  // CURRENT ORDER
  // =====================================================

  const currentOrder = orders.find((order) => isActiveOrder(order.status));

  // =====================================================
  // ORDER HISTORY
  // =====================================================

  const orderHistory = orders.filter(
    (order) => order.orderId !== currentOrder?.orderId,
  );

  // =====================================================
  // STATUS CLASS
  // =====================================================

  const getStatusClass = (status) => {
    switch (String(status)) {
      case "DELIVERED":
      case "Delivered":
        return "status-delivered";

      case "OUT_FOR_DELIVERY":
      case "Out for Delivery":
        return "status-out";

      case "PROCESSING":
      case "CONFIRMED":
      case "PAYMENT_PENDING":
      case "Processing":
        return "status-processing";

      case "CANCELLED":
      case "PAYMENT_FAILED":
      case "Cancelled":
        return "status-cancelled";

      default:
        return "";
    }
  };

  // =====================================================
  // STATUS ICON
  // =====================================================

  const getStatusIcon = (status, size = 14) => {
    switch (String(status)) {
      case "DELIVERED":
      case "Delivered":
        return <Check size={size} strokeWidth={2.2} />;

      case "OUT_FOR_DELIVERY":
      case "Out for Delivery":
        return <Truck size={size} strokeWidth={2} />;

      case "PROCESSING":
      case "CONFIRMED":
      case "PAYMENT_PENDING":
      case "Processing":
        return <Clock3 size={size} strokeWidth={2} />;

      case "CANCELLED":
      case "PAYMENT_FAILED":
      case "Cancelled":
        return <CircleX size={size} strokeWidth={2} />;

      default:
        return <Package size={size} strokeWidth={2} />;
    }
  };

  // =====================================================
  // PROGRESS STEPS
  // =====================================================

  const progressSteps = [
    "PLACED",
    "CONFIRMED",
    "PROCESSING",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
  ];

  // =====================================================
  // PROGRESS CLASS
  // =====================================================

  function getProgressClass(status, step) {
    const progressStatus =
      String(status) === "PAYMENT_PENDING" ? "PLACED" : String(status);

    const currentIndex = progressSteps.indexOf(progressStatus);

    const stepIndex = progressSteps.indexOf(step);

    if (String(status) === "CANCELLED" || String(status) === "PAYMENT_FAILED") {
      return "cancelled";
    }

    if (currentIndex >= stepIndex) {
      return "completed";
    }

    return "";
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <>
        <Header />

        <main className="orders-page orders-loading">
          Loading your orders...
        </main>
      </>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (loadError) {
    return (
      <>
        <Header />

        <main className="orders-page orders-error">
          <h1>Unable to load orders</h1>

          <p>{loadError}</p>

          <button type="button" onClick={loadOrders}>
            Try Again
          </button>
        </main>
      </>
    );
  }

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <div className="orders-layout">
      {/* =================================================
          HEADER
      ================================================= */}

      <Header />

      {/* =================================================
          PAGE
      ================================================= */}

      <main className="orders-page">
        {/* =================================================
            PAGE TITLE
        ================================================= */}

        <div className="orders-title">
          <div className="orders-title-left">
            <div className="orders-title-icon">
              <Package size={21} strokeWidth={1.8} />
            </div>

            <div>
              <h1>My Orders</h1>

              <p>Track and manage your FreshBasket orders</p>
            </div>
          </div>

          <span className="order-count">
            <ShoppingBag size={14} strokeWidth={2} />
            {orders.length} Orders
          </span>
        </div>

        {/* =================================================
            CURRENT ORDER
        ================================================= */}

        {currentOrder && (
          <section className="current-order-section">
            {/* CURRENT ORDER LABEL */}

            <div className="current-order-label">
              <span className="live-dot"></span>

              <Truck size={16} strokeWidth={2} />

              <span>Current Order</span>
            </div>

            {/* CURRENT ORDER CARD */}

            <div className="current-order-card">
              {/* =================================================
                  TOP
              ================================================= */}

              <div className="current-order-top">
                {/* ORDER ID */}

                <div className="current-order-info">
                  <div className="order-icon-box">
                    <Package size={20} strokeWidth={1.8} />
                  </div>

                  <div>
                    <span className="small-label">Order ID</span>

                    <strong className="current-order-id">
                      {currentOrder.orderId}
                    </strong>
                  </div>
                </div>

                {/* AMOUNT */}

                <div className="current-order-amount">
                  <span className="small-label">Total Amount</span>

                  <strong>
                    ₹{currentOrder.amount.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              {/* =================================================
                  STATUS
              ================================================= */}

              <div className="current-status-row">
                <span
                  className={`current-status ${getStatusClass(
                    currentOrder.status,
                  )}`}
                >
                  <span className="status-icon">
                    {getStatusIcon(currentOrder.status, 14)}
                  </span>

                  {formatStatus(currentOrder.status)}
                </span>

                <span className="estimated-text">
                  <Clock3 size={14} strokeWidth={1.8} />

                  {currentOrder.status === "OUT_FOR_DELIVERY"
                    ? "Expected delivery soon"
                    : "Your order is being prepared"}
                </span>
              </div>

              {/* =================================================
                  ORDER PROGRESS
              ================================================= */}

              <div className="order-progress">
                {progressSteps.map((step, index) => (
                  <span key={step} className="progress-group">
                    <div
                      className={`progress-step ${getProgressClass(
                        currentOrder.status,
                        step,
                      )}`}
                    >
                      <div className="progress-circle">
                        {getProgressClass(currentOrder.status, step) ===
                        "completed" ? (
                          <Check size={14} strokeWidth={2.5} />
                        ) : (
                          <span className="progress-number">{index + 1}</span>
                        )}
                      </div>

                      <span>{formatStatus(step)}</span>
                    </div>

                    {index < progressSteps.length - 1 && (
                      <div
                        className={`progress-line ${
                          getProgressClass(
                            currentOrder.status,
                            progressSteps[index + 1],
                          ) === "completed"
                            ? "completed-line"
                            : ""
                        }`}
                      ></div>
                    )}
                  </span>
                ))}
              </div>

              {/* =================================================
                  ORDER DETAILS
              ================================================= */}

              <div className="current-order-details">
                <div className="current-order-address">
                  <MapPin size={15} />

                  <span>{getAddressText(currentOrder.address)}</span>
                </div>

                <div className="current-order-thumbnails">
                  {getOrderItems(currentOrder)
                    .slice(0, 4)
                    .map((item) => (
                      <img
                        key={item.productId || item.id || item.productName}
                        src={getItemImage(item)}
                        alt={item.productName || item.name || "Product"}
                      />
                    ))}
                </div>
              </div>

              {/* =================================================
                  FOOTER
              ================================================= */}

              <div className="current-order-footer">
                <div className="current-order-items">
                  <ShoppingBag size={15} strokeWidth={1.8} />

                  <span>{currentOrder.itemCount} items</span>
                </div>

                <button type="button" className="current-track-btn">
                  <MapPin size={15} strokeWidth={1.8} />

                  <span>Track Order</span>

                  <ArrowRight size={15} strokeWidth={1.8} />
                </button>

                {canCancelOrder(currentOrder.status) && (
                  <button
                    type="button"
                    className="cancel-order-btn"
                    onClick={() => handleCancelOrder(currentOrder)}
                    disabled={cancellingOrderId === currentOrder.orderId}
                  >
                    {cancellingOrderId === currentOrder.orderId
                      ? "Cancelling..."
                      : "Cancel Order"}
                  </button>
                )}

                {/* =================================================
                    CURRENT ORDER INVOICE
                ================================================= */}

                <button
                  type="button"
                  className="invoice-button"
                  onClick={() => handleDownloadInvoice(currentOrder.orderId)}
                  disabled={downloadingInvoiceId === currentOrder.orderId}
                >
                  <FileText size={15} strokeWidth={1.8} />

                  <span>
                    {downloadingInvoiceId === currentOrder.orderId
                      ? "Downloading..."
                      : "Invoice"}
                  </span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* =================================================
            ORDER HISTORY
        ================================================= */}

        <section className="history-section">
          {/* HEADER */}

          <div className="history-header">
            <div>
              <h2>Order History</h2>

              <p>Your previous orders</p>
            </div>
          </div>

          {/* =================================================
              TABLE CARD
          ================================================= */}

          <div className="orders-card">
            <div className="table-scroll">
              <table className="orders-table">
                {/* =================================================
                    TABLE HEADER
                ================================================= */}

                <thead>
                  <tr>
                    <th>
                      <span className="table-heading">
                        <Package size={13} />
                        Order
                      </span>
                    </th>

                    <th>
                      <span className="table-heading">
                        <CalendarDays size={13} />
                        Date
                      </span>
                    </th>

                    <th>
                      <span className="table-heading">
                        <ShoppingBag size={13} />
                        Items
                      </span>
                    </th>

                    <th>Amount</th>

                    <th>
                      <span className="table-heading">
                        <CreditCard size={13} />
                        Payment
                      </span>
                    </th>

                    <th>Status</th>

                    <th>Actions</th>
                  </tr>
                </thead>

                {/* =================================================
                    TABLE BODY
                ================================================= */}

                <tbody>
                  {orderHistory.map((order) => (
                    <tr key={order.orderId}>
                      {/* ORDER */}

                      <td>
                        <span className="order-id">{order.orderId}</span>
                      </td>

                      {/* DATE */}

                      <td>
                        {order.date
                          ? new Date(order.date).toLocaleDateString("en-IN")
                          : "-"}
                      </td>

                      {/* ITEMS */}

                      <td>
                        <span className="table-item-count">
                          <ShoppingBag size={13} strokeWidth={1.8} />
                          {order.itemCount} items
                        </span>
                      </td>

                      {/* AMOUNT */}

                      <td>
                        <strong className="amount">
                          ₹{order.amount.toLocaleString("en-IN")}
                        </strong>
                      </td>

                      {/* PAYMENT */}

                      <td>
                        <span
                          className={
                            !["FAILED", "PAYMENT_FAILED", "Failed"].includes(
                              order.payment,
                            )
                              ? "payment-paid"
                              : "payment-failed"
                          }
                        >
                          {order.payment === "Paid" ? (
                            <Check size={13} strokeWidth={2.3} />
                          ) : (
                            <CircleX size={13} strokeWidth={2} />
                          )}

                          {formatStatus(order.payment)}
                        </span>
                      </td>

                      {/* STATUS */}

                      <td>
                        <span
                          className={`order-status ${getStatusClass(
                            order.status,
                          )}`}
                        >
                          <span className="status-icon">
                            {getStatusIcon(order.status, 13)}
                          </span>

                          {formatStatus(order.status)}
                        </span>
                      </td>

                      {/* =================================================
                            ACTIONS
                        ================================================= */}

                      <td>
                        <div className="order-actions">
                          {/* VIEW */}

                          <button type="button" className="track-button">
                            <Eye size={14} strokeWidth={1.8} />

                            <span>View</span>
                          </button>

                          {/* =================================================
                                DOWNLOAD INVOICE
                            ================================================= */}

                          <button
                            type="button"
                            className="invoice-button"
                            onClick={() => handleDownloadInvoice(order.orderId)}
                            disabled={downloadingInvoiceId === order.orderId}
                          >
                            <FileText size={14} strokeWidth={1.8} />

                            <span>
                              {downloadingInvoiceId === order.orderId
                                ? "Downloading..."
                                : "Invoice"}
                            </span>
                          </button>

                          {/* CANCEL */}

                          {canCancelOrder(order.status) && (
                            <button
                              type="button"
                              className="cancel-order-btn"
                              onClick={() => handleCancelOrder(order)}
                              disabled={cancellingOrderId === order.orderId}
                            >
                              {cancellingOrderId === order.orderId
                                ? "Cancelling..."
                                : "Cancel"}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {/* =================================================
                      NO HISTORY
                  ================================================= */}

                  {orderHistory.length === 0 && (
                    <tr>
                      <td colSpan="7" className="no-orders">
                        <Package size={28} />

                        <span>No previous orders found.</span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
