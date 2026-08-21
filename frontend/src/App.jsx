import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import {
  AnimatePresence,
} from "framer-motion";

/* ========================================
   COMPANY MANAGEMENT CONTEXT
   ======================================== */

import {
  CompanyManagementProvider,
} from "./context/CompanyManagementContext";

/* ========================================
   AUTH
   ======================================== */

import WelcomePage from "./pages/auth/WelcomePage";
import LoginPage from "./pages/auth/LoginPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import RequestAccessPage from "./pages/auth/RequestAccessPage";

/* ========================================
   HOME
   ======================================== */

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
import StockEntryPage from "./pages/inventory/StockEntryPage";
import StockIssueConsumptionPage from "./pages/inventory/StockIssueConsumptionPage";
import StockTransferPage from "./pages/inventory/StockTransferPage";
import LowStockAlertsPage from "./pages/inventory/LowStockAlertsPage";
import InventoryHistoryPage from "./pages/inventory/InventoryHistoryPage";

/* ========================================
   SALES
   ======================================== */

import SalesOverviewPage from "./pages/sales/SalesOverviewPage";
import SalesOrdersPage from "./pages/sales/SalesOrdersPage";
import CustomersPage from "./pages/sales/CustomersPage";
import QuotationsPage from "./pages/sales/QuotationsPage";
import InvoicesPage from "./pages/sales/InvoicesPage";
import PaymentsReceivablesPage from "./pages/sales/PaymentsReceivablesPage";
import SalesReturnsPage from "./pages/sales/SalesReturnsPage";
import SalesHistoryPage from "./pages/sales/SalesHistoryPage";

/* ========================================
   PURCHASE
   ======================================== */

import PurchaseOverviewPage from "./pages/purchase/PurchaseOverviewPage";
import PurchaseOrdersPage from "./pages/purchase/PurchaseOrdersPage";
import SuppliersPage from "./pages/purchase/SuppliersPage";
import PurchaseRequestsPage from "./pages/purchase/PurchaseRequestsPage";
import PurchaseEntryGRNPage from "./pages/purchase/PurchaseEntryGRNPage";
import PurchaseReturnsPage from "./pages/purchase/PurchaseReturnsPage";
import PaymentsPayablesPage from "./pages/purchase/PaymentsPayablesPage";
import PurchaseHistoryPage from "./pages/purchase/PurchaseHistoryPage";

/* ========================================
   CRM
   ======================================== */

import CRMOverviewPage from "./pages/crm/CRMOverviewPage";
import BusinessContactsPage from "./pages/crm/BusinessContactsPage";
import LeadsOpportunitiesPage from "./pages/crm/LeadsOpportunitiesPage";
import FollowUpsActivitiesPage from "./pages/crm/FollowUpsActivitiesPage";
import RelationshipHistoryPage from "./pages/crm/RelationshipHistoryPage";

/* ========================================
   REPORTS & ANALYTICS
   ======================================== */

import AnalyticsOverviewPage from "./pages/reports/AnalyticsOverviewPage";
import SalesRevenueAnalyticsPage from "./pages/reports/SalesRevenueAnalyticsPage";
import ProductionAnalyticsPage from "./pages/reports/ProductionAnalyticsPage";
import InventoryAnalyticsPage from "./pages/reports/InventoryAnalyticsPage";
import PurchaseSupplierAnalyticsPage from "./pages/reports/PurchaseSupplierAnalyticsPage";
import CRMCustomerAnalyticsPage from "./pages/reports/CRMCustomerAnalyticsPage";
import CustomReportsExportsPage from "./pages/reports/CustomReportsExportsPage";

/* ========================================
   AI BUSINESS ASSISTANT
   ======================================== */

import AIBusinessAssistantPage from "./pages/ai/AIBusinessAssistantPage";

/* ========================================
   NOTIFICATIONS
   ======================================== */

import NotificationsPage from "./pages/notifications/NotificationsPage";

/* ========================================
   SETTINGS
   ======================================== */

import GeneralSettingsPage from "./pages/settings/GeneralSettingsPage";
import SecurityPreferencesPage from "./pages/settings/SecurityPreferencesPage";
import SystemDataSettingsPage from "./pages/settings/SystemDataSettingsPage";

