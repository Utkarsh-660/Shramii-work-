import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import "./index.css";
import Layout from "./Layout";
import AdminLayout from "./layouts/AdminLayout";
import AgentLayout from "./layouts/AgentLayout";
import CustomerLayout from "./layouts/CustomerLayout";
import Login from "./login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AgentManagementPage from "./pages/admin/Agentmanagementpage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AgentDashboard from "./pages/agent/AgentDashboard";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CreateOrderPage from "./pages/customer/CreateOrderPage";
import CustomerOrderDetailPage from "./pages/customer/CustomerOrderDetailPage";
import CustomerOrdersPage from "./pages/customer/CustomerOrdersPage";
import LandingPage from "./pages/LandingPage";
import Signup from "./Signup";
import { store } from "./store/store";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<LandingPage />} />
            <Route path="signup" element={<Signup />} />
            <Route path="login" element={<Login />} />

            <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
              <Route path="customer" element={<CustomerLayout />}>
                <Route path="dashboard" element={<CustomerDashboard />} />
                <Route path="orders" element={<CustomerOrdersPage />} />
                <Route path="orders/new" element={<CreateOrderPage />} />
                <Route path="orders/:id" element={<CustomerOrderDetailPage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
              <Route path="admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="agents" element={<AgentManagementPage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["AGENT"]} />}>
              <Route path="agent" element={<AgentLayout />}>
                <Route path="dashboard" element={<AgentDashboard />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
