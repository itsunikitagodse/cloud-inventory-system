import { validateProductPayload, validateQuantity } from "../utils/validators.js";

describe("Validators", () => {
  test("should catch missing fields", () => {
    const res = validateProductPayload({ shopId: "s1" });
    expect(res).toMatch(/Missing required fields/);
  });

  test("should pass valid payload", () => {
    const res = validateProductPayload({
      shopId: "s1",
      productId: "p1",
      productName: "Item",
      quantity: 5,
      threshold: 2,
      price: 10
    });
    expect(res).toBeNull();
  });

  test("should reject negative quantity", () => {
    const res = validateQuantity(-1);
    expect(res).toMatch(/non-negative/);
  });
});
