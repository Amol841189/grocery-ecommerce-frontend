import { useEffect, useState } from "react";

import { getProducts } from "../../../services/productService";

export default function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProducts() {
            try {
                setLoading(true);

                const data = await getProducts();

                setProducts(data || []);
            } catch (error) {
                console.error("Failed to load products:", error);

                setProducts([]);
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    return {
        products,
        loading,
    };
}