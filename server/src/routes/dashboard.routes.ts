import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.middleware";

const dashboardRouter = Router();

dashboardRouter.use(requireAuth);

dashboardRouter.get("/customer", requireRole("CUSTOMER"), (req, res) => {
  res.status(200).json({
    message: "Customer dashboard access granted",
    role: req.user?.role,
  });
});

dashboardRouter.get("/admin", requireRole("ADMIN"), (req, res) => {
  res.status(200).json({
    message: "Admin dashboard access granted",
    role: req.user?.role,
  });
});

dashboardRouter.get("/agent", requireRole("AGENT"), (req, res) => {
  res.status(200).json({
    message: "Agent dashboard access granted",
    role: req.user?.role,
  });
});

export default dashboardRouter;
