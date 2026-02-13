import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    openapi: "3.0.0",
    info: { title: "Ziddo API", version: "1.0.0" },
    paths: {
      "/api/auth/login": { post: { summary: "Login" } },
      "/api/catalog/categories": { get: { summary: "List categories" } },
      "/api/catalog/products": { get: { summary: "List products by category" } }
    }
  });
}
