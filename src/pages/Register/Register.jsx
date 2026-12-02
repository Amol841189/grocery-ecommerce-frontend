import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Eye, EyeOff, ShoppingBasket } from "lucide-react";
import "./Register.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (!formData.mobileNumber.trim()) {
      setError("Please enter your mobile number.");
      return;
    }

    if (!formData.password) {
      setError("Please enter a password.");
      return;
    }

    if (formData.mobileNumber.length !== 10) {
      setError("Mobile number must contain 10 digits.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_BASE_URL}/api/v1/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Registration failed. Please try again."
        );
      }

      setSuccess("Registration successful! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Background decorations */}
      <div className="register-orb orb-one"></div>
      <div className="register-orb orb-two"></div>
      <div className="register-orb orb-three"></div>

      <div className="register-container">

        {/* Left branding section */}
        <div className="register-brand">

          <div className="brand-icon">
            <ShoppingBasket size={30} />
          </div>

          <h1>
            Welcome to <span>Ecommerce Web App</span>
          </h1>

          <p>
            Fresh groceries, everyday essentials and everything
            you need — delivered to your doorstep.
          </p>

          <div className="brand-points">
            <div>
              <span>✓</span>
              Fresh & quality products
            </div>

            <div>
              <span>✓</span>
              Fast doorstep delivery
            </div>

            <div>
              <span>✓</span>
              Secure & easy shopping
            </div>
          </div>

        </div>

        {/* Registration card */}
        <div className="register-card">

          <div className="register-header">
            <h2>Create Account</h2>
            <p>Join FreshBasket and start shopping</p>
          </div>

          {error && (
            <div className="register-message error">
              {error}
            </div>
          )}

          {success && (
            <div className="register-message success">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="input-group">
              <label>Full Name</label>

              <div className="input-wrapper">
                <User size={19} />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>
            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email Address</label>

              <div className="input-wrapper">
                <Mail size={19} />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Mobile */}
            <div className="input-group">
              <label>Mobile Number</label>

              <div className="input-wrapper">
                <Phone size={19} />

                <input
                  type="tel"
                  name="mobileNumber"
                  placeholder="10-digit mobile number"
                  value={formData.mobileNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");

                    if (value.length <= 10) {
                      setFormData((prev) => ({
                        ...prev,
                        mobileNumber: value,
                      }));
                    }
                  }}
                  maxLength="10"
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password</label>

              <div className="input-wrapper">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="register-button"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <div className="login-link">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>

        </div>
      </div>
    </div>
  );
}