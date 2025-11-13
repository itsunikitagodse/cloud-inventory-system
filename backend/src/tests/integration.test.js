jest.mock("@aws-sdk/lib-dynamodb", () => ({
  DynamoDBDocumentClient: { from: jest.fn().mockReturnValue({ send: jest.fn().mockResolvedValue({}) }) },
  GetCommand: jest.fn(),
  PutCommand: jest.fn(),
  UpdateCommand: jest.fn(),
  DeleteCommand: jest.fn(),
  QueryCommand: jest.fn()
}));

jest.mock("@aws-sdk/client-sns", () => ({
  SNSClient: jest.fn().mockReturnValue({ send: jest.fn().mockResolvedValue({ MessageId: "123" }) }),
  PublishCommand: jest.fn()
}));

import { handleProduct } from "../services/productService.js";

describe("handleProduct integration", () => {
  test("POST creates product", async () => {
    const event = {
      httpMethod: "POST",
      resource: "/inventory",
      body: JSON.stringify({
        shopId: "s1",
        productId: "p1",
        productName: "Test",
        quantity: 10,
        threshold: 5,
        price: 20
      })
    };

    const result = await handleProduct(event);
    expect(result.statusCode).toBe(201);
  });
});
