import { useEffect, useState } from "react";
import StatusBadge from "../../components/StatusBadge";
import { getAgentOrdersApi, updateOrderStatusApi } from "../../services/orderApi";
import { useAppSelector } from "../../store/hooks";
import { AGENT_NEXT_STATUS, type AdminOrder } from "../../types/order.types";

export default function AgentDashboard() {
  const user = useAppSelector((state) => state.auth.user);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<AdminOrder | null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAgentOrdersApi();
        setOrders(res.orders);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const openOrder = (order: AdminOrder) => {
    setSelected(order);
    setUpdateError(null);
    setUpdateSuccess(null);
  };

  const handleUpdateStatus = async () => {
    if (!selected) return;
    const next = AGENT_NEXT_STATUS[selected.status];
    if (!next) return;

    setUpdating(true);
    setUpdateError(null);
    setUpdateSuccess(null);
    try {
      const res = await updateOrderStatusApi(selected.id, next);
      const updated: AdminOrder = { ...selected, ...res.order };
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
      setSelected(updated);
      setUpdateSuccess(`Status updated to ${updated.status}`);
    } catch (err: unknown) {
      setUpdateError(err instanceof Error ? err.message : "Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
          Agent Dashboard
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#1C1B19]">
          Welcome, {user?.name}
        </h1>
        <p className="mt-1 text-sm text-[#4A4640]">
          {loading ? "Loading..." : `${orders.length} order(s) assigned to you`}
        </p>
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-8 text-center">
          <p className="text-sm text-[#4A4640]">
            No orders have been assigned to you yet.
          </p>
        </div>
      )}

      {orders.length > 0 && (
        <div className="overflow-x-auto border border-[#1C1B19]/15 bg-[#FBF7F2]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1C1B19]/15 bg-[#F3ECE3] text-xs uppercase tracking-wider text-[#5C574F]">
                <th className="px-4 py-3 font-semibold">Order ID</th>
                <th className="px-4 py-3 font-semibold">Package</th>
                <th className="px-4 py-3 font-semibold">Pickup</th>
                <th className="px-4 py-3 font-semibold">Delivery</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Assigned</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1B19]/10">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#F7F0E8]/60">
                  <td className="whitespace-nowrap px-4 py-3 font-mono font-medium">
                    {order.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[#4A4640]">
                    {order.packageType}
                  </td>
                  <td className="max-w-[180px] truncate px-4 py-3 text-[#4A4640]">
                    {order.pickupAddress}
                  </td>
                  <td className="max-w-[180px] truncate px-4 py-3 text-[#4A4640]">
                    {order.deliveryAddress}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-[#4A4640]">
                    {formatDate(order.updatedAt)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <button
                      type="button"
                      onClick={() => openOrder(order)}
                      className="border border-[#1C1B19]/25 px-3 py-1 text-xs font-medium hover:border-[#1C1B19]"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B19]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="agent-order-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#1C1B19]/20 bg-[#FBF7F2] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
                  Assigned Order
                </p>
                <h2
                  id="agent-order-title"
                  className="mt-1 font-mono text-2xl font-semibold"
                >
                  {selected.id}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="border border-[#1C1B19]/25 px-3 py-1 text-xs font-medium hover:border-[#1C1B19]"
              >
                Close
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge status={selected.status} />
              {AGENT_NEXT_STATUS[selected.status] && (
                <button
                  type="button"
                  disabled={updating}
                  onClick={() => void handleUpdateStatus()}
                  className="bg-[#41594A] px-3.5 py-1.5 text-xs font-medium text-[#F7F0E8] disabled:opacity-60"
                >
                  {updating
                    ? "Updating..."
                    : `Update Status → ${AGENT_NEXT_STATUS[selected.status]}`}
                </button>
              )}
            </div>
            {updateSuccess && (
              <p className="mt-3 border border-[#41594A]/30 bg-[#41594A]/10 px-3 py-2 text-sm text-[#41594A]">
                {updateSuccess}
              </p>
            )}
            {updateError && (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {updateError}
              </p>
            )}

            <div className="mt-6 grid gap-6 border-t border-[#1C1B19]/15 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Pickup
                </h3>
                <p className="mt-2 text-sm">{selected.pickupAddress}</p>
                <p className="mt-1 text-xs text-[#4A4640]">
                  {selected.pickupContactName} · {selected.pickupContactPhone}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Delivery
                </h3>
                <p className="mt-2 text-sm">{selected.deliveryAddress}</p>
                <p className="mt-1 text-xs text-[#4A4640]">
                  {selected.recipientName} · {selected.recipientPhone}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Customer
                </h3>
                <p className="mt-2 text-sm font-medium">
                  {selected.customer?.name ?? "Unknown"}
                </p>
                <p className="mt-0.5 text-xs text-[#4A4640]">
                  {selected.customer?.email}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Package
                </h3>
                <p className="mt-2 text-sm font-medium">{selected.packageType}</p>
                <p className="mt-1 text-sm text-[#4A4640]">
                  {selected.packageDescription}
                </p>
                {selected.weight !== undefined && (
                  <p className="mt-1 text-xs text-[#4A4640]">
                    Weight: {selected.weight} kg
                  </p>
                )}
              </div>
            </div>

            <p className="mt-6 border-t border-[#1C1B19]/15 pt-4 text-xs text-[#4A4640]">
              Created {new Date(selected.createdAt).toLocaleString()} · Assigned{" "}
              {new Date(selected.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
