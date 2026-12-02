import { useEffect, useState } from "react";
import {
  Search,
  Package,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Plus,
  Minus,
} from "lucide-react";

import "./AdminInventory.css";

export default function AdminInventory() {
  const [inventory, setInventory] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // =====================================================
  // TEMPORARY INVENTORY DATA
  // Replace with backend API later
  // =====================================================

  useEffect(() => {
    loadInventory();
  }, []);

  function loadInventory() {
    setLoading(true);

    // Temporary data
    setTimeout(() => {
      setInventory([
        {
          inventoryId: "INV-001",
          productId: "PRD-001",
          productName: "Fortune Sunflower Oil",
          category: "Cooking Oil",
          quantity: 45,
          reservedQuantity: 5,
          lowStockLimit: 10,
          status: "IN_STOCK",
        },
        {
          inventoryId: "INV-002",
          productId: "PRD-002",
          productName: "Tata Salt",
          category: "Grocery",
          quantity: 8,
          reservedQuantity: 2,
          lowStockLimit: 10,
          status: "LOW_STOCK",
        },
        {
          inventoryId: "INV-003",
          productId: "PRD-003",
          productName: "Aashirvaad Atta",
          category: "Flour",
          quantity: 0,
          reservedQuantity: 0,
          lowStockLimit: 10,
          status: "OUT_OF_STOCK",
        },
        {
          inventoryId: "INV-004",
          productId: "PRD-004",
          productName: "India Gate Basmati Rice",
          category: "Rice",
          quantity: 28,
          reservedQuantity: 4,
          lowStockLimit: 10,
          status: "IN_STOCK",
        },
      ]);

      setLoading(false);
    }, 500);
  }

  // =====================================================
  // UPDATE QUANTITY
  // =====================================================

  function updateQuantity(inventoryId, change) {
    setInventory((previous) =>
      previous.map((item) => {
        if (item.inventoryId !== inventoryId) {
          return item;
        }

        const newQuantity = Math.max(
          0,
          item.quantity + change
        );

        return {
          ...item,
          quantity: newQuantity,
          status:
            newQuantity === 0
              ? "OUT_OF_STOCK"
              : newQuantity <= item.lowStockLimit
              ? "LOW_STOCK"
              : "IN_STOCK",
        };
      })
    );
  }

  // =====================================================
  // FILTER
  // =====================================================

  const filteredInventory = inventory.filter((item) =>
    `${item.productName} ${item.category} ${item.productId}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // =====================================================
  // STATISTICS
  // =====================================================

  const totalProducts = inventory.length;

  const lowStockProducts = inventory.filter(
    (item) => item.status === "LOW_STOCK"
  ).length;

  const outOfStockProducts = inventory.filter(
    (item) => item.status === "OUT_OF_STOCK"
  ).length;

  const totalUnits = inventory.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // =====================================================
  // STATUS
  // =====================================================

  function getStatus(status) {
    if (status === "OUT_OF_STOCK") {
      return (
        <span className="inventory-status out">
          <XCircle size={13} />
          Out of Stock
        </span>
      );
    }

    if (status === "LOW_STOCK") {
      return (
        <span className="inventory-status low">
          <AlertTriangle size={13} />
          Low Stock
        </span>
      );
    }

    return (
      <span className="inventory-status available">
        <CheckCircle size={13} />
        In Stock
      </span>
    );
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-inventory-loading">
        <RefreshCw size={18} className="inventory-loading-icon" />
        Loading inventory...
      </div>
    );
  }

  return (
    <div className="admin-inventory-page">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="admin-inventory-header">

        <div>
          <span className="admin-page-label">
            INVENTORY MANAGEMENT
          </span>

          <h1>Inventory</h1>

          <p>
            Monitor stock levels and manage product inventory.
          </p>
        </div>

        <button
          type="button"
          className="inventory-refresh-button"
          onClick={loadInventory}
        >
          <RefreshCw size={15} />
          Refresh
        </button>

      </div>


      {/* =================================================
          STATISTICS
      ================================================= */}

      <div className="inventory-stats">

        <div className="inventory-stat-card">

          <div className="inventory-stat-icon products">
            <Package size={19} />
          </div>

          <div>
            <span>Total Products</span>
            <strong>{totalProducts}</strong>
          </div>

        </div>


        <div className="inventory-stat-card">

          <div className="inventory-stat-icon units">
            <Package size={19} />
          </div>

          <div>
            <span>Total Units</span>
            <strong>{totalUnits}</strong>
          </div>

        </div>


        <div className="inventory-stat-card warning">

          <div className="inventory-stat-icon low">
            <AlertTriangle size={19} />
          </div>

          <div>
            <span>Low Stock</span>
            <strong>{lowStockProducts}</strong>
          </div>

        </div>


        <div className="inventory-stat-card danger">

          <div className="inventory-stat-icon out">
            <XCircle size={19} />
          </div>

          <div>
            <span>Out of Stock</span>
            <strong>{outOfStockProducts}</strong>
          </div>

        </div>

      </div>


      {/* =================================================
          INVENTORY CARD
      ================================================= */}

      <section className="inventory-table-card">

        {/* TABLE HEADER */}

        <div className="inventory-table-header">

          <div>
            <h2>Product Stock</h2>

            <span>
              {filteredInventory.length} products
            </span>
          </div>


          <div className="inventory-search">

            <Search size={16} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

        </div>


        {/* TABLE */}

        <div className="inventory-table-wrapper">

          <table className="inventory-table">

            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>Status</th>
                <th>Manage</th>
              </tr>
            </thead>

            <tbody>

              {filteredInventory.map((item) => {

                const available =
                  item.quantity - item.reservedQuantity;

                return (
                  <tr key={item.inventoryId}>

                    {/* PRODUCT */}

                    <td>

                      <div className="inventory-product">

                        <div className="inventory-product-icon">
                          <Package size={17} />
                        </div>

                        <div>

                          <strong>
                            {item.productName}
                          </strong>

                          <span>
                            {item.productId}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* CATEGORY */}

                    <td>
                      <span className="inventory-category">
                        {item.category}
                      </span>
                    </td>


                    {/* STOCK */}

                    <td>
                      <strong className="stock-number">
                        {item.quantity}
                      </strong>
                    </td>


                    {/* RESERVED */}

                    <td>
                      <span className="reserved-number">
                        {item.reservedQuantity}
                      </span>
                    </td>


                    {/* AVAILABLE */}

                    <td>
                      <strong
                        className={
                          available <= 0
                            ? "available-number danger"
                            : "available-number"
                        }
                      >
                        {available}
                      </strong>
                    </td>


                    {/* STATUS */}

                    <td>
                      {getStatus(item.status)}
                    </td>


                    {/* MANAGE */}

                    <td>

                      <div className="inventory-quantity-control">

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.inventoryId,
                              -1
                            )
                          }
                          disabled={item.quantity <= 0}
                        >
                          <Minus size={14} />
                        </button>

                        <span>
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.inventoryId,
                              1
                            )
                          }
                        >
                          <Plus size={14} />
                        </button>

                      </div>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>


          {/* EMPTY */}

          {!filteredInventory.length && (
            <div className="inventory-empty">

              <Package size={30} />

              <h3>No inventory found</h3>

              <p>
                Try searching for another product.
              </p>

            </div>
          )}

        </div>

      </section>

    </div>
  );
}