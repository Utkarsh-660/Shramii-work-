import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import {
  AGENT_STATUS_TRANSITIONS,
  type AdminOrder,
  type CreateOrderInput,
  type Order,
  type OrderStatus,
} from "../types/order.types";
import { AppError } from "../utils/apiError";
import { getAllAgents, getAllPublicUsers } from "./user.service";

const DATA_DIR = path.resolve(__dirname, "../../data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

async function readOrders(): Promise<Order[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      await fs.writeFile(ORDERS_FILE, "[]", "utf-8");
      return [];
    }
    throw error;
  }
}

async function writeOrders(orders: Order[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
}

export async function createOrder(
  customerId: string,
  input: CreateOrderInput
): Promise<Order> {
  const orders = await readOrders();
  const now = new Date().toISOString();

  const newOrder: Order = {
    id: `ORD-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    customerId,
    pickupAddress: input.pickupAddress,
    pickupContactName: input.pickupContactName,
    pickupContactPhone: input.pickupContactPhone,
    deliveryAddress: input.deliveryAddress,
    recipientName: input.recipientName,
    recipientPhone: input.recipientPhone,
    packageType: input.packageType,
    packageDescription: input.packageDescription,
    ...(input.weight !== undefined ? { weight: input.weight } : {}),
    status: "PENDING",
    assignedAgentId: null,
    createdAt: now,
    updatedAt: now,
  };

  orders.unshift(newOrder);
  await writeOrders(orders);

  return newOrder;
}

export async function getOrdersByCustomer(customerId: string): Promise<Order[]> {
  const orders = await readOrders();
  return orders.filter((order) => order.customerId === customerId);
}

export async function getOrderByIdForCustomer(
  orderId: string,
  customerId: string
): Promise<Order> {
  const orders = await readOrders();
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    throw new AppError(404, "Order not found");
  }

  if (order.customerId !== customerId) {
    throw new AppError(403, "You do not have permission to view this order");
  }

  return order;
}

export async function getAllOrdersWithCustomer(): Promise<AdminOrder[]> {
  const [orders, users] = await Promise.all([readOrders(), getAllPublicUsers()]);
  const usersById = new Map(users.map((user) => [user.id, user]));

  return orders.map((order) => {
    const customer = usersById.get(order.customerId);
    return {
      ...order,
      customer: customer
        ? { id: customer.id, name: customer.name, email: customer.email }
        : null,
    };
  });
}

export async function assignOrderToAgent(
  orderId: string,
  agentId: string
): Promise<Order> {
  const [orders, agents] = await Promise.all([readOrders(), getAllAgents()]);

  const order = orders.find((item) => item.id === orderId);
  if (!order) {
    throw new AppError(404, "Order not found");
  }

  if (order.status !== "PENDING") {
    throw new AppError(409, "Only pending orders can be assigned");
  }

  if (!agents.some((agent) => agent.id === agentId)) {
    throw new AppError(404, "Agent not found");
  }

  order.assignedAgentId = agentId;
  order.status = "ASSIGNED";
  order.updatedAt = new Date().toISOString();

  await writeOrders(orders);
  return order;
}

export async function getOrdersByAgent(agentId: string): Promise<AdminOrder[]> {
  const all = await getAllOrdersWithCustomer();
  return all.filter((order) => order.assignedAgentId === agentId);
}

export async function updateOrderStatusForAgent(
  orderId: string,
  agentId: string,
  newStatus: OrderStatus
): Promise<Order> {
  const orders = await readOrders();
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    throw new AppError(404, "Order not found");
  }

  if (order.assignedAgentId !== agentId) {
    throw new AppError(403, "This order is not assigned to you");
  }

  if (AGENT_STATUS_TRANSITIONS[order.status] !== newStatus) {
    throw new AppError(
      400,
      `Invalid status transition from ${order.status} to ${newStatus}`
    );
  }

  order.status = newStatus;
  order.updatedAt = new Date().toISOString();

  await writeOrders(orders);
  return order;
}
