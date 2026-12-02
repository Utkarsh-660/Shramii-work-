import type {
  AuthResponse,
  LoginPayload,
  SignupPayload,
} from "../types/auth.types";
import { apiRequest } from "../utils/api";

export function signupApi(payload: SignupPayload): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
    skipAuthRedirect: true,
  });
}

export function loginApi(payload: LoginPayload): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
    skipAuthRedirect: true,
  });
}

export function logoutApi(): Promise<{ message: string }> {
  return apiRequest<{ message: string }>("/api/v1/auth/logout", {
    method: "POST",
  });
}

export function getMeApi(): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/auth/me", {
    method: "GET",
    skipAuthRedirect: true,
  });
}
