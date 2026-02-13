import { UserRole } from "@prisma/client";
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import { env } from "@/lib/env";

export function requireRole(req: NextRequest, allowedRoles: UserRole[]) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) throw new Error("Unauthorized");
  const token = authHeader.replace("Bearer ", "");
  const payload = jwt.verify(token, env.jwtAccessSecret) as { role: UserRole };
  if (!allowedRoles.includes(payload.role)) throw new Error("Forbidden");
  return payload;
}
