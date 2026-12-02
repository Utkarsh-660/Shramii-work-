import { Link } from "react-router-dom";
import { logoutUser } from "../store/authSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { getDashboardPath } from "../utils/roleRedirect";

interface NavItem {
  label: string;
  href: string;
}

const isLoggedIn: NavItem[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Orders", href: "/customer/orders" },
  { label: "Profile", href: "/profile" },
];

const isLoggedOut: NavItem[] = [
  { label: "Signup", href: "/signup" },
  { label: "Login", href: "/login" },
];

interface NavbarProps {
  showSectionLinks?: boolean;
}

export default function Navbar({ showSectionLinks = false }: NavbarProps) {
  const dispatch = useAppDispatch();
  const { user, status } = useAppSelector((state) => state.auth);
  const authenticated = status === "authenticated" && Boolean(user);
  const navItems = authenticated
    ? isLoggedIn.map((item) =>
        item.label === "Dashboard" && user
          ? { ...item, href: getDashboardPath(user.role) }
          : item
      )
    : isLoggedOut;

  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-10">
      <Link
        to="/"
        className="justify-self-start text-sm font-semibold tracking-widest uppercase text-[#1C1B19]"
      >
        Shramii
      </Link>

      {showSectionLinks ? (
        <nav className="flex items-center justify-center gap-6 text-sm text-[#4A4640]">
          <a href="#overview" className="transition-colors hover:text-[#1C1B19]">
            Overview
          </a>
          <a href="#features" className="transition-colors hover:text-[#1C1B19]">
            Features
          </a>
          <a href="#contact" className="transition-colors hover:text-[#1C1B19]">
            Contact
          </a>
        </nav>
      ) : (
        <div />
      )}

      <div className="flex items-center justify-end gap-4 justify-self-end text-sm">
        {authenticated ? (
          <>
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-[#4A4640] transition-colors hover:text-[#1C1B19]"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => void dispatch(logoutUser())}
              className="bg-[#1C1B19] px-4 py-1.5 font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
            >
              Logout
            </button>
          </>
        ) : (
          navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={
                item.label === "Login"
                  ? "bg-[#1C1B19] px-4 py-1.5 font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
                  : "border border-[#1C1B19]/25 px-4 py-1.5 font-medium text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
              }
            >
              {item.label}
            </Link>
          ))
        )}
      </div>
    </header>
  );
}
