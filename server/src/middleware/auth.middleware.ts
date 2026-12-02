import type { NextFunction, Request, Response } from "express";
import type { UserRole } from "../types/auth.types";
import { AppError } from "../utils/apiError";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "../utils/jwt";

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = req.cookies?.[AUTH_COOKIE_NAME] as string | undefined;
  if (!token) {
    throw new AppError(401, "Authentication required");
  }

  req.user = verifyAuthToken(token);
  next();
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError(401, "Authentication required");
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(403, "Access denied: insufficient permissions");
    }

    next();
  };
}
