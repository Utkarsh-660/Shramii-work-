import type { Request, Response } from "express";
import { createOrderSchema } from "../schemas/order.schema";
import {
  createOrder,
  getOrderByIdForCustomer,
  getOrdersByCustomer,
} from "../services/order.service";
import { findUserById } from "../services/user.service";
import { AppError } from "../utils/apiError";

export async function createOrderHandler(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }

  const parsed = createOrderSchema.parse(req.body);
  const order = await createOrder(req.user.sub, parsed);

  res.status(201).json({ order });
}

export async function getMyOrdersHandler(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }

  const orders = await getOrdersByCustomer(req.user.sub);
  res.status(200).json({ orders });
}

export async function getOrderByIdHandler(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }

  const orderId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  if (!orderId) {
    throw new AppError(400, "Order ID is required");
  }

  const order = await getOrderByIdForCustomer(orderId, req.user.sub);

  let assignedAgent: { id: string; name: string; email: string } | null = null;
  if (order.assignedAgentId) {
    const agent = await findUserById(order.assignedAgentId);
    if (agent) {
      assignedAgent = { id: agent.id, name: agent.name, email: agent.email };
    }
  }

  res.status(200).json({ order, assignedAgent });
}
