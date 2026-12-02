import type { UserRole } from "../types/auth.types";

const ROLE_DASHBOARD_PATHS: Record<UserRole, string> = {
  CUSTOMER: "/customer/dashboard",
  ADMIN: "/admin/dashboard",
  AGENT: "/agent/dashboard",
};

export function getDashboardPath(role: UserRole): string {
  return ROLE_DASHBOARD_PATHS[role];
}
