export type UserRole = "CUSTOMER" | "ADMIN" | "AGENT";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
  phone?: string;
  vehicle?: string;
}

export type PublicUser = Omit<User, "passwordHash">;

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
