import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

let client;

export function snsClient() {
  if (!client) {
    client = new SNSClient({ region: process.env.AWS_REGION || "us-east-1" });
  }
  return client;
}

export async function sendLowStockAlert(sns, topicArn, productName, productId, qty, threshold) {
  try {
    const msg = `⚠️ Low stock alert for ${productName} (${productId}) — Qty: ${qty}, Threshold: ${threshold}`;
    await sns.send(new PublishCommand({ TopicArn: topicArn, Message: msg, Subject: "Low Stock Alert" }));
  } catch (err) {
    console.error("Failed to send SNS alert:", err);
  }
}
