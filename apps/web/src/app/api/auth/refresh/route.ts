import { NextRequest, NextResponse } from "next/server";
import { refreshTokens } from "@/modules/auth/service";

export async function POST(req: NextRequest) {
  try {
    const { refreshToken } = (await req.json()) as { refreshToken: string };
    const tokens = await refreshTokens(refreshToken);
    return NextResponse.json(tokens);
  } catch (error) {
    return NextResponse.json({ message: (error as Error).message }, { status: 401 });
  }
}
