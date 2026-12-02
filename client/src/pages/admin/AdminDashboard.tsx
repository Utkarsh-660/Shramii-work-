import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../store/hooks";
import { apiRequest } from "../../utils/api";

interface DashboardResponse {
  message: string;
  role: string;
}

export default function AdminDashboard() {
  const user = useAppSelector((state) => state.auth.user);
  const [serverMessage, setServerMessage] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const verifyAccess = async () => {
      try {
        const res = await apiRequest<DashboardResponse>("/api/v1/dashboard/admin");
        setServerMessage(res.message);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to verify access");
      }
    };

    void verifyAccess();
  }, []);

  return (
    <section className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-8">
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
        Admin Dashboard
      </p>
      <h1 className="mt-3 font-serif text-3xl text-[#1C1B19]">
        Welcome, {user?.name}
      </h1>
      <p className="mt-2 text-sm text-[#4A4640]">
        Signed in as {user?.email} ({user?.role})
      </p>
      {serverMessage && (
        <p className="mt-4 inline-block border border-[#41594A]/30 bg-[#41594A]/10 px-3 py-1.5 text-xs text-[#41594A]">
          {serverMessage}
        </p>
      )}
      {error && <p className="mt-4 text-xs text-red-600">{error}</p>}
      <div className="mt-6 border-t border-[#1C1B19]/15 pt-6">
        <Link
          to="/admin/orders"
          className="inline-block bg-[#1C1B19] px-5 py-2.5 text-sm font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
        >
          Manage Orders
        </Link>
      </div>
    </section>
  );
}
