# Payment Integration

## Overview

The frontend supports two checkout payment flows:

- `COD`: Creates the order, clears the cart, and opens the orders page.
- `ONLINE`: Creates the order, opens the payment page, creates a payment, confirms the payment, clears the cart, and opens the orders page.

The frontend API base URL is configured in `src/config/api.js`.

Razorpay requires this frontend environment variable:

```env
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Restart the Vite development server after changing `.env` files.

## User Flow

1. The customer adds products to the cart.
2. The customer opens `/checkout`.
3. The customer selects an address and payment method.
4. Checkout creates an order through the order API.
5. For `COD`, the cart is cleared after the order is created.
6. For `ONLINE`, the customer is redirected to `/payment` with the created order.
7. The customer chooses `UPI` or `CARD` and enters a transaction ID.
8. The frontend creates a payment and marks it successful.
9. The cart is cleared only after payment success.
10. The customer is redirected to `/orders`.

## Backend API Contract

### Create Payment

```http
POST /api/v1/payments
Content-Type: application/json
```

Request body, matching `CreatePaymentRequest`:

```json
{
  "orderId": "ORD-123",
  "paymentMethod": "UPI"
}
```

The response must include a payment ID:

```json
{
  "paymentId": "PAY-123",
  "orderId": "ORD-123",
  "amount": 640.00,
  "paymentMethod": "UPI",
  "status": "PENDING",
  "transactionId": null
}
```

For Razorpay Orders integration, the response should also include
`razorpayOrderId` (or `razorpay_order_id`) created by the backend. The frontend
uses that value as Razorpay's `order_id` when it is available.

### Mark Payment Successful

```http
POST /api/v1/payments/{paymentId}/success
Content-Type: application/json
```

Request body, matching `PaymentSuccessRequest`:

```json
{
  "transactionId": "TXN-123456"
}
```

### Mark Payment Failed

```http
POST /api/v1/payments/{paymentId}/failed
Content-Type: application/json
```

Request body, matching `PaymentFailedRequest`:

```json
{
  "transactionId": "TXN-123456"
}
```

## Frontend Files

- `src/pages/Checkout/Checkout.jsx`: Creates the order and chooses COD or online flow.
- `src/pages/Payment/Payment.jsx`: Displays payment UI and confirms payment status.
- `src/pages/Payment/Payment.css`: Styles the payment page.
- `src/services/orderService.js`: Calls the order creation API.
- `src/services/paymentService.js`: Calls create, success, and failed payment APIs.
- `src/App.jsx`: Registers `/checkout` and `/payment` routes.
- `src/services/cartService.js`: Clears the cart after successful completion.

## Important Notes

- The payment page currently accepts a transaction ID entered by the customer. A real payment gateway should generate this ID and call the success endpoint only after verified gateway confirmation.
- `paymentMethod` values sent by the frontend are `UPI` and `CARD`. These values must exist in the backend `PaymentMethod` enum.
- The payment API response must contain `paymentId`; otherwise the success or failed status request cannot be sent.
- The cart is intentionally not cleared if order creation or payment confirmation fails.
- Navigating directly to `/payment` without checkout navigation state shows a session-expired message.

## Configuration

Update the API server in `src/config/api.js`:

```js
export const API_BASE_URL = "http://localhost:8081";
```

For a deployed backend, replace the value with the deployed API URL. Ensure the backend allows requests from the frontend origin through CORS.

## Troubleshooting

### Payment creation returns `400`

Check that the request contains `orderId` and that `paymentMethod` matches the backend enum exactly.

### Payment success returns `404`

Check that the payment creation response contains the correct `paymentId`.

### Payment success returns `400`

Check that `transactionId` is not empty and matches the validation rules in `PaymentSuccessRequest` or the payment service.

### Payment page says session expired

Open payment through checkout. The page receives the order through router navigation state and cannot restore it after a hard refresh.
