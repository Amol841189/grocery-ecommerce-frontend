import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import api from "../../../services/api";
import "./AdminLogin.css";
import { saveAuth } from "../../../utils/auth";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
        // Step 1: Call login API
        const response = await api.post("/auth/login", form);

        const data = response.data;

        console.log("LOGIN API STATUS:", response.status);
        console.log("LOGIN RESPONSE:", {
            userId: data.userId,
            email: data.email,
            role: data.role,
            accessTokenReceived: !!data.accessToken
        });

        // Step 2: Validate admin role
        if (data.role !== "ADMIN") {
            setError("Access denied. Admin account required.");
            return;
        }

        // Step 3: Validate access token
        if (!data.accessToken) {
            setError("Login response does not contain an access token.");
            return;
        }

        // Step 4: Save authentication
        saveAuth(data);

        console.log("AUTH TOKEN SAVED:", !!localStorage.getItem("token"));
        console.log("SAVED ROLE:", localStorage.getItem("role"));

        // Step 5: Navigate
        navigate("/admin/dashboard", { replace: true });

    } catch (err) {
        console.error("ADMIN LOGIN ERROR:", err);
        console.error("ERROR RESPONSE:", err.response?.data);
        console.error("ERROR STATUS:", err.response?.status);

        setError(
            err.response?.data?.message ||
            "Something went wrong during login."
        );

    } finally {
        setLoading(false);
    }
};

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-logo">
          <ShieldCheck size={30} />
        </div>

        <h2>Admin Portal</h2>
        <p className="admin-subtitle">
          Sign in to manage your FreshBasket store
        </p>

        <div className="admin-badge">ADMINISTRATOR ACCESS</div>

        {error && <div className="admin-error">{error}</div>}

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="admin@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <div className="admin-password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="password-toggle"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In to Admin"}
          </button>
        </form>

        <p className="admin-footer">FreshBasket Admin Management</p>
      </div>
    </div>
  );
};

export default AdminLogin;
