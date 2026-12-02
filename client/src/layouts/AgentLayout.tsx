import { Link, Outlet, useNavigate } from "react-router-dom";
import { logoutUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function AgentLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F7F0E8] text-[#1C1B19]">
      <header className="border-b border-[#41594A]/25 bg-[#41594A] text-[#F7F0E8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm font-semibold tracking-widest uppercase">
              Shramii
            </Link>
            <span className="border border-[#F7F0E8]/30 px-2.5 py-0.5 text-xs font-medium">
              Agent Workspace
            </span>
          </div>
          <nav className="flex items-center gap-5 text-sm">
            <Link to="/agent/dashboard" className="font-medium">
              Dashboard
            </Link>
            <span className="text-[#F7F0E8]/80">{user?.name}</span>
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
