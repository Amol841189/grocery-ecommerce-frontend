import { useEffect, useState } from "react";

import { getCart } from "../../../services/cartService";

export default function useCheckoutCart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCart() {
      try {
        setLoading(true);

        const data = await getCart();

        setCart(data);
      } catch (error) {
        console.error("Failed to load cart:", error);

        setCart(null);
      } finally {
        setLoading(false);
      }
    }

    loadCart();
  }, []);

  const cartItems = cart?.items || [];

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const deliveryFee =
    subtotal > 500 || subtotal === 0 ? 0 : 40;

  const total = subtotal + deliveryFee;

  return {
    cart,
    cartItems,
    subtotal,
    deliveryFee,
    total,
    loading,
  };
}