import { Router } from "express";
import {
  assignOrderHandler,
  createAgentHandler,
  getAgentsHandler,
  getAllOrdersHandler,
} from "../controllers/admin.controller";
import { requireAuth, requireRole } from "../middleware/auth.middleware";

const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("ADMIN"));

adminRouter.get("/orders", getAllOrdersHandler);
adminRouter.patch("/orders/:id/assign", assignOrderHandler);
adminRouter.get("/agents", getAgentsHandler);
adminRouter.post("/agents", createAgentHandler);

export default adminRouter;
