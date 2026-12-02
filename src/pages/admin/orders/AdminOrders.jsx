import { useEffect, useState } from "react";

import {
  Search,
  RefreshCw,
  Eye,
  Package,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  CreditCard,
} from "lucide-react";

import api from "../../../services/api";

import "./AdminOrders.css";

export default function AdminOrders() {

  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [loading, setLoading] = useState(true);

  const [selectedOrder, setSelectedOrder] =
    useState(null);

  // pagination  
const [currentPage, setCurrentPage] = useState(0);
const pageSize = 10;
  // =====================================================
  // LOAD ORDERS
  // =====================================================

  useEffect(() => {
    loadOrders();
  }, []);


  async function loadOrders() {
    try {
        setLoading(true);

        const response = await api.get("/orders");

        setOrders(response.data || []);

    } catch (error) {
        console.error(
            "Failed to load orders:",
            error.response?.data || error
        );

        if (error.response?.status === 401) {
            console.error("Authentication failed. Check access token.");
        }

    } finally {
        setLoading(false);
    }
}

  // =====================================================
  // STATUS ICON
  // =====================================================

  function getStatusIcon(status) {

    switch (status) {

      case "PAYMENT_PENDING":
        return <Clock size={14} />;

      case "PAYMENT_FAILED":
        return <XCircle size={14} />;

      case "CONFIRMED":
        return <CheckCircle size={14} />;

      case "PROCESSING":
        return <Package size={14} />;

      case "OUT_FOR_DELIVERY":
        return <Truck size={14} />;

      case "DELIVERED":
        return <CheckCircle size={14} />;

      case "CANCELLED":
        return <XCircle size={14} />;

      default:
        return <Package size={14} />;
    }
  }


  // =====================================================
  // STATUS CLASS
  // =====================================================

  function getStatusClass(status) {

    switch (status) {

      case "PAYMENT_PENDING":
        return "pending";

      case "PAYMENT_FAILED":
        return "failed";

      case "CONFIRMED":
        return "confirmed";

      case "PROCESSING":
        return "processing";

      case "OUT_FOR_DELIVERY":
        return "delivery";

      case "DELIVERED":
        return "delivered";

      case "CANCELLED":
        return "cancelled";

      default:
        return "";
    }
  }


  // =====================================================
  // FORMAT STATUS
  // =====================================================

  function formatStatus(status) {

    if (!status) {
      return "-";
    }

    return status
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, char =>
        char.toUpperCase()
      );
  }


  // =====================================================
  // FORMAT DATE
  // =====================================================

  function formatDate(date) {

    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  }


  // =====================================================
  // SEARCH + FILTER
  // =====================================================

  const filteredOrders = orders.filter(
    (order) => {

      const searchText =
        `${order.orderId || ""} ${
          order.userId || ""
        }`.toLowerCase();

      const matchesSearch =
        searchText.includes(
          search.toLowerCase()
        );

      const matchesStatus =
        statusFilter === "ALL" ||
        order.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    }
  );




// =====================================================
// CLIENT-SIDE PAGINATION
// =====================================================

// =====================================================
// STATS
// =====================================================

const totalOrders = filteredOrders.length;

const pendingOrders = orders.filter(
    order => order.status === "PAYMENT_PENDING"
).length;

const processingOrders = orders.filter(
    order =>
        order.status === "CONFIRMED" ||
        order.status === "PROCESSING"
).length;

const deliveredOrders = orders.filter(
    order => order.status === "DELIVERED"
).length;
 // =====================================================
// CLIENT-SIDE PAGINATION
// =====================================================


const totalPages = Math.ceil(totalOrders / pageSize);

const startIndex = currentPage * pageSize;

