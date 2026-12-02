import type { Request, Response } from "express";
import { z } from "zod";
import {
  createCustomer,
  findUserById,
  toPublicUser,
  verifyCredentials,
} from "../services/user.service";
import { AppError } from "../utils/apiError";
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  signAuthToken,
} from "../utils/jwt";

const signupSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function signup(req: Request, res: Response): Promise<void> {
  const parsed = signupSchema.parse(req.body);
  const user = await createCustomer(parsed);

  const token = signAuthToken({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
  res.status(201).json({ user });
}

export async function login(req: Request, res: Response): Promise<void> {
  const parsed = loginSchema.parse(req.body);
  const user = await verifyCredentials(parsed.email, parsed.password);

  const token = signAuthToken({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
  res.status(200).json({ user });
}

export function logout(_req: Request, res: Response): void {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  res.status(200).json({ message: "Logged out successfully" });
}

export async function getMe(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }

  const user = await findUserById(req.user.sub);
  if (!user) {
    throw new AppError(401, "User no longer exists");
  }

  res.status(200).json({ user: toPublicUser(user) });
}
