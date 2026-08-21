import {
  useEffect,
  useState,
} from "react";

import {
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  Bell,
  Bot,
  Building2,
  ChevronDown,
  ClipboardList,
  Factory,
  FileBarChart,
  Home,
  PackageSearch,
  Plus,
  Settings,
  ShoppingCart,
  UserCog,
  Users,
  Warehouse,
} from "lucide-react";

import Logo from "./Logo";

import brandConfig from "../../config/brandConfig";
import featureConfig from "../../config/featureConfig";

function Sidebar() {
  const location =
    useLocation();

  /* ========================================
     ACTIVE ROUTES
     ======================================== */

  const ordersRouteActive =
    location.pathname.startsWith(
      "/home/orders"
    );

  const productionRouteActive =
    location.pathname.startsWith(
      "/home/production"
    );

  const inventoryRouteActive =
    location.pathname.startsWith(
      "/home/inventory"
    );

  const salesRouteActive =
    location.pathname.startsWith(
      "/home/sales"
    );

  const purchaseRouteActive =
    location.pathname.startsWith(
      "/home/purchase"
    );

  const crmRouteActive =
    location.pathname.startsWith(
      "/home/crm"
    );

  const reportsRouteActive =
    location.pathname.startsWith(
      "/home/reports"
    );

  const settingsRouteActive =
    location.pathname.startsWith(
      "/home/settings"
    );

  const userManagementRouteActive =
    location.pathname.startsWith(
      "/home/user-management"
    );

  const companyManagementRouteActive =
    location.pathname.startsWith(
      "/home/company-management"
    );

  /* ========================================
     CURRENT MODULE
     ======================================== */

  const getCurrentModule =
    () => {
      if (
        ordersRouteActive
      ) {
        return "orders";
      }

      if (
        productionRouteActive
      ) {
        return "production";
      }

      if (
        inventoryRouteActive
      ) {
        return "inventory";
      }

      if (
        salesRouteActive
      ) {
        return "sales";
      }

      if (
        purchaseRouteActive
      ) {
        return "purchase";
      }

      if (
        crmRouteActive
      ) {
        return "crm";
      }

      if (
        reportsRouteActive
      ) {
        return "reports";
      }

      if (
        settingsRouteActive
      ) {
        return "settings";
      }

      if (
        userManagementRouteActive
      ) {
        return "userManagement";
      }

      if (
        companyManagementRouteActive
      ) {
        return "companyManagement";
      }

      return null;
    };

  /* ========================================
     ONE OPEN DROPDOWN
     ======================================== */

  const [
    openSection,
    setOpenSection,
  ] = useState(
    getCurrentModule
  );

  const ordersOpen =
    openSection ===
    "orders";

  const productionOpen =
    openSection ===
    "production";

  const inventoryOpen =
    openSection ===
    "inventory";

  const salesOpen =
    openSection ===
    "sales";

  const purchaseOpen =
    openSection ===
    "purchase";

  const crmOpen =
    openSection ===
    "crm";

  const reportsOpen =
    openSection ===
    "reports";

  const settingsOpen =
    openSection ===
    "settings";

  const userManagementOpen =
    openSection ===
    "userManagement";

  const companyManagementOpen =
    openSection ===
    "companyManagement";

  /* ========================================
     AUTO OPEN CURRENT MODULE
     ======================================== */

  useEffect(() => {
    const pathname =
      location.pathname;

    if (
      pathname.startsWith(
        "/home/orders"
      )
    ) {
      setOpenSection(
        "orders"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/production"
      )
    ) {
      setOpenSection(
        "production"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/inventory"
      )
    ) {
      setOpenSection(
        "inventory"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/sales"
      )
    ) {
      setOpenSection(
        "sales"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/purchase"
      )
    ) {
      setOpenSection(
        "purchase"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/crm"
      )
    ) {
      setOpenSection(
        "crm"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/reports"
      )
    ) {
      setOpenSection(
        "reports"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/settings"
      )
    ) {
      setOpenSection(
        "settings"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/user-management"
      )
    ) {
      setOpenSection(
        "userManagement"
      );
      return;
    }

    if (
      pathname.startsWith(
        "/home/company-management"
      )
    ) {
      setOpenSection(
        "companyManagement"
      );
      return;
    }

    setOpenSection(
      null
    );
  }, [
    location.pathname,
  ]);

  /* ========================================
     DROPDOWN CONTROL
     ======================================== */

  const toggleSection = (
    section
  ) => {
    setOpenSection(
      (
        currentSection
      ) =>
        currentSection ===
        section
          ? null
          : section
    );
  };

  const closeAllDropdowns =
    () => {
      setOpenSection(
        null
      );
    };

  /* ========================================
     COMPANY INITIALS
     ======================================== */

  const getCompanyInitials = (
    companyName
  ) => {
    if (!companyName) {
      return "IC";
    }

    return companyName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) =>
        word
          .charAt(0)
          .toUpperCase()
      )
      .join("");
  };

  const companyInitials =
    getCompanyInitials(
      brandConfig.client?.name
    );

  return (
    <aside className="dashboard-sidebar">
      <Logo />

      <nav
        className="sidebar-nav"
        aria-label="Main navigation"
      >
        {/* ========================================
            HOME
            ======================================== */}

        {featureConfig.home && (
          <NavLink
            to="/home"
            end
            onClick={
              closeAllDropdowns
            }
            className={({
              isActive,
            }) =>
              `nav-item ${
                isActive
                  ? "active"
                  : ""
              }`
            }
          >
            <Home
              size={19}
            />

            <span className="nav-item-label">
              Home
            </span>
          </NavLink>
        )}

        {/* ========================================
            ORDERS
            ======================================== */}

        {featureConfig.orders
          .enabled && (
          <DropdownSection
            label="Orders"
            icon={
              <ClipboardList
                size={19}
              />
            }
            active={
              ordersRouteActive
            }
            open={
              ordersOpen
            }
            onToggle={() =>
              toggleSection(
                "orders"
              )
            }
          >
            {featureConfig.orders
              .orderOverview && (
              <SubNavLink
                to="/home/orders/overview"
                label="Order Overview"
              />
            )}

            {featureConfig.orders
              .allOrders && (
              <SubNavLink
                to="/home/orders/all"
                label="All Orders"
              />
            )}

            {featureConfig.orders
              .createOrder && (
              <SubNavLink
                to="/home/orders/create"
                label="Create Order"
              />
            )}

            {featureConfig.orders
              .productionOrders && (
              <SubNavLink
                to="/home/orders/production"
                label="Production Orders"
              />
            )}

            {featureConfig.orders
              .dispatchDelivery && (
              <SubNavLink
                to="/home/orders/dispatch"
                label="Dispatch & Delivery"
              />
            )}

            {featureConfig.orders
              .exceptionsAfterSales && (
              <SubNavLink
                to="/home/orders/exceptions"
                label="Exceptions & After-Sales"
              />
            )}

            {featureConfig.orders
              .reportsHistory && (
              <SubNavLink
                to="/home/orders/reports"
                label="Order Reports & History"
              />
            )}
          </DropdownSection>
        )}

        {/* ========================================
            PRODUCTION
            ======================================== */}

        {featureConfig.production
          .enabled && (
          <DropdownSection
            label="Production"
            icon={
              <Factory
                size={19}
              />
            }
            active={
              productionRouteActive
            }
            open={
              productionOpen
            }
            onToggle={() =>
              toggleSection(
                "production"
              )
            }
          >
            <SubNavLink
              to="/home/production/overview"
              label="Production Overview"
            />

            <SubNavLink
              to="/home/production/planning"
              label="Production Planning"
            />

            <SubNavLink
              to="/home/production/machines"
              label="Machine Allocation"
            />

            <SubNavLink
              to="/home/production/entry"
              label="Production Entry"
            />

            <SubNavLink
              to="/home/production/wip"
              label="Work in Progress"
            />

            <SubNavLink
              to="/home/production/quality"
              label="Quality Check"
            />

            <SubNavLink
              to="/home/production/history"
              label="Production History"
            />
          </DropdownSection>
        )}

        {/* ========================================
            INVENTORY
            ======================================== */}

        {featureConfig.inventory
          .enabled && (
          <DropdownSection
            label="Inventory"
            icon={
              <Warehouse
                size={19}
              />
            }
            active={
              inventoryRouteActive
            }
            open={
              inventoryOpen
            }
            onToggle={() =>
              toggleSection(
                "inventory"
              )
            }
          >
            <SubNavLink
              to="/home/inventory/overview"
              label="Inventory Overview"
            />

            <SubNavLink
              to="/home/inventory/raw-materials"
              label="Raw Material Stock"
            />

            <SubNavLink
              to="/home/inventory/finished-goods"
              label="Finished Goods Stock"
            />

            <SubNavLink
              to="/home/inventory/stock-entry"
              label="Stock Entry"
            />

            <SubNavLink
              to="/home/inventory/stock-issue"
              label="Stock Issue / Consumption"
            />

            <SubNavLink
              to="/home/inventory/stock-transfer"
              label="Stock Transfer"
            />

            <SubNavLink
              to="/home/inventory/low-stock-alerts"
              label="Low Stock & Alerts"
            />

            <SubNavLink
              to="/home/inventory/history"
              label="Inventory History"
            />
          </DropdownSection>
        )}

        {/* ========================================
            SALES
            ======================================== */}

        {featureConfig.sales
          .enabled && (
          <DropdownSection
            label="Sales"
            icon={
              <ShoppingCart
                size={19}
              />
            }
            active={
              salesRouteActive
            }
            open={
              salesOpen
            }
            onToggle={() =>
              toggleSection(
                "sales"
              )
            }
          >
            <SubNavLink
              to="/home/sales/overview"
              label="Sales Overview"
            />

            <SubNavLink
              to="/home/sales/orders"
              label="Sales Orders"
            />

            <SubNavLink
              to="/home/sales/customers"
              label="Customers"
            />

            <SubNavLink
              to="/home/sales/quotations"
              label="Quotations"
            />

            <SubNavLink
              to="/home/sales/invoices"
              label="Invoices"
            />

            <SubNavLink
              to="/home/sales/payments"
              label="Payments & Receivables"
            />

            <SubNavLink
              to="/home/sales/returns"
              label="Sales Returns"
            />

            <SubNavLink
              to="/home/sales/history"
              label="Sales History"
            />
          </DropdownSection>
        )}

        {/* ========================================
            PURCHASE
            ======================================== */}

        {featureConfig.purchase
          .enabled && (
          <DropdownSection
            label="Purchase"
            icon={
              <PackageSearch
                size={19}
              />
            }
            active={
              purchaseRouteActive
            }
            open={
              purchaseOpen
            }
            onToggle={() =>
              toggleSection(
                "purchase"
              )
            }
          >
            <SubNavLink
              to="/home/purchase/overview"
              label="Purchase Overview"
            />

            <SubNavLink
              to="/home/purchase/orders"
              label="Purchase Orders"
            />

            <SubNavLink
              to="/home/purchase/suppliers"
              label="Suppliers"
            />

            <SubNavLink
              to="/home/purchase/requests"
              label="Purchase Requests"
            />

            <SubNavLink
              to="/home/purchase/grn"
              label="Purchase Entry / GRN"
            />

            <SubNavLink
              to="/home/purchase/returns"
              label="Purchase Returns"
            />

            <SubNavLink
              to="/home/purchase/payments"
              label="Payments & Payables"
            />

            <SubNavLink
              to="/home/purchase/history"
              label="Purchase History"
            />
          </DropdownSection>
        )}

        {/* ========================================
            CRM
            ======================================== */}

        {featureConfig.crm
          .enabled && (
          <DropdownSection
            label="CRM"
            icon={
              <Users
                size={19}
              />
            }
            active={
              crmRouteActive
            }
            open={
              crmOpen
            }
            onToggle={() =>
              toggleSection(
                "crm"
              )
            }
          >
            <SubNavLink
              to="/home/crm/overview"
              label="CRM Overview"
            />

            <SubNavLink
              to="/home/crm/contacts"
              label="Business Contacts"
            />

            <SubNavLink
              to="/home/crm/leads"
              label="Leads & Opportunities"
            />

            <SubNavLink
              to="/home/crm/activities"
              label="Follow-ups & Activities"
            />

            <SubNavLink
              to="/home/crm/history"
              label="Relationship History"
            />
          </DropdownSection>
        )}

        {/* ========================================
            REPORTS & ANALYTICS
            ======================================== */}

        {featureConfig
          .reportsAnalytics
          .enabled && (
          <DropdownSection
            label="Reports & Analytics"
            icon={
              <FileBarChart
                size={19}
              />
            }
            active={
              reportsRouteActive
            }
            open={
              reportsOpen
            }
            onToggle={() =>
              toggleSection(
                "reports"
              )
            }
          >
            <SubNavLink
              to="/home/reports/overview"
              label="Analytics Overview"
            />

            <SubNavLink
              to="/home/reports/sales"
              label="Sales & Revenue Analytics"
            />

            <SubNavLink
              to="/home/reports/production"
              label="Production Analytics"
            />

            <SubNavLink
              to="/home/reports/inventory"
              label="Inventory Analytics"
            />

            <SubNavLink
              to="/home/reports/purchase"
              label="Purchase & Supplier Analytics"
            />

            <SubNavLink
              to="/home/reports/crm"
              label="CRM & Customer Analytics"
            />

            <SubNavLink
              to="/home/reports/custom"
              label="Custom Reports & Exports"
            />
          </DropdownSection>
        )}

        {/* ========================================
            AI BUSINESS ASSISTANT
            ======================================== */}

        {featureConfig.aiAssistant
          .enabled && (
          <NavLink
            to="/home/ai-assistant"
            onClick={
              closeAllDropdowns
            }
            className={({
              isActive,
            }) =>
              `nav-item ${
                isActive
                  ? "active"
                  : ""
              }`
            }
          >
            <Bot
              size={19}
            />

            <span className="nav-item-label">
              AI Business Assistant
            </span>

            <span className="new-badge">
              New
            </span>
          </NavLink>
        )}

        {/* ========================================
            NOTIFICATIONS
            ======================================== */}

        {featureConfig.notifications
          .enabled && (
          <NavLink
            to="/home/notifications"
            onClick={
              closeAllDropdowns
            }
            className={({
              isActive,
            }) =>
              `nav-item ${
                isActive
                  ? "active"
                  : ""
              }`
            }
          >
            <Bell
              size={19}
            />

            <span className="nav-item-label">
              Notifications
            </span>

            <span className="count-badge">
              12
            </span>
          </NavLink>
        )}

        {/* ========================================
            SETTINGS
            ======================================== */}

        {featureConfig.settings
          .enabled && (
          <DropdownSection
            label="Settings"
            icon={
              <Settings
                size={19}
              />
            }
            active={
              settingsRouteActive
            }
            open={
              settingsOpen
            }
            onToggle={() =>
              toggleSection(
                "settings"
              )
            }
          >
            <SubNavLink
              to="/home/settings/general"
              label="General Settings"
            />

            <SubNavLink
              to="/home/settings/security"
              label="Security & Preferences"
            />

            <SubNavLink
              to="/home/settings/system"
              label="System & Data"
            />
          </DropdownSection>
        )}

        {/* ========================================
            USER MANAGEMENT
            ======================================== */}

        {featureConfig
          .userManagement
          .enabled && (
          <DropdownSection
            label="User Management"
            icon={
              <UserCog
                size={19}
              />
            }
            active={
              userManagementRouteActive
            }
            open={
              userManagementOpen
            }
            onToggle={() =>
              toggleSection(
                "userManagement"
              )
            }
          >
            <SubNavLink
              to="/home/user-management/overview"
              label="User Management Overview"
            />

            <SubNavLink
              to="/home/user-management/users"
              label="Users & Accounts"
            />

            <SubNavLink
              to="/home/user-management/roles"
              label="Roles & Permissions"
            />

            <SubNavLink
              to="/home/user-management/access-activity"
              label="Access Requests & Activity"
            />
          </DropdownSection>
        )}

        {/* ========================================
            COMPANY MANAGEMENT
            ======================================== */}

        {featureConfig
          .companyManagement
          .enabled && (
          <DropdownSection
            label="Company Management"
            icon={
              <Building2
                size={19}
              />
            }
            active={
              companyManagementRouteActive
            }
            open={
              companyManagementOpen
            }
            onToggle={() =>
              toggleSection(
                "companyManagement"
              )
            }
          >
            <SubNavLink
              to="/home/company-management/overview"
              label="Company Overview"
            />

            <SubNavLink
              to="/home/company-management/details-documents"
              label="Company Details & Documents"
            />

            <SubNavLink
              to="/home/company-management/locations"
              label="Branches, Units & Locations"
            />

            <SubNavLink
              to="/home/company-management/configuration"
              label="Company Configuration"
            />
          </DropdownSection>
        )}
      </nav>

      {/* ========================================
          QUICK ACCESS
          ======================================== */}

      <div className="quick-access">
        <h4>
          Quick Access
        </h4>

        {featureConfig.orders
          .createOrder && (
          <NavLink
            to="/home/orders/create"
            className="quick-access-link"
          >
            <Plus
              size={16}
            />

            Create Order
          </NavLink>
        )}

        {featureConfig.production
          .enabled && (
          <NavLink
            to="/home/production/entry"
            className="quick-access-link"
          >
            <Plus
              size={16}
            />

            Add Production
          </NavLink>
        )}

        {featureConfig.inventory
          .enabled && (
          <NavLink
            to="/home/inventory/stock-entry"
            className="quick-access-link"
          >
            <Plus
              size={16}
            />

            Stock Entry
          </NavLink>
        )}

        {featureConfig
          .reportsAnalytics
          .enabled && (
          <NavLink
            to="/home/reports/custom"
            className="quick-access-link"
          >
            <FileBarChart
              size={16}
            />

            Generate Report
          </NavLink>
        )}
      </div>

      {/* ========================================
          USER / COMPANY
          ======================================== */}

      <div className="sidebar-user">
        <div className="user-avatar">
          {
            companyInitials
          }
        </div>

        <div>
          <h5>
            {brandConfig.client
              ?.code ||
              "CPPL0104"}
          </h5>

          <p>
            {brandConfig.client
              ?.name ||
              "CPPL Industries"}
          </p>
        </div>
      </div>
    </aside>
  );
}

/* ========================================
   REUSABLE DROPDOWN SECTION
   ======================================== */

function DropdownSection({
  label,
  icon,
  active,
  open,
  onToggle,
  children,
}) {
  return (
    <div
      className={`sidebar-dropdown ${
        open
          ? "open"
          : ""
      }`}
    >
      <button
        type="button"
        className={`nav-item nav-dropdown-trigger ${
          active
            ? "active"
            : ""
        }`}
        onClick={
          onToggle
        }
        aria-expanded={
          open
        }
      >
        {icon}

        <span className="nav-item-label">
          {label}
        </span>

        <ChevronDown
          size={15}
          className={`dropdown-chevron ${
            open
              ? "rotated"
              : ""
          }`}
        />
      </button>

      <div
        className={`sidebar-submenu ${
          open
            ? "visible"
            : ""
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* ========================================
   REUSABLE SUBMENU LINK
   ======================================== */

function SubNavLink({
  to,
  label,
}) {
  return (
    <NavLink
      to={to}
      className={({
        isActive,
      }) =>
        `submenu-item ${
          isActive
            ? "submenu-item-active"
            : ""
        }`
      }
    >
      <span className="submenu-dot" />

      {label}
    </NavLink>
  );
}

export default Sidebar;