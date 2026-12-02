import type { Request, Response } from "express";
import { z } from "zod";
import {
  getOrdersByAgent,
  updateOrderStatusForAgent,
} from "../services/order.service";
import { AGENT_UPDATABLE_STATUSES } from "../types/order.types";
import { AppError } from "../utils/apiError";

export async function getAgentOrdersHandler(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }
  const orders = await getOrdersByAgent(req.user.sub);
  res.status(200).json({ orders });
}

const updateStatusSchema = z.object({
  status: z.enum(AGENT_UPDATABLE_STATUSES, {
    message: "Status must be PICKED_UP, IN_TRANSIT or DELIVERED",
  }),
});

export async function updateOrderStatusHandler(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }
  const { status } = updateStatusSchema.parse(req.body);
  const order = await updateOrderStatusForAgent(
    String(req.params.id),
    req.user.sub,
    status
  );
  res.status(200).json({ order });
}
