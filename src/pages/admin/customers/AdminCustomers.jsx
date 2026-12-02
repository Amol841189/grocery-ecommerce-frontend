import { useEffect, useState } from "react";

import {
  Search,
  Users,
  UserRound,
  Mail,
  Phone,
  ShoppingBag,
  Eye,
  MoreHorizontal,
} from "lucide-react";

import { getAllUsers } from "../../../services/userService";

import "./AdminCustomers.css";

export default function AdminCustomers() {

  // =====================================================
  // STATE
  // =====================================================

  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");


  // =====================================================
  // LOAD CUSTOMERS
  // =====================================================

  useEffect(() => {
    loadCustomers();
  }, []);


  async function loadCustomers() {

    try {

      setLoading(true);

      setError("");

      const data = await getAllUsers();

      console.log("Customers from backend:", data);

      setCustomers(data);

    } catch (error) {

      console.error("Failed to load customers:", error);

      setError(
        "Unable to load customers. Please try again."
      );

    } finally {

      setLoading(false);

    }

  }


  // =====================================================
  // SEARCH
  // =====================================================

  const filteredCustomers = customers.filter((customer) => {

    const searchText = search.toLowerCase();

    return (
      customer.name?.toLowerCase().includes(searchText) ||
      customer.email?.toLowerCase().includes(searchText) ||
      customer.mobileNumber
        ?.toLowerCase()
        .includes(searchText) ||
      customer.userId
        ?.toLowerCase()
        .includes(searchText)
    );

  });


  // =====================================================
  // STATS
  // =====================================================

  const totalCustomers = customers.length;

  // Your current UserResponse may not have status.
  // Until you add status in backend, treat all users as active.
  const activeCustomers = customers.length;


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (
      <div className="admin-customers-loading">

        <Users size={20} />

        <span>
          Loading customers...
        </span>

      </div>
    );

  }


  // =====================================================
  // ERROR
  // =====================================================

  if (error) {

    return (
      <div className="admin-customers-error">

        <p>
          {error}
        </p>

        <button
          type="button"
          onClick={loadCustomers}
        >
          Retry
        </button>

      </div>
    );

  }


  return (

    <div className="admin-customers">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="admin-customers-header">

        <div>

          <div className="admin-page-breadcrumb">
            Admin / Customers
          </div>

          <h1>
            Customers
          </h1>

          <p>
            Manage customers registered with your store.
          </p>

        </div>


        <div className="admin-customers-total">

          <Users size={18} />

          <div>

            <strong>
              {totalCustomers}
            </strong>

            <span>
              Total Customers
            </span>

          </div>

        </div>

      </div>


      {/* =================================================
          SUMMARY
      ================================================= */}

      <div className="customer-summary">

        <div className="customer-summary-card">

          <div className="customer-summary-icon">
            <Users size={19} />
          </div>

          <div>

            <span>
              Total Customers
            </span>

            <strong>
              {totalCustomers}
            </strong>

          </div>

        </div>


        <div className="customer-summary-card">

          <div className="customer-summary-icon">
            <UserRound size={19} />
          </div>

          <div>

            <span>
              Active Customers
            </span>

            <strong>
              {activeCustomers}
            </strong>

          </div>

        </div>


        <div className="customer-summary-card">

          <div className="customer-summary-icon">
            <ShoppingBag size={19} />
          </div>

          <div>

            <span>
              Registered Users
            </span>

            <strong>
              {totalCustomers}
            </strong>

          </div>

        </div>

      </div>


      {/* =================================================
          CUSTOMER TABLE
      ================================================= */}

      <section className="admin-customers-card">

        {/* HEADER */}

        <div className="customers-card-header">

          <div>

            <h2>
              All Customers
            </h2>

            <p>
              Customer accounts registered in FreshBasket
            </p>

          </div>


          {/* SEARCH */}

          <div className="customer-search">

            <Search size={16} />

            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

        </div>


        {/* =================================================
            EMPTY
        ================================================= */}

        {filteredCustomers.length === 0 ? (

          <div className="customers-empty">

            <Users size={30} />

            <h3>
              No customers found
            </h3>

            <p>
              Try searching with another name, email or mobile number.
            </p>

          </div>

        ) : (

          /* =================================================
             TABLE
          ================================================= */

          <div className="customer-table-wrapper">

            <table className="customer-table">

              <thead>

                <tr>

                  <th>
                    Customer
                  </th>

                  <th>
                    Contact
                  </th>

                  <th>
                    Role
                  </th>

                  <th>
                    Customer ID
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredCustomers.map((customer) => (

                  <tr key={customer.userId}>

                    {/* CUSTOMER */}

                    <td>

                      <div className="customer-info">

                        <div className="customer-avatar">
                          <UserRound size={17} />
                        </div>

                        <div>

                          <strong>
                            {customer.name || "Unknown User"}
                          </strong>

                          <span>
                            {customer.email || "No email"}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* CONTACT */}

                    <td>

                      <div className="customer-contact">

                        <span>

                          <Mail size={13} />

                          {customer.email || "-"}

                        </span>

                        <span>

                          <Phone size={13} />

                          {customer.mobileNumber || "-"}

                        </span>

                      </div>

                    </td>


                    {/* ROLE */}

                    <td>

                      <span className="customer-role">

                        {customer.role || "USER"}

                      </span>

                    </td>


                    {/* ID */}

                    <td>

                      <span className="customer-id">

                        {customer.userId}

                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <div className="customer-actions">

                        <button
                          type="button"
                          title="View Customer"
                        >
                          <Eye size={15} />
                        </button>

                        <button
                          type="button"
                          title="More"
                        >
                          <MoreHorizontal size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>

  );
}