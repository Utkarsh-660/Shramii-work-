import type { OrderStatus } from "../types/order.types";

const STYLES: Record<OrderStatus, string> = {
  PENDING: "border-amber-600/30 bg-amber-500/10 text-amber-800",
  ASSIGNED: "border-sky-700/30 bg-sky-500/10 text-sky-800",
  PICKED_UP: "border-indigo-700/30 bg-indigo-500/10 text-indigo-800",
  IN_TRANSIT: "border-purple-700/30 bg-purple-500/10 text-purple-800",
  DELIVERED: "border-[#41594A]/30 bg-[#41594A]/10 text-[#41594A]",
  CANCELLED: "border-red-700/30 bg-red-500/10 text-red-800",
};

export default function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`border px-2.5 py-0.5 text-xs font-medium ${STYLES[status]}`}>
      {status}
    </span>
  );
}
