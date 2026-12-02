import { Link, Outlet, useNavigate } from "react-router-dom";
import { logoutUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function AdminLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F7F0E8] text-[#1C1B19]">
      <header className="border-b border-[#1C1B19]/15 bg-[#1C1B19] text-[#F7F0E8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm font-semibold tracking-widest uppercase">
              Shramii
            </Link>
            <span className="border border-[#F7F0E8]/25 px-2.5 py-0.5 text-xs font-medium">
              Admin Console
            </span>
          </div>
          <nav className="flex items-center gap-5 text-sm">
            <Link to="/admin/dashboard" className="text-[#F7F0E8]/80 hover:text-[#F7F0E8]">
              Dashboard
            </Link>
            <Link to="/admin/orders" className="text-[#F7F0E8]/80 hover:text-[#F7F0E8]">
              Manage Orders
            </Link>
            <Link to="/admin/agents" className="text-[#F7F0E8]/80 hover:text-[#F7F0E8]">
              Agents
            </Link>
            <span className="hidden text-[#F7F0E8]/75 sm:inline">{user?.name}</span>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="bg-[#F7F0E8] px-3.5 py-1.5 text-xs font-medium text-[#1C1B19] transition-opacity hover:opacity-90"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
