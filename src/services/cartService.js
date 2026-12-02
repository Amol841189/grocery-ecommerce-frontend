import api from "./api";
import { getUserId } from "../utils/auth";

// =====================================================
// CREATE / GET USER CART
// =====================================================

export async function createCart() {
    const userId = getUserId();

    if (!userId) {
        throw new Error("User not logged in");
    }

    console.log("Creating/getting cart for user:", userId);

    try {
        const response = await api.post("/cart", {
            userId,
        });

        return response.data;

    } catch (error) {
        console.error(
            "Create cart failed:",
            error.response?.status,
            error.response?.data
        );

        throw new Error(
            error.response?.data?.message ||
            `Unable to create cart (${error.response?.status || "Network error"})`
        );
    }
}


// =====================================================
// GET CART BY USER ID
// =====================================================

export async function getCart() {
    const userId = getUserId();

    if (!userId) {
        throw new Error("User not logged in");
    }

    try {
        const response = await api.get(
            `/cart/uid/${userId}`
        );

        return response.data;

    } catch (error) {

        // No cart yet = normal situation
        if (error.response?.status === 404) {
            return null;
        }

        throw new Error(
            error.response?.data?.message ||
            `Unable to get cart (${error.response?.status || "Network error"})`
        );
    }
}


// =====================================================
// ADD TO CART
// =====================================================

export async function addToCart(
    productId,
    quantity = 1
) {
    if (!productId) {
        throw new Error("Product ID is required");
    }

    const userId = getUserId();

    if (!userId) {
        throw new Error("User not logged in");
    }

    console.log(
        "Adding product:",
        productId,
        "Quantity:",
        quantity,
        "User:",
        userId
    );

    try {
        const response = await api.post(
            `/cart/items?userId=${encodeURIComponent(userId)}`,
            {
                productId,
                quantity,
            }
        );

        return response.data;

    } catch (error) {

        console.error(
            "Add cart item failed:",
            error.response?.status,
            error.response?.data
        );

        throw new Error(
            error.response?.data?.message ||
            `Unable to add product to cart (${error.response?.status || "Network error"})`
        );
    }
}


// =====================================================
// UPDATE QUANTITY
// =====================================================

export async function updateCartQuantity(
    productId,
    quantity
) {
    if (!productId) {
        throw new Error("Product ID is required");
    }

    const cart = await getCart();

    if (!cart?.cartId) {
        throw new Error("Cart not found");
    }

    const cartId = cart.cartId;

    if (quantity <= 0) {
        return removeFromCart(productId);
    }

    console.log(
        "Updating quantity:",
        productId,
        quantity,
        "Cart:",
        cartId
    );

    try {
        const response = await api.put(
            `/cart/${cartId}/items/${productId}`,
            {
                quantity,
            }
        );

        return response.data;

    } catch (error) {

        throw new Error(
            error.response?.data?.message ||
            `Unable to update cart (${error.response?.status || "Network error"})`
        );
    }
}


// =====================================================
// REMOVE ITEM
// =====================================================

export async function removeFromCart(productId) {
    if (!productId) {
        throw new Error("Product ID is required");
    }

    const cart = await getCart();

    if (!cart?.cartId) {
        throw new Error("Cart not found");
    }

    const cartId = cart.cartId;

    console.log(
        "Removing product:",
        productId,
        "Cart:",
        cartId
    );

    try {
        const response = await api.delete(
            `/cart/${cartId}/items/${productId}`
        );

        return response.data;

    } catch (error) {

        throw new Error(
            error.response?.data?.message ||
            `Unable to remove item (${error.response?.status || "Network error"})`
        );
    }
}


// =====================================================
// CLEAR CART
// =====================================================

export async function clearCart() {

    const cart = await getCart();

    if (!cart?.cartId) {
        return null;
    }

    const cartId = cart.cartId;

    try {
        await api.delete(
            `/cart/${cartId}`
        );

        return null;

    } catch (error) {

        throw new Error(
            error.response?.data?.message ||
            `Unable to clear cart (${error.response?.status || "Network error"})`
        );
    }
}
