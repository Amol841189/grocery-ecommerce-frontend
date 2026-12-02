import { Outlet } from "react-router-dom";

import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";

import "./AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="admin-layout">

      <AdminSidebar />

      <div className="admin-content">

        <AdminHeader />

        <main className="admin-main">
          <Outlet />
        </main>

      </div>

    </div>
  );
}