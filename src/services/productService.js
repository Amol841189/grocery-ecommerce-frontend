import api from "./api";

// =====================================================
// GET ALL PRODUCTS
// =====================================================

export async function getProducts() {
  const response = await api.get("/products");

  return response.data;
}


// =====================================================
// GET PRODUCT BY ID
// =====================================================

export async function getProductById(productId) {
  const response = await api.get(`/products/${productId}`);

  return response.data;
}


// =====================================================
// ADD PRODUCT
// =====================================================

export async function addProduct(product, image) {
  const formData = new FormData();

  formData.append("name", product.name || "");
  formData.append("description", product.description || "");
  formData.append("price", product.price || "");
  formData.append("discountPrice", product.discountPrice || "");
  formData.append("unit", product.unit || "");
  formData.append("subCategoryId", product.subCategoryId || "");
  formData.append("brandId", product.brandId || "");
  formData.append("quantity", product.quantity ?? "");

  if (image) {
    formData.append("image", image);
  }

  const response = await api.post(
    "/products",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}


// =====================================================
// UPDATE PRODUCT
// =====================================================

export async function updateProduct(productId, product, image) {
  const formData = new FormData();

  formData.append("name", product.name || "");
  formData.append("description", product.description || "");
  formData.append("price", product.price || "");
  formData.append("discountPrice", product.discountPrice || "");
  formData.append("unit", product.unit || "");
  formData.append("subCategoryId", product.subCategoryId || "");
  formData.append("brandId", product.brandId || "");
  formData.append("quantity", product.quantity ?? "");

  // Only send image when a new image is selected
  if (image) {
    formData.append("image", image);
  }

  const response = await api.put(
    `/products/${productId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}


// =====================================================
// DELETE PRODUCT
// =====================================================

export async function deleteProduct(productId) {
  const response = await api.delete(
    `/products/${productId}`
  );

  return response.data;
}


// =====================================================
// GET PRODUCTS BY SUBCATEGORY
// =====================================================

export async function getProductsBySubCategory(subCategoryId) {
  const response = await api.get(
    `/products/subcategory/${subCategoryId}`
  );

  return response.data;
}
