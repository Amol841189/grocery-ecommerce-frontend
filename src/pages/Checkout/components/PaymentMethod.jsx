import {
  Smartphone,
  CreditCard,
  Landmark,
  Banknote,
  Check,
} from "lucide-react";

import "./PaymentMethod.css";

export default function PaymentMethod({
  paymentMethod,
  setPaymentMethod,
}) {
  const methods = [
    {
      id: "UPI",
      title: "UPI",
      description: "Pay using Google Pay, PhonePe, Paytm, etc.",
      icon: Smartphone,
    },
    {
      id: "CARD",
      title: "Credit / Debit Card",
      description: "Visa, Mastercard, RuPay and other cards",
      icon: CreditCard,
    },
    {
      id: "NET_BANKING",
      title: "Net Banking",
      description: "Pay directly using your bank account",
      icon: Landmark,
    },
    {
      id: "COD",
      title: "Cash on Delivery",
      description: "Pay when your order is delivered",
      icon: Banknote,
    },
  ];

  return (
    <section className="checkout-card payment-method-card">

      <div className="checkout-card-header">
        <div>
          <h2>Payment Method</h2>
          <p>Select how you want to pay</p>
        </div>
      </div>

      <div className="payment-method-list">

        {methods.map((method) => {
          const Icon = method.icon;

          const selected = paymentMethod === method.id;

          return (
            <button
              key={method.id}
              type="button"
              className={`payment-option ${
                selected ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod(method.id)}
            >

              <div className="payment-option-icon">
                <Icon size={21} />
              </div>

              <div className="payment-option-content">
                <strong>{method.title}</strong>

                <span>{method.description}</span>
              </div>

              <div
                className={`payment-option-radio ${
                  selected ? "checked" : ""
                }`}
              >
                {selected && <Check size={14} />}
              </div>

            </button>
          );
        })}

      </div>

    </section>
  );
}