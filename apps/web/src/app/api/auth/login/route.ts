import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { login } from "@/modules/auth/service";

const schema = z.object({ email: z.string().email(), password: z.string().min(8) });

export async function POST(req: NextRequest) {
  try {
    const input = schema.parse(await req.json());
    const result = await login(input);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ message: (error as Error).message }, { status: 401 });
  }
}
