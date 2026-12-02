import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrdersApi } from "../../services/orderApi";
import StatusBadge from "../../components/StatusBadge";
import type { Order } from "../../types/order.types";

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await getMyOrdersApi();
        setOrders(res.orders);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    void loadOrders();
  }, []);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Customer Orders
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#1C1B19]">My Delivery Orders</h1>
        </div>
        <Link
          to="/customer/orders/new"
          className="bg-[#1C1B19] px-5 py-2.5 text-sm font-medium text-[#F7F0E8] transition-opacity hover:opacity-90"
        >
          + New Order
        </Link>
      </div>

      {loading && <p className="text-sm text-[#4A4640]">Loading orders...</p>}
      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-8 text-center">
          <p className="text-sm text-[#4A4640]">You have not placed any delivery orders yet.</p>
          <Link
            to="/customer/orders/new"
            className="mt-4 inline-block bg-[#1C1B19] px-5 py-2 text-sm font-medium text-[#F7F0E8]"
          >
            Create your first order
          </Link>
        </div>
      )}

      {!loading && orders.length > 0 && (
        <div className="overflow-x-auto border border-[#1C1B19]/15 bg-[#FBF7F2]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#1C1B19]/15 text-xs uppercase tracking-wider text-[#5C574F]">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Package</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-[#1C1B19]/10 last:border-0">
                  <td className="px-4 py-3 font-mono font-semibold">{order.id}</td>
                  <td className="px-4 py-3">{order.packageType}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/customer/orders/${order.id}`}
                      className="border border-[#1C1B19]/25 px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#1C1B19]"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
