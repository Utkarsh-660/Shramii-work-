import type { Request, Response } from "express";
import { assignOrderToAgent, getAllOrdersWithCustomer } from "../services/order.service";
import { z } from "zod";
import { createAgent, getAllAgents } from "../services/user.service";

export async function getAllOrdersHandler(
  _req: Request,
  res: Response
): Promise<void> {
  const orders = await getAllOrdersWithCustomer();
  res.status(200).json({ orders });
}

export async function getAgentsHandler(
  _req: Request,
  res: Response
): Promise<void> {
  const agents = await getAllAgents();
  res.status(200).json({ agents });
}

const createAgentSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{7,15}$/, "Please enter a valid phone number"),
  vehicle: z.string().trim().min(2, "Vehicle details are required"),
});

export async function createAgentHandler(
  req: Request,
  res: Response
): Promise<void> {
  const parsed = createAgentSchema.parse(req.body);
  const agent = await createAgent(parsed);
  res.status(201).json({ agent });
}

const assignOrderSchema = z.object({
  agentId: z.string().min(1, "Agent is required"),
});

export async function assignOrderHandler(
  req: Request,
  res: Response
): Promise<void> {
  const { agentId } = assignOrderSchema.parse(req.body);
  const order = await assignOrderToAgent(String(req.params.id), agentId);
  res.status(200).json({ order });
}
