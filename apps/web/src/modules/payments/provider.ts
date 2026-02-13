export type PaymentIntent = { id: string; amount: number; status: "AUTHORIZED" | "FAILED" };

export interface PaymentProvider {
  authorize(orderId: string, amount: number): Promise<PaymentIntent>;
  capture(intentId: string): Promise<{ status: "CAPTURED" | "FAILED" }>;
  refund(intentId: string, amount: number): Promise<{ status: "REFUNDED" | "FAILED" }>;
}

export class MockPaymentProvider implements PaymentProvider {
  async authorize(orderId: string, amount: number) {
    return { id: `mock_${orderId}`, amount, status: "AUTHORIZED" as const };
  }
  async capture() {
    return { status: "CAPTURED" as const };
  }
  async refund() {
    return { status: "REFUNDED" as const };
  }
}
