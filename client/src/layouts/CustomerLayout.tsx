import { Link, Outlet, useNavigate } from "react-router-dom";
import { logoutUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function CustomerLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F7F0E8] text-[#1C1B19]">
      <header className="border-b border-[#1C1B19]/15 bg-[#FBF7F2]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-sm font-semibold tracking-widest uppercase">
              Shramii
            </Link>
            <span className="border border-[#41594A]/30 bg-[#41594A]/10 px-2.5 py-0.5 text-xs font-medium text-[#41594A]">
              Customer Portal
            </span>
          </div>
          <nav className="flex items-center gap-5 text-sm">
            <Link
              to="/customer/dashboard"
              className="text-[#4A4640] transition-colors hover:text-[#1C1B19]"
            >
              Dashboard
            </Link>
            <Link
              to="/customer/orders"
              className="text-[#4A4640] transition-colors hover:text-[#1C1B19]"
            >
              My Orders
            </Link>
            <Link
              to="/customer/orders/new"
              className="text-[#4A4640] transition-colors hover:text-[#1C1B19]"
            >
              New Order
            </Link>
            <span className="hidden text-[#4A4640] sm:inline">{user?.name}</span>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="bg-[#1C1B19] px-3.5 py-1.5 text-xs font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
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
