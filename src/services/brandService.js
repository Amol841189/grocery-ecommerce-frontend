import api from "./api";

// =====================================================
// GET ALL BRANDS
// =====================================================

export async function getBrands() {
  try {
    const response = await api.get("/brands");

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Failed to fetch brands"
    );
  }
}

// =====================================================
// CREATE BRAND
// =====================================================

export async function createBrand(brandData) {
  try {
    const response = await api.post("/brands", brandData);

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Failed to create brand"
    );
  }
}

// =====================================================
// ASSIGN BRAND TO SUBCATEGORY
// =====================================================

export async function assignBrandToSubCategory(
  brandId,
  subCategoryId
) {
  try {
    const response = await api.post(
      `/brands/${encodeURIComponent(brandId)}/subcategory/${encodeURIComponent(subCategoryId)}`
    );

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to assign brand to subcategory."
    );
  }
}
