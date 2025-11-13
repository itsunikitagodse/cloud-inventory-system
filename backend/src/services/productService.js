import { dbClient } from "../utils/dbClient.js";
import { snsClient, sendLowStockAlert } from "../utils/snsClient.js";
import { response } from "../utils/response.js";
import { validateProductPayload, validateQuantity } from "../utils/validators.js";

const TABLE_NAME = process.env.TABLE_NAME;
const SNS_TOPIC_ARN = process.env.SNS_TOPIC_ARN;

/**
 * Main router for CRUD operations
 */
export async function handleProduct(event) {
  const { httpMethod, pathParameters, resource, body } = event;
  const dynamo = dbClient();
  const sns = snsClient();

  try {
    // Parse safely
    const parsedBody = body ? JSON.parse(body) : {};

    switch (true) {
      // POST /inventory
      case httpMethod === "POST" && resource === "/inventory":
        {
          const validationError = validateProductPayload(parsedBody);
          if (validationError) return response(400, { error: validationError });

          const { shopId, productId, productName, quantity, threshold, price } = parsedBody;

          await dynamo.put({
            TableName: TABLE_NAME,
            Item: { shopId, productId, productName, quantity, threshold, price, lastUpdated: new Date().toISOString() },
            ConditionExpression: "attribute_not_exists(shopId) AND attribute_not_exists(productId)"
          });

          // Send alert if low
          if (quantity < threshold) {
            await sendLowStockAlert(sns, SNS_TOPIC_ARN, productName, productId, quantity, threshold);
          }

          return response(201, { message: "Product added" });
        }

      // GET /inventory/{shopId}
      case httpMethod === "GET" && resource === "/inventory/{shopId}":
        {
          const shopId = pathParameters?.shopId;
          if (!shopId) return response(400, { error: "Missing shopId" });

          const result = await dynamo.query({
            TableName: TABLE_NAME,
            KeyConditionExpression: "shopId = :s",
            ExpressionAttributeValues: { ":s": shopId }
          });

          return response(200, result.Items || []);
        }

      // PUT /inventory/{shopId}/{productId}
      case httpMethod === "PUT" && resource === "/inventory/{shopId}/{productId}":
        {
          const { shopId, productId } = pathParameters;
          const { quantity } = parsedBody;

          const errMsg = validateQuantity(quantity);
          if (errMsg) return response(400, { error: errMsg });

          const existing = await dynamo.get({
            TableName: TABLE_NAME,
            Key: { shopId, productId }
          });

          if (!existing.Item) return response(404, { error: "Product not found" });

          await dynamo.update({
            TableName: TABLE_NAME,
            Key: { shopId, productId },
            UpdateExpression: "SET quantity = :q, lastUpdated = :d",
            ExpressionAttributeValues: {
              ":q": quantity,
              ":d": new Date().toISOString()
            }
          });

          if (quantity < existing.Item.threshold) {
            await sendLowStockAlert(sns, SNS_TOPIC_ARN, existing.Item.productName, productId, quantity, existing.Item.threshold);
          }

          return response(200, { message: "Quantity updated" });
        }

      // DELETE /inventory/{shopId}/{productId}
      case httpMethod === "DELETE" && resource === "/inventory/{shopId}/{productId}":
        {
          const { shopId, productId } = pathParameters;
          const existing = await dynamo.get({ TableName: TABLE_NAME, Key: { shopId, productId } });
          if (!existing.Item) return response(404, { error: "Product not found" });

          await dynamo.delete({ TableName: TABLE_NAME, Key: { shopId, productId } });

          return response(200, { message: "Product deleted" });
        }

      default:
        return response(404, { error: "Route not found" });
    }
  } catch (err) {
    console.error("Error in productService:", err);
    return response(500, { error: "Internal Server Error", detail: err.message });
  }
}
