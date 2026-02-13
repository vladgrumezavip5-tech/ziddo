import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";

export type AuthTokens = { accessToken: string; refreshToken: string };

export async function registerUser(input: { email: string; password: string; name: string; role?: UserRole }) {
  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: {
      email: input.email,
      name: input.name,
      role: input.role ?? UserRole.CUSTOMER,
      passwordHash,
      customerProfile: input.role === UserRole.CUSTOMER || !input.role ? { create: {} } : undefined
    }
  });

  const tokens = await generateTokens(user.id, user.role);
  await prisma.user.update({ where: { id: user.id }, data: { refreshToken: tokens.refreshToken } });
  return { user, tokens };
}

export async function login(input: { email: string; password: string }) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) throw new Error("Invalid credentials");

  const isValid = await bcrypt.compare(input.password, user.passwordHash);
  if (!isValid) throw new Error("Invalid credentials");

  const tokens = await generateTokens(user.id, user.role);
  await prisma.user.update({ where: { id: user.id }, data: { refreshToken: tokens.refreshToken } });

  return { user, tokens };
}

export async function refreshTokens(refreshToken: string) {
  const payload = jwt.verify(refreshToken, env.jwtRefreshSecret) as { sub: string; role: UserRole };
  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user || user.refreshToken !== refreshToken) throw new Error("Unauthorized");

  const tokens = await generateTokens(user.id, user.role);
  await prisma.user.update({ where: { id: user.id }, data: { refreshToken: tokens.refreshToken } });
  return tokens;
}

export async function getCurrentUser(accessToken: string) {
  const payload = jwt.verify(accessToken, env.jwtAccessSecret) as { sub: string };
  return prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, role: true, name: true } });
}

async function generateTokens(userId: string, role: UserRole): Promise<AuthTokens> {
  const accessToken = jwt.sign({ sub: userId, role }, env.jwtAccessSecret, { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN ?? "15m" });
  const refreshToken = jwt.sign({ sub: userId, role }, env.jwtRefreshSecret, { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN ?? "7d" });
  return { accessToken, refreshToken };
}
