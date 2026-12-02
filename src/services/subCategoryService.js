import api from "./api";

export async function getSubCategoriesByCategory(categoryId) {
  try {
    const response = await api.get(
      `/subcategories/category/${encodeURIComponent(categoryId)}`
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Failed to load subcategories"
    );
  }
}