/* ========================================
   USER MANAGEMENT
   ======================================== */

import UserManagementOverviewPage from "./pages/userManagement/UserManagementOverviewPage";
import UsersAccountsPage from "./pages/userManagement/UsersAccountsPage";
import RolesPermissionsPage from "./pages/userManagement/RolesPermissionsPage";
import AccessRequestsActivityPage from "./pages/userManagement/AccessRequestsActivityPage";

/* ========================================
   COMPANY MANAGEMENT
   ======================================== */

import CompanyManagementOverviewPage from "./pages/companyManagement/CompanyManagementOverviewPage";
import CompanyProfileDetailsPage from "./pages/companyManagement/CompanyProfileDetailsPage";
import BranchesLocationsPage from "./pages/companyManagement/BranchesLocationsPage";
import CompanyConfigurationPage from "./pages/companyManagement/CompanyConfigurationPage";

/* ========================================
   ROUTES
   ======================================== */

function AnimatedRoutes() {
  const location =
    useLocation();

  return (
    <div className="route-stage">
      <AnimatePresence
        mode="sync"
        initial={false}
      >
        <Routes
          location={location}
          key={
            location.pathname
          }
        >
          {/* ========================================
              AUTH
              ======================================== */}

          <Route
            path="/"
            element={
              <WelcomePage />
            }
          />

          <Route
            path="/login"
            element={
              <LoginPage />
            }
          />

          <Route
            path="/forgot-password"
            element={
              <ForgotPasswordPage />
            }
          />

          <Route
            path="/request-access"
            element={
              <RequestAccessPage />
            }
          />

          {/* ========================================
              HOME LAYOUT
              ======================================== */}

          <Route
            path="/home"
            element={
              <HomeLayout />
            }
          >
            {/* ========================================
                HOME
                ======================================== */}

            <Route
              index
              element={
                <HomePage />
              }
            />

            {/* ========================================
                ORDERS
                ======================================== */}

            <Route
              path="orders/overview"
              element={
                <OrderOverviewPage />
              }
            />

            <Route
              path="orders/all"
              element={
                <AllOrdersPage />
              }
            />

            <Route
              path="orders/create"
              element={
                <CreateOrderPage />
              }
            />

            <Route
              path="orders/production"
              element={
                <ProductionOrdersPage />
              }
            />

            <Route
              path="orders/dispatch"
              element={
                <DispatchDeliveryPage />
              }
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

            <Route
              path="inventory/stock-entry"
              element={
                <StockEntryPage />
              }
            />

            <Route
              path="inventory/stock-issue"
              element={
                <StockIssueConsumptionPage />
              }
            />

            <Route
              path="inventory/stock-transfer"
              element={
                <StockTransferPage />
              }
            />

            <Route
              path="inventory/low-stock-alerts"
              element={
                <LowStockAlertsPage />
              }
            />

            <Route
              path="inventory/history"
              element={
                <InventoryHistoryPage />
              }
            />

            {/* ========================================
                SALES
                ======================================== */}

            <Route
              path="sales/overview"
              element={
                <SalesOverviewPage />
              }
            />

            <Route
              path="sales/orders"
              element={
                <SalesOrdersPage />
              }
            />

            <Route
              path="sales/customers"
              element={
                <CustomersPage />
              }
            />

            <Route
              path="sales/quotations"
              element={
                <QuotationsPage />
              }
            />

            <Route
              path="sales/invoices"
              element={
                <InvoicesPage />
              }
            />

            <Route
              path="sales/payments"
              element={
                <PaymentsReceivablesPage />
              }
            />

            <Route
              path="sales/returns"
              element={
                <SalesReturnsPage />
              }
            />

            <Route
              path="sales/history"
              element={
                <SalesHistoryPage />
              }
            />

            {/* ========================================
                PURCHASE
                ======================================== */}

            <Route
              path="purchase/overview"
              element={
                <PurchaseOverviewPage />
              }
            />

            <Route
              path="purchase/orders"
              element={
                <PurchaseOrdersPage />
              }
            />

            <Route
              path="purchase/suppliers"
              element={
                <SuppliersPage />
              }
            />

            <Route
              path="purchase/requests"
              element={
                <PurchaseRequestsPage />
              }
            />

            <Route
              path="purchase/grn"
              element={
                <PurchaseEntryGRNPage />
              }
            />

            <Route
              path="purchase/returns"
              element={
                <PurchaseReturnsPage />
              }
            />

            <Route
              path="purchase/payments"
              element={
                <PaymentsPayablesPage />
              }
            />

            <Route
              path="purchase/history"
              element={
                <PurchaseHistoryPage />
              }
            />

            {/* ========================================
                CRM
                ======================================== */}

            <Route
              path="crm/overview"
              element={
                <CRMOverviewPage />
              }
            />

            <Route
              path="crm/contacts"
              element={
                <BusinessContactsPage />
              }
            />

            <Route
              path="crm/leads"
              element={
                <LeadsOpportunitiesPage />
              }
            />

            <Route
              path="crm/activities"
              element={
                <FollowUpsActivitiesPage />
              }
            />

            <Route
              path="crm/history"
              element={
                <RelationshipHistoryPage />
              }
            />

            {/* ========================================
                REPORTS & ANALYTICS
                ======================================== */}

            <Route
              path="reports/overview"
              element={
                <AnalyticsOverviewPage />
              }
            />

            <Route
              path="reports/sales"
              element={
                <SalesRevenueAnalyticsPage />
              }
            />

            <Route
              path="reports/production"
              element={
                <ProductionAnalyticsPage />
              }
            />

            <Route
              path="reports/inventory"
              element={
                <InventoryAnalyticsPage />
              }
            />

            <Route
              path="reports/purchase"
              element={
                <PurchaseSupplierAnalyticsPage />
              }
            />

            <Route
              path="reports/crm"
              element={
                <CRMCustomerAnalyticsPage />
              }
            />

            <Route
              path="reports/custom"
              element={
                <CustomReportsExportsPage />
              }
            />

            {/* ========================================
                AI BUSINESS ASSISTANT
                ======================================== */}

            <Route
              path="ai-assistant"
              element={
                <AIBusinessAssistantPage />
              }
            />

            {/* ========================================
                NOTIFICATIONS
                ======================================== */}

            <Route
              path="notifications"
              element={
                <NotificationsPage />
              }
            />

            {/* ========================================
                SETTINGS
                ======================================== */}

            <Route
              path="settings/general"
              element={
                <GeneralSettingsPage />
              }
            />

            <Route
              path="settings/security"
              element={
                <SecurityPreferencesPage />
              }
            />

            <Route
              path="settings/system"
              element={
                <SystemDataSettingsPage />
              }
            />

            {/* ========================================
                USER MANAGEMENT
                ======================================== */}

            <Route
              path="user-management/overview"
              element={
                <UserManagementOverviewPage />
              }
            />

            <Route
              path="user-management/users"
              element={
                <UsersAccountsPage />
              }
            />

            <Route
              path="user-management/roles"
              element={
                <RolesPermissionsPage />
              }
            />

            <Route
              path="user-management/access-activity"
              element={
                <AccessRequestsActivityPage />
              }
            />

            {/* ========================================
                COMPANY MANAGEMENT
                ======================================== */}

            <Route
              path="company-management/overview"
              element={
                <CompanyManagementOverviewPage />
              }
            />

            <Route
              path="company-management/details-documents"
              element={
                <CompanyProfileDetailsPage />
              }
            />

            <Route
              path="company-management/locations"
              element={
                <BranchesLocationsPage />
              }
            />

            <Route
              path="company-management/configuration"
              element={
                <CompanyConfigurationPage />
              }
            />
          </Route>
        </Routes>
      </AnimatePresence>
    </div>
  );
}

/* ========================================
   APP
   ======================================== */

function App() {
  return (
    <BrowserRouter>
      <CompanyManagementProvider>
        <AnimatedRoutes />
      </CompanyManagementProvider>
    </BrowserRouter>
  );
}

export default App;