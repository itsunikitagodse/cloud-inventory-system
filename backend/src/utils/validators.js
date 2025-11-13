export function validateProductPayload(data) {
  if (!data) return "Missing payload";
  const required = ["shopId", "productId", "productName", "quantity", "threshold", "price"];
  const missing = required.filter((k) => data[k] === undefined || data[k] === null || data[k] === "");
  if (missing.length) return `Missing required fields: ${missing.join(", ")}`;
  if ([data.quantity, data.threshold, data.price].some((n) => isNaN(Number(n)) || Number(n) < 0)) {
    return "Quantity, threshold, and price must be non-negative numbers";
  }
  return null;
}

export function validateQuantity(quantity) {
  if (quantity === undefined || quantity === null) return "Missing quantity";
  if (isNaN(Number(quantity)) || Number(quantity) < 0) return "Quantity must be a non-negative number";
  return null;
}
