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

import OrderOverviewPage from "./pages/orders/OrderOverviewPage";
import AllOrdersPage from "./pages/orders/AllOrdersPage";
import CreateOrderPage from "./pages/orders/CreateOrderPage";
import ProductionOrdersPage from "./pages/orders/ProductionOrdersPage";
import DispatchDeliveryPage from "./pages/orders/DispatchDeliveryPage";
import ExceptionsAfterSalesPage from "./pages/orders/ExceptionsAfterSalesPage";
import OrderReportsHistoryPage from "./pages/orders/OrderReportsHistoryPage";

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

          <Route
            path="/home"
            element={<HomeLayout />}
          >
            <Route
              index
              element={<HomePage />}
            />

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