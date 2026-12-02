export type UserRole = "CUSTOMER" | "ADMIN" | "AGENT";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  phone?: string;
  vehicle?: string;
}

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: AuthUser;
}

export interface AgentsResponse {
  agents: AuthUser[];
}

export interface CreateAgentPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  vehicle: string;
}

export interface CreateAgentResponse {
  agent: AuthUser;
}
