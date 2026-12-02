import { useEffect, useState } from "react";

import { getUserById } from "../../../services/userService";
import { getUserId } from "../../../utils/auth";

export default function useCustomer() {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCustomer() {
      try {
        setLoading(true);

        const userId = getUserId();

        if (!userId) {
          throw new Error("User ID not found.");
        }

        const data = await getUserById(userId);

        console.log("Customer from backend:", data);

        setCustomer(data);
      } catch (error) {
        console.error("Failed to load customer:", error);

        setCustomer(null);
      } finally {
        setLoading(false);
      }
    }

    loadCustomer();
  }, []);

  return {
    customer,
    loading,
  };
}