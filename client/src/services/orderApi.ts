import type {
  AdminOrdersResponse,
  CreateOrderPayload,
  OrderResponse,
  OrderStatus,
  OrdersResponse,
} from "../types/order.types";
import { apiRequest } from "../utils/api";

export function createOrderApi(payload: CreateOrderPayload): Promise<OrderResponse> {
  return apiRequest<OrderResponse>("/api/v1/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getMyOrdersApi(): Promise<OrdersResponse> {
  return apiRequest<OrdersResponse>("/api/v1/orders/my", {
    method: "GET",
  });
}

export function getOrderByIdApi(orderId: string): Promise<OrderResponse> {
  return apiRequest<OrderResponse>(`/api/v1/orders/${encodeURIComponent(orderId)}`, {
    method: "GET",
  });
}

export function getAdminOrdersApi(): Promise<AdminOrdersResponse> {
  return apiRequest<AdminOrdersResponse>("/api/v1/admin/orders", {
    method: "GET",
  });
}

export function getAgentOrdersApi(): Promise<AdminOrdersResponse> {
  return apiRequest<AdminOrdersResponse>("/api/v1/agent/orders", {
    method: "GET",
  });
}

export function updateOrderStatusApi(
  orderId: string,
  status: OrderStatus
): Promise<OrderResponse> {
  return apiRequest<OrderResponse>(
    `/api/v1/agent/orders/${encodeURIComponent(orderId)}/status`,
    { method: "PATCH", body: JSON.stringify({ status }) }
  );
}
