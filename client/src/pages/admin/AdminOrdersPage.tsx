import { useEffect, useMemo, useState } from "react";
import { assignOrderApi, getAgentsApi } from "../../services/adminApi";
import { getAdminOrdersApi } from "../../services/orderApi";
import type { AuthUser } from "../../types/auth.types";
import StatusBadge from "../../components/StatusBadge";
import {
  ORDER_STATUSES,
  type AdminOrder,
  type OrderStatus,
} from "../../types/order.types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "ALL">("ALL");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [agents, setAgents] = useState<AuthUser[]>([]);
  const [agentsError, setAgentsError] = useState<string | null>(null);
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await getAdminOrdersApi();
        setOrders(res.orders);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    void loadOrders();
  }, []);

  useEffect(() => {
    const loadAgents = async () => {
      try {
        const res = await getAgentsApi();
        setAgents(res.agents);
      } catch (err: unknown) {
        setAgentsError(err instanceof Error ? err.message : "Failed to load agents");
      }
    };

    void loadAgents();
  }, []);

  const openOrder = (order: AdminOrder) => {
    setSelectedOrder(order);
    setSelectedAgentId("");
    setAssignError(null);
  };

  const agentName = (id: string | null) =>
    id ? (agents.find((a) => a.id === id)?.name ?? id) : "Unassigned";

  const handleAssign = async () => {
    if (!selectedOrder || !selectedAgentId) return;
    setAssigning(true);
    setAssignError(null);
    try {
      const res = await assignOrderApi(selectedOrder.id, selectedAgentId);
      const updated: AdminOrder = { ...selectedOrder, ...res.order };
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
      setSelectedOrder(updated);
    } catch (err: unknown) {
      setAssignError(err instanceof Error ? err.message : "Failed to assign order");
    } finally {
      setAssigning(false);
    }
  };

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === "ALL" || order.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;

      const customerName = order.customer?.name.toLowerCase() ?? "";
      return (
        order.id.toLowerCase().includes(query) || customerName.includes(query)
      );
    });
  }, [orders, searchQuery, statusFilter]);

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
          Admin Console
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#1C1B19]">Manage Orders</h1>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 border border-[#1C1B19]/15 bg-[#FBF7F2] p-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by Order ID or Customer Name..."
          aria-label="Search orders"
          className="w-full rounded-lg border border-[#D9D4CB] bg-white px-4 py-2 text-sm text-[#1C1B19] placeholder:text-[#9A948A] outline-none focus:border-[#1C1B19] sm:max-w-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | "ALL")}
          aria-label="Filter by order status"
          className="rounded-lg border border-[#D9D4CB] bg-white px-3 py-2 text-sm text-[#1C1B19] outline-none focus:border-[#1C1B19]"
        >
          <option value="ALL">All Statuses</option>
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <p className="text-sm text-[#4A4640]">Loading all orders...</p>
      )}

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!loading && !error && filteredOrders.length === 0 && (
        <div className="border border-[#1C1B19]/15 bg-[#FBF7F2] p-8 text-center">
          <p className="text-sm text-[#4A4640]">
            {orders.length === 0
              ? "No delivery orders have been placed yet."
              : "No orders match your search or status filter."}
          </p>
        </div>
      )}

      {!loading && !error && filteredOrders.length > 0 && (
        <div className="overflow-x-auto border border-[#1C1B19]/15 bg-[#FBF7F2]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1C1B19]/15 bg-[#F3ECE3] text-xs uppercase tracking-wider text-[#5C574F]">
                <th className="px-4 py-3 font-semibold">Order ID</th>
                <th className="px-4 py-3 font-semibold">Customer Name</th>
                <th className="px-4 py-3 font-semibold">Package Type</th>
                <th className="px-4 py-3 font-semibold">Pickup Address</th>
                <th className="px-4 py-3 font-semibold">Delivery Address</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Created Date</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1C1B19]/10">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#F7F0E8]/60">
                  <td className="whitespace-nowrap px-4 py-3 font-mono font-medium text-[#1C1B19]">
                    {order.id}
                  </td>
                  <td className="px-4 py-3 text-[#1C1B19]">
                    <div>{order.customer?.name ?? "Unknown"}</div>
                    {order.customer?.email && (
                      <div className="text-xs text-[#5C574F]">
                        {order.customer.email}
                      </div>
                    )}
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
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <button
                      type="button"
                      onClick={() => openOrder(order)}
                      className="border border-[#1C1B19]/25 px-3 py-1 text-xs font-medium text-[#1C1B19] transition-colors hover:border-[#1C1B19]"
                    >
                      {order.status === "PENDING" ? "Assign" : "View Details"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B19]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-detail-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#1C1B19]/20 bg-[#FBF7F2] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#5C574F]">
                  Complete Order Details
                </p>
                <h2
                  id="order-detail-title"
                  className="mt-1 font-mono text-2xl font-semibold text-[#1C1B19]"
                >
                  {selectedOrder.id}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="border border-[#1C1B19]/25 px-3 py-1 text-xs font-medium text-[#1C1B19] hover:border-[#1C1B19]"
              >
                Close
              </button>
            </div>

            {selectedOrder.status === "PENDING" && (
              <div className="mt-6 border-t border-[#1C1B19]/15 pt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Assign to an Agent
                </h3>
                {agentsError ? (
                  <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    Could not load agents: {agentsError}
                  </p>
                ) : agents.length === 0 ? (
                  <p className="mt-2 text-sm text-[#4A4640]">
                    No registered agents. Add one in Agents first.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {agents.map((agent) => (
                      <li key={agent.id}>
                        <label
                          className={`flex cursor-pointer items-center gap-3 border px-3 py-2 text-sm ${
                            selectedAgentId === agent.id
                              ? "border-[#1C1B19] bg-white"
                              : "border-[#1C1B19]/15 hover:border-[#1C1B19]/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="agent"
                            value={agent.id}
                            checked={selectedAgentId === agent.id}
                            onChange={() => setSelectedAgentId(agent.id)}
                          />
                          <span className="font-medium text-[#1C1B19]">{agent.name}</span>
                          <span className="text-xs text-[#5C574F]">
                            {agent.phone ?? ""}
                            {agent.vehicle ? ` · ${agent.vehicle}` : ""}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
                {assignError && (
                  <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                    {assignError}
                  </p>
                )}
                <button
                  type="button"
                  disabled={!selectedAgentId || assigning}
                  onClick={() => void handleAssign()}
                  className="mt-4 bg-[#1C1B19] px-4 py-2 text-sm font-medium text-[#F7F0E8] disabled:opacity-50"
                >
                  {assigning ? "Assigning..." : "Assign Order"}
                </button>
              </div>
            )}

            <div className="mt-6 grid gap-6 border-t border-[#1C1B19]/15 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Customer
                </h3>
                <p className="mt-2 text-sm font-medium text-[#1C1B19]">
                  {selectedOrder.customer?.name ?? "Unknown"}
                </p>
                <p className="mt-0.5 text-xs text-[#4A4640]">
                  {selectedOrder.customer?.email ?? selectedOrder.customerId}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Status &amp; Timestamps
                </h3>
                <p className="mt-2 text-sm font-medium text-[#1C1B19]">
                  {selectedOrder.status}
                </p>
                <p className="mt-0.5 text-xs text-[#4A4640]">
                  Created: {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Pickup Details
                </h3>
                <p className="mt-2 text-sm text-[#1C1B19]">
                  {selectedOrder.pickupAddress}
                </p>
                <p className="mt-1 text-xs text-[#4A4640]">
                  {selectedOrder.pickupContactName} ·{" "}
                  {selectedOrder.pickupContactPhone}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                  Delivery Details
                </h3>
                <p className="mt-2 text-sm text-[#1C1B19]">
                  {selectedOrder.deliveryAddress}
                </p>
                <p className="mt-1 text-xs text-[#4A4640]">
                  {selectedOrder.recipientName} · {selectedOrder.recipientPhone}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#1C1B19]/15 pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#41594A]">
                Package Details
              </h3>
              <p className="mt-2 text-sm font-medium text-[#1C1B19]">
                {selectedOrder.packageType}
              </p>
              <p className="mt-1 text-sm text-[#4A4640]">
                {selectedOrder.packageDescription}
              </p>
              {selectedOrder.weight !== undefined && (
                <p className="mt-1 text-xs text-[#4A4640]">
                  Weight: {selectedOrder.weight} kg
                </p>
              )}
              <p className="mt-1 text-xs text-[#4A4640]">
                Assigned Agent: {agentName(selectedOrder.assignedAgentId)}
              </p>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
