import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import WelcomePage from "./pages/auth/WelcomePage";
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import RequestAccessPage from "./pages/auth/RequestAccessPage";

import HomeLayout from "./layouts/HomeLayout";
import HomePage from "./pages/home/HomePage";

/* ========================================
   ORDERS
   ======================================== */

import OrderOverviewPage from "./pages/orders/OrderOverviewPage";
import AllOrdersPage from "./pages/orders/AllOrdersPage";
import CreateOrderPage from "./pages/orders/CreateOrderPage";
import ProductionOrdersPage from "./pages/orders/ProductionOrdersPage";
import DispatchDeliveryPage from "./pages/orders/DispatchDeliveryPage";
import ExceptionsAfterSalesPage from "./pages/orders/ExceptionsAfterSalesPage";
import OrderReportsHistoryPage from "./pages/orders/OrderReportsHistoryPage";

/* ========================================
   PRODUCTION
   ======================================== */

import ProductionOverviewPage from "./pages/production/ProductionOverviewPage";
import ProductionPlanningPage from "./pages/production/ProductionPlanningPage";
import MachineAllocationPage from "./pages/production/MachineAllocationPage";
import ProductionEntryPage from "./pages/production/ProductionEntryPage";
import WorkInProgressPage from "./pages/production/WorkInProgressPage";
import QualityCheckPage from "./pages/production/QualityCheckPage";
import ProductionHistoryPage from "./pages/production/ProductionHistoryPage";

/* ========================================
   INVENTORY
   ======================================== */

import InventoryOverviewPage from "./pages/inventory/InventoryOverviewPage";
import RawMaterialStockPage from "./pages/inventory/RawMaterialStockPage";
import FinishedGoodsStockPage from "./pages/inventory/FinishedGoodsStockPage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div className="route-stage">
      <AnimatePresence
        mode="sync"
        initial={false}
      >
        <Routes
          location={location}
          key={location.pathname}
        >
          {/* ========================================
              AUTH
              ======================================== */}

          <Route
            path="/"
            element={<WelcomePage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPasswordPage />}
          />

          <Route
            path="/request-access"
            element={<RequestAccessPage />}
          />

          {/* ========================================
              HOME LAYOUT
              ======================================== */}

          <Route
            path="/home"
            element={<HomeLayout />}
          >
            <Route
              index
              element={<HomePage />}
            />

            {/* ========================================
                ORDERS
                ======================================== */}

            <Route
              path="orders/overview"
              element={<OrderOverviewPage />}
            />

            <Route
              path="orders/all"
              element={<AllOrdersPage />}
            />

            <Route
              path="orders/create"
              element={<CreateOrderPage />}
            />

            <Route
              path="orders/production"
              element={<ProductionOrdersPage />}
            />

            <Route
              path="orders/dispatch"
              element={<DispatchDeliveryPage />}
            />

            <Route
              path="orders/exceptions"
              element={
                <ExceptionsAfterSalesPage />
              }
            />

            <Route
              path="orders/reports"
              element={
                <OrderReportsHistoryPage />
              }
            />

            {/* ========================================
                PRODUCTION
                ======================================== */}

            <Route
              path="production/overview"
              element={
                <ProductionOverviewPage />
              }
            />

            <Route
              path="production/planning"
              element={
                <ProductionPlanningPage />
              }
            />

            <Route
              path="production/machines"
              element={
                <MachineAllocationPage />
              }
            />

            <Route
              path="production/entry"
              element={
                <ProductionEntryPage />
              }
            />

            <Route
              path="production/wip"
              element={
                <WorkInProgressPage />
              }
            />

            <Route
              path="production/quality"
              element={
                <QualityCheckPage />
              }
            />

            <Route
              path="production/history"
              element={
                <ProductionHistoryPage />
              }
            />

            {/* ========================================
                INVENTORY
                ======================================== */}

            <Route
              path="inventory/overview"
              element={
                <InventoryOverviewPage />
              }
            />

            <Route
              path="inventory/raw-materials"
              element={
                <RawMaterialStockPage />
              }
            />

            <Route
              path="inventory/finished-goods"
              element={
                <FinishedGoodsStockPage />
              }
            />
          </Route>
        </Routes>
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;