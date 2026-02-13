import { NextRequest, NextResponse } from "next/server";
import { listProductsByCategory } from "@/modules/catalog/service";

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  if (!category) return NextResponse.json({ message: "category is required" }, { status: 400 });

  const products = await listProductsByCategory(category);
  return NextResponse.json(products);
}
