import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Boxes,
  Tags,
  Award,
  Users,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../../services/api";
import { logout } from "../../../utils/auth";

export default function AdminSidebar() {

const navigate = useNavigate();

const handleLogout = async () => {
    try {
        await api.post("/auth/logout");
    } catch (error) {
        console.error(
            "Logout API error:",
            error.response?.data || error
        );
    } finally {
        logout();
        navigate("/admin/login", { replace: true });
    }
};

  const menuItems = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      label: "Orders",
      path: "/admin/orders",
      icon: ShoppingCart,
    },
    {
      label: "Inventory",
      path: "/admin/inventory",
      icon: Boxes,
    },
    {
      label: "Categories",
      path: "/admin/categories",
      icon: Tags,
    },
    {
      label: "SubCategories",
      path: "/admin/subcategories",
      icon: Tags,
    },
    {
      label: "Brands",
      path: "/admin/brands",
      icon: Award,
    },
    {
      label: "Customers",
      path: "/admin/customers",
      icon: Users,
    },
  ];

  return (
    <aside className="admin-sidebar">

      <div className="admin-logo">

        <div className="admin-logo-icon">
          🛒
        </div>

        <div>
          <strong>Ecommerce App</strong>
          <span>Admin Panel</span>
        </div>

      </div>


      <nav className="admin-navigation">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `admin-nav-item ${
                  isActive ? "active" : ""
                }`
              }
            >

              <Icon
                size={18}
                strokeWidth={1.8}
              />

              <span>
                {item.label}
              </span>

            </NavLink>
          );

        })}

      </nav>


      <div className="admin-sidebar-bottom">

        <button
          type="button"
          className="admin-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />

          <span>
            Logout
          </span>
        </button>

      </div>

    </aside>
  );
}