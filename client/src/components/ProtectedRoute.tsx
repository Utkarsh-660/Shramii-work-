import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import type { UserRole } from "../types/auth.types";
import { getDashboardPath } from "../utils/roleRedirect";

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, status } = useAppSelector((state) => state.auth);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F0E8] text-sm text-[#4A4640]">
        Checking session...
      </div>
    );
  }

  if (status === "unauthenticated" || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return <Outlet />;
}
