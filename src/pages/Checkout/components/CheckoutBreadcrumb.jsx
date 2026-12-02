import { useNavigate } from "react-router-dom";
import "./CheckoutBreadcrumb.css";

export default function CheckoutBreadcrumb() {
  const navigate = useNavigate();

  return (
    <div className="checkout-breadcrumb">
      <button type="button" onClick={() => navigate("/")}>
        Home
      </button>

      <span>›</span>

      <button type="button" onClick={() => navigate(-1)}>
        Cart
      </button>

      <span>›</span>

      <strong>Checkout</strong>
    </div>
  );
}
