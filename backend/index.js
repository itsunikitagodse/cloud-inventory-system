import { handleProduct } from "./src/services/productService.js";
import { response } from "./src/utils/response.js";

/**
 * AWS Lambda Entry Handler
 * Handles CRUD operations + CORS preflight
 */
export const handler = async (event) => {
  try {
    console.log("Event received:", JSON.stringify(event));

    // ✅ Handle CORS preflight (important!)
    if (event.httpMethod === "OPTIONS") {
      return {
        statusCode: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "*",
          "Access-Control-Allow-Methods": "OPTIONS,GET,POST,PUT,DELETE"
        },
        body: JSON.stringify({ ok: true })
      };
    }

    // ✅ Route the request to the product handler
    return await handleProduct(event);
  } catch (err) {
    console.error("Unhandled error in Lambda:", err);
    return response(500, {
      error: "Internal Server Error",
      detail: err.message || "Unknown error"
    });
  }
};
