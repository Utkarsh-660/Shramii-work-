import type { OrderResponse } from "../types/order.types";
import type {
  AgentsResponse,
  CreateAgentPayload,
  CreateAgentResponse,
} from "../types/auth.types";
import { apiRequest } from "../utils/api";

export function getAgentsApi(): Promise<AgentsResponse> {
  return apiRequest<AgentsResponse>("/api/v1/admin/agents", { method: "GET" });
}

export function createAgentApi(
  payload: CreateAgentPayload
): Promise<CreateAgentResponse> {
  return apiRequest<CreateAgentResponse>("/api/v1/admin/agents", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function assignOrderApi(
  orderId: string,
  agentId: string
): Promise<OrderResponse> {
  return apiRequest<OrderResponse>(
    `/api/v1/admin/orders/${encodeURIComponent(orderId)}/assign`,
    { method: "PATCH", body: JSON.stringify({ agentId }) }
  );
}
