import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand, UpdateCommand, DeleteCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

let client;

export function dbClient() {
  if (!client) {
    const ddb = new DynamoDBClient({ region: process.env.AWS_REGION || "us-east-1" });
    client = DynamoDBDocumentClient.from(ddb);
  }

  return {
    async get(params) {
      try {
        const res = await client.send(new GetCommand(params));
        return res;
      } catch (err) {
        console.error("DynamoDB get() failed:", err);
        throw err;
      }
    },
    async put(params) {
      try {
        await client.send(new PutCommand(params));
      } catch (err) {
        console.error("DynamoDB put() failed:", err);
        throw err;
      }
    },
    async update(params) {
      try {
        await client.send(new UpdateCommand(params));
      } catch (err) {
        console.error("DynamoDB update() failed:", err);
        throw err;
      }
    },
    async delete(params) {
      try {
        await client.send(new DeleteCommand(params));
      } catch (err) {
        console.error("DynamoDB delete() failed:", err);
        throw err;
      }
    },
    async query(params) {
      try {
        const res = await client.send(new QueryCommand(params));
        return res;
      } catch (err) {
        console.error("DynamoDB query() failed:", err);
        throw err;
      }
    }
  };
}
