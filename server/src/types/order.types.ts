export const PACKAGE_TYPES = [
  "Documents",
  "Electronics",
  "Clothing",
  "Food / Groceries",
  "Other",
] as const;

export type PackageType = (typeof PACKAGE_TYPES)[number];

export type OrderStatus =
  | "PENDING"
  | "ASSIGNED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "CANCELLED";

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

export interface OrderCustomerInfo {
  id: string;
  name: string;
  email: string;
}

export interface AdminOrder extends Order {
  customer: OrderCustomerInfo | null;
}

export interface CreateOrderInput {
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

export const AGENT_STATUS_TRANSITIONS: Partial<Record<OrderStatus, OrderStatus>> = {
  ASSIGNED: "PICKED_UP",
  PICKED_UP: "IN_TRANSIT",
  IN_TRANSIT: "DELIVERED",
};

export const AGENT_UPDATABLE_STATUSES = [
  "PICKED_UP",
  "IN_TRANSIT",
  "DELIVERED",
] as const;
