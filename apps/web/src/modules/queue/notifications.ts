import { Queue } from "bullmq";

export const notificationQueue = new Queue("notifications", {
  connection: { url: process.env.REDIS_URL ?? "redis://localhost:6379" }
});

export async function queueOrderEmail(orderId: string) {
  await notificationQueue.add("order.confirmed", { orderId });
}
