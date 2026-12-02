import { Router } from "express";
import {
  getAgentOrdersHandler,
  updateOrderStatusHandler,
} from "../controllers/agent.controller";
import { requireAuth, requireRole } from "../middleware/auth.middleware";

const agentRouter = Router();

agentRouter.use(requireAuth, requireRole("AGENT"));

agentRouter.get("/orders", getAgentOrdersHandler);
agentRouter.patch("/orders/:id/status", updateOrderStatusHandler);

export default agentRouter;
