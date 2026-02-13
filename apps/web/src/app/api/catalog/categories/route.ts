import { NextResponse } from "next/server";
import { listCategories } from "@/modules/catalog/service";

export async function GET() {
  const categories = await listCategories();
  return NextResponse.json(categories);
}
