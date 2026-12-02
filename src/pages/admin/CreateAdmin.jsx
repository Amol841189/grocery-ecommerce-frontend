
import { useState } from "react";
import {
  UserPlus, User, Mail, Phone, Lock,
  Eye, EyeOff, ShieldCheck, ArrowLeft
} from "lucide-react";
import axios from "../../services/api";
import "./CreateAdmin.css";

export default function CreateAdmin() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await axios.post(
        "/admin/users",
        form
      );

      setMessage(
        `Admin ${response.data.name} created successfully!`
      );

      setForm({
        name: "",
        email: "",
        mobileNumber: "",
        password: ""
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to create administrator."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-admin-page">

      <div className="admin-page-header">
        <div>
          <span className="admin-breadcrumb">
            Dashboard / Administrators
          </span>
          <h2>Create New Admin</h2>
          <p>
            Add a new administrator to FreshBasket.
          </p>
        </div>

        <button
          className="admin-back-btn"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      <div className="admin-form-card">

        <div className="admin-form-heading">
          <div className="admin-icon">
            <UserPlus size={25} />
          </div>

          <div>
            <h3>Administrator Details</h3>
            <p>Enter the details to create an admin account.</p>
          </div>
        </div>

        {message && (
          <div className="admin-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="admin-form-group">
            <label>Full Name</label>
            <div className="admin-input-wrapper">
              <User size={18} />
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label>Email Address</label>
            <div className="admin-input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label>Mobile Number</label>
            <div className="admin-input-wrapper">
              <Phone size={18} />
              <input
                type="tel"
                name="mobileNumber"
                value={form.mobileNumber}
                onChange={handleChange}
                placeholder="Enter mobile number"
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </div>
          </div>

          <div className="admin-form-group">
            <label>Password</label>
            <div className="admin-input-wrapper">
              <Lock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword
                  ? <EyeOff size={18} />
                  : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="admin-role-info">
            <ShieldCheck size={20} />
            <span>Administrator Role</span>
            <strong>ADMIN</strong>
          </div>

          <button
            type="submit"
            className="create-admin-btn"
            disabled={loading}
          >
            <UserPlus size={18} />
            {loading ? "Creating..." : "Create Administrator"}
          </button>

        </form>
      </div>
    </div>
  );
}
