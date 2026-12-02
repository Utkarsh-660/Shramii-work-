import type { CookieOptions } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { JwtPayload, UserRole } from "../types/auth.types";
import { AppError } from "./apiError";

const VALID_ROLES: UserRole[] = ["CUSTOMER", "ADMIN", "AGENT"];

export const AUTH_COOKIE_NAME = "shramii_token";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError(500, "JWT_SECRET is not configured");
  }
  return secret;
}

export function signAuthToken(payload: JwtPayload): string {
  const expiresIn = (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"];
  return jwt.sign(payload, getJwtSecret(), { expiresIn });
}

export function verifyAuthToken(token: string): JwtPayload {
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      typeof decoded.sub !== "string" ||
      typeof decoded.email !== "string" ||
      typeof decoded.role !== "string" ||
      !VALID_ROLES.includes(decoded.role as UserRole)
    ) {
      throw new AppError(401, "Invalid authentication token");
    }
    return {
      sub: decoded.sub,
      email: decoded.email,
      role: decoded.role as UserRole,
    };
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError(401, "Invalid or expired authentication token");
  }
}

export function getAuthCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}
