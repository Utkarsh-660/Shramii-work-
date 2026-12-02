import { Router } from "express";
import {
  createOrderHandler,
  getMyOrdersHandler,
  getOrderByIdHandler,
} from "../controllers/order.controller";
import { requireAuth, requireRole } from "../middleware/auth.middleware";

const orderRouter = Router();

orderRouter.use(requireAuth, requireRole("CUSTOMER"));

orderRouter.post("/", createOrderHandler);
orderRouter.get("/my", getMyOrdersHandler);
orderRouter.get("/:id", getOrderByIdHandler);

export default orderRouter;
