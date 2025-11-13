import { apiRequest } from "./apiClient";

export const getInventory = (shopId) =>
  apiRequest("GET", `/inventory/${shopId}`);

export const addProduct = (shopId, data) =>
  apiRequest("POST", `/inventory`, { ...data, shopId });

export const updateProductQty = (shopId, product) =>
  apiRequest("PUT", `/inventory/${shopId}/${product.productId}`, product);

export const deleteProduct = (shopId, productId) =>
  apiRequest("DELETE", `/inventory/${shopId}/${productId}`);
