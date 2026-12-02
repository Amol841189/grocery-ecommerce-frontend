import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import { getCart } from "./services/cartService";
import { getAuthToken } from "./utils/auth";

import ProtectedRoute from "./components/ProtectedRoute";
import ProductList from "./pages/ProductList";
import NewProduct from "./pages/AddProduct/NewProduct";
import ProductDetails from "./pages/ProductDetails/ProductDetails";

import MobileBottomBar from "./components/MobileBottomBar/MobileBottomBar";
import CartDrawer from "./pages/cart/CartDrawer";

import Checkout from "./pages/Checkout/Checkout";
import PaymentPage from "./pages/payment/PaymentPage";
import Home from "./pages/Home/Home";

import NewSubCategory from "./pages/AddProduct/NewSubCategory/NewSubCategory";
import WelcomePage from "./pages/WelcomePage";

import CategoryPage from "./pages/category/CategoryPage";

import OrdersPage from "./pages/orders/Orders";

import Account from "./pages/Account/Account";

// import Welcome from "./pages/Welcome";

import Login from "./pages/login/Login";
import Register from "./pages/Register/Register";
// =====================================================
// ADMIN
// =====================================================

import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/products/AdminProducts";
import AdminLogin from "./pages/admin/login/AdminLogin";
import AdminOrders from "./pages/admin/orders/AdminOrders";
import AdminInventory from "./pages/admin/inventory/AdminInventory";
import AdminCategories from "./pages/admin/categories/AdminCategories";
import AdminBrands from "./pages/admin/brands/AdminBrands";
import AdminCustomers from "./pages/admin/customers/AdminCustomers";
import AdminSubCategories from "./pages/admin/subcategories/AdminSubCategories";
import AdminProtectedRoute from "./pages/admin/components/AdminProtectedRoute";

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const token = getAuthToken();

    if (token) {
      loadCartCount();
    }
  }, []);

  async function loadCartCount() {
    try {
      const cart = await getCart();
      const count = (cart?.items || []).reduce(
        (total, item) => total + Number(item.quantity || 0),
        0,
      );

      setCartCount(count);
    } catch (error) {
      console.error("Failed to load cart count:", error);
    }
  }

  return (
      <BrowserRouter>
         <Routes>
              {/* WELCOME PAGE */}
              <Route path="/" element={<WelcomePage />} />

              {/* CUSTOMER */}
              <Route element={<ProtectedRoute />}>
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/orders" element={<OrdersPage />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/payment" element={<PaymentPage />} />
                  <Route path="/products" element={<ProductList />} />
              </Route>

              {/* CUSTOMER PUBLIC ROUTES */}
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/products/:productId" element={<ProductDetails />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/subcategories/new" element={<NewSubCategory />} />

              {/* ADMIN LOGIN */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* PROTECTED ADMIN */}
              <Route element={<AdminProtectedRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                      <Route path="dashboard" element={<Dashboard />} />
                      <Route path="products" element={<AdminProducts />} />
                      <Route path="products/new" element={<NewProduct />} />
                      <Route path="orders" element={<AdminOrders />} />
                      <Route path="inventory" element={<AdminInventory />} />
                      <Route path="categories" element={<AdminCategories />} />
                      <Route path="brands" element={<AdminBrands />} />
                      <Route path="customers" element={<AdminCustomers />} />
                      <Route path="subcategories" element={<AdminSubCategories />} />
                  </Route>
              </Route>
          </Routes>

          {/* GLOBAL COMPONENTS */}
          <MobileBottomBar
              cartCount={cartCount}
              onCart={() => setCartOpen(true)}
          />

          <CartDrawer
              open={cartOpen}
              onClose={() => setCartOpen(false)}
              onCartUpdated={(cart) => {
                  const count = (cart?.items || []).reduce(
                      (total, item) => total + Number(item.quantity || 0),
                      0
                  );
                  setCartCount(count);
              }}
          />
      </BrowserRouter>
  );
}

export default App;
