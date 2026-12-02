import { useEffect, useState } from "react";

import { getCart } from "../../../services/cartService";

export default function useCart() {
    const [cartItems, setCartItems] = useState([]);
    const [cartRefresh, setCartRefresh] = useState(0);

    // Load cart
    useEffect(() => {
        async function loadCart() {
            try {
                const data = await getCart();

                setCartItems(data?.items || []);
            } catch (error) {
                console.error("Failed to load cart:", error);

                setCartItems([]);
            }
        }

        loadCart();
    }, [cartRefresh]);

    // Calculate total cart quantity
    const cartItemCount = cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    // Refresh cart after cart update
    function handleCartUpdated() {
        setCartRefresh((previous) => previous + 1);
    }

    return {
        cartItems,
        cartItemCount,
        cartRefresh,
        handleCartUpdated,
    };
}