const paginatedOrders = filteredOrders.slice(
    startIndex,
    startIndex + pageSize
);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <div className="admin-orders-loading">

        <RefreshCw size={18} />

        Loading orders...

      </div>

    );

  }


  return (

    <div className="admin-orders">


      {/* =================================================
          HEADER
      ================================================= */}

      <div className="admin-orders-header">

        <div>

          <span className="admin-orders-label">
            ORDER MANAGEMENT
          </span>

          <h1>
            Orders
          </h1>

          <p>
            Manage customer orders and
            delivery status.
          </p>

        </div>


        <button
          type="button"
          className="admin-orders-refresh"
          onClick={loadOrders}
        >

          <RefreshCw size={15} />

          Refresh

        </button>

      </div>


      {/* =================================================
          STATS
      ================================================= */}

      <div className="admin-orders-stats">


        <div className="admin-order-stat">

          <div className="admin-order-stat-icon">
            <Package size={18} />
          </div>

          <div>

            <span>
              Total Orders
            </span>

            <strong>
              {totalOrders}
            </strong>

          </div>

        </div>


        <div className="admin-order-stat">

          <div className="admin-order-stat-icon">
            <Clock size={18} />
          </div>

          <div>

            <span>
              Payment Pending
            </span>

            <strong>
              {pendingOrders}
            </strong>

          </div>

        </div>


        <div className="admin-order-stat">

          <div className="admin-order-stat-icon">
            <Truck size={18} />
          </div>

          <div>

            <span>
              Processing
            </span>

            <strong>
              {processingOrders}
            </strong>

          </div>

        </div>


        <div className="admin-order-stat">

          <div className="admin-order-stat-icon">
            <CheckCircle size={18} />
          </div>

          <div>

            <span>
              Delivered
            </span>

            <strong>
              {deliveredOrders}
            </strong>

          </div>

        </div>

      </div>


      {/* =================================================
          TABLE CARD
      ================================================= */}

      <section className="admin-orders-card">


        {/* TOOLBAR */}

        <div className="admin-orders-toolbar">


          <div>

            <h2>
              All Orders
            </h2>

            <span>
              {filteredOrders.length} orders
            </span>

          </div>


          <div className="admin-orders-controls">


            {/* SEARCH */}

            <div className="admin-orders-search">

              <Search size={15} />

              <input
                type="text"
                placeholder="Search order..."
                value={search}
                onChange={(event) => {
    setSearch(event.target.value);
    setCurrentPage(0);
}}
              />

            </div>


            {/* STATUS */}

            <select
              value={statusFilter}
             onChange={(event) => {
    setStatusFilter(event.target.value);
    setCurrentPage(0);
}}
            >

              <option value="ALL">
                All Status
              </option>

              <option value="PAYMENT_PENDING">
                Payment Pending
              </option>

              <option value="CONFIRMED">
                Confirmed
              </option>

              <option value="PROCESSING">
                Processing
              </option>

              <option value="OUT_FOR_DELIVERY">
                Out For Delivery
              </option>

              <option value="DELIVERED">
                Delivered
              </option>

              <option value="CANCELLED">
                Cancelled
              </option>

            </select>

          </div>

        </div>


        {/* =================================================
            TABLE
        ================================================= */}

        <div className="admin-orders-table-wrapper">

          <table className="admin-orders-table">

            <thead>

              <tr>

                <th>
                  Order
                </th>

                <th>
                  Customer
                </th>

                <th>
                  Amount
                </th>

                <th>
                  Status
                </th>

                <th>
                  Date
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredOrders.length > 0 ? (

                paginatedOrders.map((order) => (

                    <tr
                      key={
                        order.orderId
                      }
                    >

                      {/* ORDER */}

                      <td>

                        <div className="admin-order-id">

                          <div className="admin-order-icon">

                            <Package
                              size={15}
                            />

                          </div>

                          <div>

                            <strong>
                              {order.orderId}
                            </strong>

                            <span>
                              {order.items?.length ||
                                0}{" "}
                              items
                            </span>

                          </div>

                        </div>

                      </td>


                      {/* CUSTOMER */}

                      <td>

                        <span className="admin-order-user">

                          {order.userId ||
                            "Customer"}

                        </span>

                      </td>


                      {/* AMOUNT */}

                      <td>

                        <strong className="admin-order-amount">

                          ₹
                          {Number(
                            order.grandTotal ||
                            0
                          ).toFixed(2)}

                        </strong>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`admin-order-status ${getStatusClass(
                            order.status
                          )}`}
                        >

                          {getStatusIcon(
                            order.status
                          )}

                          {formatStatus(
                            order.status
                          )}

                        </span>

                      </td>


                      {/* DATE */}

                      <td>

                        <span className="admin-order-date">

                          {formatDate(
                            order.createdAt
                          )}

                        </span>

                      </td>


                      {/* ACTION */}

                      <td>

                        <button
                          type="button"
                          className="admin-order-view"
                          onClick={() =>
                            setSelectedOrder(
                              order
                            )
                          }
                        >

                          <Eye size={15} />

                          View

                        </button>

                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="admin-orders-empty"
                  >

                    <Package size={30} />

                    <strong>
                      No orders found
                    </strong>

                    <span>
                      Try changing your
                      search or filter.
                    </span>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>
{/* PAGINATION */}

{totalPages > 1 && (
    <div className="admin-orders-pagination">

        <span className="admin-orders-pagination-info">
            Showing {startIndex + 1}–
            {Math.min(startIndex + pageSize, totalOrders)}
            {" "}of {totalOrders} orders
        </span>

        <div className="admin-orders-pagination-controls">

            <button
                type="button"
                disabled={currentPage === 0}
                onClick={() =>
                    setCurrentPage(prev => prev - 1)
                }
            >
                Previous
            </button>

            {Array.from(
                { length: totalPages },
                (_, index) => index
            ).map(page => (
                <button
                    type="button"
                    key={page}
                    className={
                        currentPage === page
                            ? "active-page"
                            : ""
                    }
                    onClick={() => setCurrentPage(page)}
                >
                    {page + 1}
                </button>
            ))}

            <button
                type="button"
                disabled={currentPage === totalPages - 1}
                onClick={() =>
                    setCurrentPage(prev => prev + 1)
                }
            >
                Next
            </button>

        </div>

    </div>
)}
      </section>


      {/* =================================================
          ORDER DETAILS MODAL
      ================================================= */}

      {selectedOrder && (

        <div
          className="admin-order-modal-overlay"
          onClick={() =>
            setSelectedOrder(null)
          }
        >

          <div
            className="admin-order-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="admin-order-modal-header">

              <div>

                <span>
                  ORDER DETAILS
                </span>

                <h2>
                  {selectedOrder.orderId}
                </h2>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedOrder(null)
                }
              >
                ×
              </button>

            </div>


            {/* CUSTOMER */}

            <div className="admin-order-detail-section">

              <h3>
                Customer
              </h3>

              <p>
                User ID:{" "}
                <strong>
                  {selectedOrder.userId ||
                    "-"}
                </strong>
              </p>

            </div>


            {/* TOTAL */}

            <div className="admin-order-detail-section">

              <h3>
                Payment Summary
              </h3>

              <div className="admin-order-summary">

                <span>
                  Item Total
                </span>

                <strong>
                  ₹
                  {Number(
                    selectedOrder.itemTotal ||
                    0
                  ).toFixed(2)}
                </strong>


                <span>
                  Delivery Fee
                </span>

                <strong>
                  ₹
                  {Number(
                    selectedOrder.deliveryFee ||
                    0
                  ).toFixed(2)}
                </strong>


                <span>
                  Handling Fee
                </span>

                <strong>
                  ₹
                  {Number(
                    selectedOrder.handlingFee ||
                    0
                  ).toFixed(2)}
                </strong>


                <span>
                  Grand Total
                </span>

                <strong>
                  ₹
                  {Number(
                    selectedOrder.grandTotal ||
                    0
                  ).toFixed(2)}
                </strong>

              </div>

            </div>


            {/* ITEMS */}

            <div className="admin-order-detail-section">

              <h3>
                Order Items
              </h3>

              {selectedOrder.items?.map(
                (item, index) => (

                  <div
                    className="admin-order-item"
                    key={index}
                  >

                    <div>

                      <strong>
                        {item.productName ||
                          item.productId ||
                          "Product"}
                      </strong>

                      <span>
                        Qty:{" "}
                        {item.quantity}
                      </span>

                    </div>

                    <strong>
                      ₹
                      {Number(
                        item.subtotal ||
                        0
                      ).toFixed(2)}
                    </strong>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      )}

    </div>

  );
}