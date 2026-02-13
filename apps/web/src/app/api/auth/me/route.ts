import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/modules/auth/service";

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get("authorization")?.replace("Bearer ", "");
    if (!token) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const user = await getCurrentUser(token);
    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ message: (error as Error).message }, { status: 401 });
  }
}
