import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../../components/StatusBadge";
import { getMyOrdersApi } from "../../services/orderApi";
import { useAppSelector } from "../../store/hooks";
import type { Order } from "../../types/order.types";

export default function CustomerDashboard() {
  const user = useAppSelector((state) => state.auth.user);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getMyOrdersApi();
        setOrders(res.orders);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const total = orders.length;
  const pending = orders.filter((o) => o.status === "PENDING").length;
  const delivered = orders.filter((o) => o.status === "DELIVERED").length;
  const recent = [...orders]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  const stats = [
    { label: "Total Orders", value: total },
    { label: "Pending Orders", value: pending },
    { label: "Delivered Orders", value: delivered },
  ];

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Customer Dashboard
          </p>
          <h1 className="mt-3 font-serif text-3xl text-[#1C1B19]">
            Welcome, {user?.name}
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/customer/orders/new"
            className="bg-[#1C1B19] px-5 py-2.5 text-sm font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
          >
            Create New Order
          </Link>
          <Link
            to="/customer/orders"
            className="border border-[#1C1B19]/25 px-5 py-2.5 text-sm font-medium text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
          >
            My Orders
          </Link>
        </div>
      </div>

      {error && (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-6">
            <p className="text-xs uppercase tracking-wider text-[#5C574F]">{s.label}</p>
            <p className="mt-2 font-serif text-4xl">{loading ? "–" : s.value}</p>
          </div>
        ))}
      </div>

      <div className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
          Recent Orders
        </h2>
        {!loading && recent.length === 0 && (
          <p className="mt-4 text-sm text-[#4A4640]">No orders yet.</p>
        )}
        <ul className="mt-4 divide-y divide-[#1C1B19]/10">
          {recent.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <Link
                  to={`/customer/orders/${o.id}`}
                  className="font-mono text-sm font-semibold underline-offset-4 hover:underline"
                >
                  {o.id}
                </Link>
                <p className="text-xs text-[#4A4640]">
                  {o.packageType} · {new Date(o.createdAt).toLocaleDateString()}
                </p>
              </div>
              <StatusBadge status={o.status} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
