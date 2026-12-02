import {
  Package,
  ShoppingCart,
  IndianRupee,
  AlertTriangle,
  Users,
  TrendingUp,
} from "lucide-react";

import "./Dashboard.css";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Products",
      value: "128",
      description: "Active products",
      icon: Package,
    },
    {
      title: "Total Orders",
      value: "342",
      description: "Orders received",
      icon: ShoppingCart,
    },
    {
      title: "Total Sales",
      value: "₹84,520",
      description: "This month",
      icon: IndianRupee,
    },
    {
      title: "Low Stock",
      value: "12",
      description: "Products need attention",
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="dashboard-page-header">
        <div>
          <h2>Dashboard</h2>

          <p>
            Overview of your FreshBasket store.
          </p>
        </div>
      </div>


      {/* =================================================
          STATS
      ================================================= */}

      <section className="dashboard-stats">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (
            <div
              className="dashboard-stat-card"
              key={stat.title}
            >

              <div className="dashboard-stat-top">

                <div className="dashboard-stat-icon">
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                  />
                </div>

                <TrendingUp
                  className="dashboard-stat-trend"
                  size={16}
                />

              </div>

              <div className="dashboard-stat-value">
                {stat.value}
              </div>

              <div className="dashboard-stat-title">
                {stat.title}
              </div>

              <div className="dashboard-stat-description">
                {stat.description}
              </div>

            </div>
          );

        })}

      </section>


      {/* =================================================
          BOTTOM GRID
      ================================================= */}

      <section className="dashboard-bottom-grid">

        {/* =================================================
            RECENT ORDERS
        ================================================= */}

        <div className="dashboard-card">

          <div className="dashboard-card-header">

            <div>
              <h3>Recent Orders</h3>

              <p>
                Latest customer orders
              </p>
            </div>

            <button type="button">
              View All
            </button>

          </div>


          <div className="dashboard-orders">

            <div className="dashboard-order-row">

              <div className="dashboard-order-info">

                <strong>
                  ORD-1001
                </strong>

                <span>
                  Amol • 3 items
                </span>

              </div>

              <div>
                <strong>
                  ₹840
                </strong>

                <span className="order-status delivered">
                  Delivered
                </span>
              </div>

            </div>


            <div className="dashboard-order-row">

              <div className="dashboard-order-info">

                <strong>
                  ORD-1002
                </strong>

                <span>
                  Rahul • 5 items
                </span>

              </div>

              <div>
                <strong>
                  ₹1,240
                </strong>

                <span className="order-status processing">
                  Processing
                </span>
              </div>

            </div>


            <div className="dashboard-order-row">

              <div className="dashboard-order-info">

                <strong>
                  ORD-1003
                </strong>

                <span>
                  Priya • 2 items
                </span>

              </div>

              <div>
                <strong>
                  ₹560
                </strong>

                <span className="order-status pending">
                  Pending
                </span>
              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            LOW STOCK
        ================================================= */}

        <div className="dashboard-card">

          <div className="dashboard-card-header">

            <div>
              <h3>Low Stock</h3>

              <p>
                Products requiring attention
              </p>
            </div>

            <Package size={18} />

          </div>


          <div className="low-stock-list">

            <div className="low-stock-item">

              <div>
                <strong>
                  Fortune Rice
                </strong>

                <span>
                  Grocery
                </span>
              </div>

              <b>
                3 left
              </b>

            </div>


            <div className="low-stock-item">

              <div>
                <strong>
                  Amul Milk
                </strong>

                <span>
                  Dairy
                </span>
              </div>

              <b>
                5 left
              </b>

            </div>


            <div className="low-stock-item">

              <div>
                <strong>
                  Tata Salt
                </strong>

                <span>
                  Grocery
                </span>
              </div>

              <b>
                7 left
              </b>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          CUSTOMERS
      ================================================= */}

      <section className="dashboard-card dashboard-customers">

        <div className="dashboard-customer-icon">
          <Users size={20} />
        </div>

        <div>
          <h3>Customers</h3>

          <p>
            Total registered customers
          </p>
        </div>

        <strong>
          256
        </strong>

      </section>

    </div>
  );
}