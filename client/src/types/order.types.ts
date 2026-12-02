export const PACKAGE_TYPES = [
  "Documents",
  "Electronics",
  "Clothing",
  "Food / Groceries",
  "Other",
] as const;

export type PackageType = (typeof PACKAGE_TYPES)[number];

export const ORDER_STATUSES = [
  "PENDING",
  "ASSIGNED",
  "PICKED_UP",
  "IN_TRANSIT",
  "DELIVERED",
  "CANCELLED",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface Order {
  id: string;
  customerId: string;
  pickupAddress: string;
  pickupContactName: string;
  pickupContactPhone: string;
  deliveryAddress: string;
  recipientName: string;
  recipientPhone: string;
  packageType: PackageType;
  packageDescription: string;
  weight?: number;
  status: OrderStatus;
  assignedAgentId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderPayload {
  pickupAddress: string;
  pickupContactName: string;
  pickupContactPhone: string;
  deliveryAddress: string;
  recipientName: string;
  recipientPhone: string;
  packageType: PackageType;
  packageDescription: string;
  weight?: number;
}

export interface AssignedAgent {
  id: string;
  name: string;
  email: string;
}

export interface OrderCustomerInfo {
  id: string;
  name: string;
  email: string;
}

export interface AdminOrder extends Order {
  customer: OrderCustomerInfo | null;
}

export interface OrderResponse {
  order: Order;
  assignedAgent?: AssignedAgent | null;
}

export interface OrdersResponse {
  orders: Order[];
}

export interface AdminOrdersResponse {
  orders: AdminOrder[];
}

export const AGENT_NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  ASSIGNED: "PICKED_UP",
  PICKED_UP: "IN_TRANSIT",
  IN_TRANSIT: "DELIVERED",
};
