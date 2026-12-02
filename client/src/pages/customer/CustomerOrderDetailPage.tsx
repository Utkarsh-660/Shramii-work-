import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOrderByIdApi } from "../../services/orderApi";
import StatusBadge from "../../components/StatusBadge";
import StatusTimeline from "../../components/StatusTimeline";
import type { AssignedAgent, Order } from "../../types/order.types";

export default function CustomerOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [agent, setAgent] = useState<AssignedAgent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Order ID is missing");
      setLoading(false);
      return;
    }

    const loadOrder = async () => {
      try {
        const res = await getOrderByIdApi(id);
        setOrder(res.order);
        setAgent(res.assignedAgent ?? null);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    void loadOrder();
  }, [id]);

  if (loading) {
    return <p className="text-sm text-[#4A4640]">Loading order details...</p>;
  }

  if (error || !order) {
    return (
      <div className="space-y-4">
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error ?? "Order not found"}
        </p>
        <Link to="/customer/orders" className="text-sm font-medium underline underline-offset-4">
          Back to My Orders
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6 border border-[#1C1B19]/15 bg-[#FBF7F2] p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
            Order Details
          </p>
          <h1 className="mt-1 font-mono text-2xl font-semibold text-[#1C1B19]">
            {order.id}
          </h1>
          <p className="mt-1 text-xs text-[#4A4640]">
            Ordered on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid gap-6 border-t border-[#1C1B19]/15 pt-6 sm:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
            Pickup Details
          </h2>
          <p className="mt-2 text-sm text-[#1C1B19]">{order.pickupAddress}</p>
          <p className="mt-1 text-xs text-[#4A4640]">
            {order.pickupContactName} · {order.pickupContactPhone}
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
            Delivery Details
          </h2>
          <p className="mt-2 text-sm text-[#1C1B19]">{order.deliveryAddress}</p>
          <p className="mt-1 text-xs text-[#4A4640]">
            {order.recipientName} · {order.recipientPhone}
          </p>
        </div>
      </div>

      <div className="border-t border-[#1C1B19]/15 pt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
          Package Details
        </h2>
        <p className="mt-2 text-sm font-medium text-[#1C1B19]">{order.packageType}</p>
        <p className="mt-1 text-sm text-[#4A4640]">{order.packageDescription}</p>
        {order.weight !== undefined && (
          <p className="mt-1 text-xs text-[#4A4640]">Weight: {order.weight} kg</p>
        )}
      </div>

      <div className="border-t border-[#1C1B19]/15 pt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
          Delivery Agent
        </h2>
        {agent ? (
          <p className="mt-2 text-sm text-[#1C1B19]">
            {agent.name} · <span className="text-[#4A4640]">{agent.email}</span>
          </p>
        ) : (
          <p className="mt-2 text-sm text-[#4A4640]">No agent assigned yet.</p>
        )}
      </div>

      <div className="border-t border-[#1C1B19]/15 pt-6">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#41594A]">
          Status Timeline
        </h2>
        <StatusTimeline status={order.status} />
      </div>

      <div className="border-t border-[#1C1B19]/15 pt-6">
        <Link
          to="/customer/orders"
          className="border border-[#1C1B19]/25 px-4 py-2 text-xs font-medium text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
        >
          Back to My Orders
        </Link>
      </div>
    </section>
  );
}
