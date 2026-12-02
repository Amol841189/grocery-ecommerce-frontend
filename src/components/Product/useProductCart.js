import { useEffect, useRef, useState } from "react";

import {
  addToCart,
  updateCartQuantity,
  removeFromCart,
} from "../../services/cartService";

export default function useProductCart(productId, cartItems, onCartUpdated, cartRefresh, availableQuantity) {
  const [quantity, setQuantity] = useState(0);
  const [updating, setUpdating] = useState(false);

  // Timer for debounce
  const updateTimerRef = useRef(null);

  // Latest quantity
  const latestQuantityRef = useRef(0);

  // =====================================================
  // LOAD QUANTITY
  // =====================================================

  function loadQuantity() {

    const item = cartItems?.find(
      (item) => item.productId === productId
    );

    const currentQuantity = item
      ? Number(item.quantity)
      : 0;

    setQuantity(currentQuantity);

    latestQuantityRef.current = currentQuantity;
  }

  // =====================================================
  // LOAD WHEN PRODUCT / CART CHANGES
  // =====================================================

  useEffect(() => {
    loadQuantity();

    return () => {
      if (updateTimerRef.current) {
        clearTimeout(updateTimerRef.current);
      }
    };
  }, [productId, cartItems, cartRefresh]);

  // =====================================================
  // DEBOUNCED API UPDATE
  // =====================================================

  function scheduleQuantityUpdate(newQuantity) {
    // Cancel previous timer
    if (updateTimerRef.current) {
      clearTimeout(updateTimerRef.current);
    }

    // Start new timer
    updateTimerRef.current = setTimeout(async () => {
      try {
        setUpdating(true);

        // Get latest quantity
        const finalQuantity = latestQuantityRef.current;

        // One API request
        await updateCartQuantity(productId, finalQuantity);

        onCartUpdated?.();
      } catch (error) {
        console.error("Quantity update error:", error);

        // Reload actual backend quantity
        await loadQuantity();
      } finally {
        setUpdating(false);
      }
    }, 300);
  }

  // =====================================================
  // ADD TO CART
  // =====================================================

  async function handleAdd() {
    if (updating) return;

    if (Number(availableQuantity || 0) <= 0) {
      return;
    }

    setQuantity(1);

    latestQuantityRef.current = 1;

    try {
      setUpdating(true);

      await addToCart(productId, 1);

      onCartUpdated?.();
    } catch (error) {
      console.error("Add to cart error:", error);

      setQuantity(0);
      latestQuantityRef.current = 0;
    } finally {
      setUpdating(false);
    }
  }

  // =====================================================
  // INCREASE
  // =====================================================

  function increase() {
    const currentQuantity = latestQuantityRef.current;

    // ==========================================
    // STOCK LIMIT
    // ==========================================

    if (currentQuantity >= Number(availableQuantity || 0)) {
      return;
    }

    const newQuantity = currentQuantity + 1;

    // ==========================================
    // UPDATE UI IMMEDIATELY
    // ==========================================

    setQuantity(newQuantity);

    latestQuantityRef.current = newQuantity;

    // ==========================================
    // SCHEDULE API
    // ==========================================

    scheduleQuantityUpdate(newQuantity);
  }

  // =====================================================
  // DECREASE
  // =====================================================

  function decrease() {
    const currentQuantity = latestQuantityRef.current;

    // ==========================================
    // QUANTITY = 1 → REMOVE
    // ==========================================

    if (currentQuantity === 1) {
      // UI immediately
      setQuantity(0);

      latestQuantityRef.current = 0;

      // Cancel pending quantity update
      if (updateTimerRef.current) {
        clearTimeout(updateTimerRef.current);
      }

      // Schedule remove
      updateTimerRef.current = setTimeout(async () => {
        try {
          setUpdating(true);

          await removeFromCart(productId);

          onCartUpdated?.();
        } catch (error) {
          console.error("Remove from cart error:", error);

          // Rollback
          setQuantity(1);

          latestQuantityRef.current = 1;
        } finally {
          setUpdating(false);
        }
      }, 500);

      return;
    }

    // ==========================================
    // NORMAL DECREASE
    // ==========================================

    const newQuantity = currentQuantity - 1;

    // UI immediately
    setQuantity(newQuantity);

    latestQuantityRef.current = newQuantity;

    // Schedule API
    scheduleQuantityUpdate(newQuantity);
  }

  // =====================================================
  // RETURN
  // =====================================================

  return {
    quantity,
    updating,
    handleAdd,
    increase,
    decrease,
  };
}
