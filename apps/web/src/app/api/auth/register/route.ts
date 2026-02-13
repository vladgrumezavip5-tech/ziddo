import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { registerUser } from "@/modules/auth/service";

const schema = z.object({ email: z.string().email(), password: z.string().min(8), name: z.string().min(2) });

export async function POST(req: NextRequest) {
  try {
    const input = schema.parse(await req.json());
    const result = await registerUser(input);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: (error as Error).message }, { status: 400 });
  }
}
