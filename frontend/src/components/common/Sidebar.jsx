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
  const location = useLocation();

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

  /* ========================================
     DROPDOWN STATES
     ======================================== */

  const [ordersOpen, setOrdersOpen] =
    useState(ordersRouteActive);

  const [
    productionOpen,
    setProductionOpen,
  ] = useState(productionRouteActive);

  const [
    inventoryOpen,
    setInventoryOpen,
  ] = useState(inventoryRouteActive);

  /* ========================================
     KEEP CURRENT MODULE OPEN
     ======================================== */

  useEffect(() => {
    if (ordersRouteActive) {
      setOrdersOpen(true);
    }
  }, [ordersRouteActive]);

  useEffect(() => {
    if (productionRouteActive) {
      setProductionOpen(true);
    }
  }, [productionRouteActive]);

  useEffect(() => {
    if (inventoryRouteActive) {
      setInventoryOpen(true);
    }
  }, [inventoryRouteActive]);

  /* ========================================
     DROPDOWN TOGGLES
     ======================================== */

  const handleOrdersToggle = () => {
    if (ordersRouteActive) {
      return;
    }

    setOrdersOpen(
      (currentState) =>
        !currentState
    );
  };

  const handleProductionToggle = () => {
    if (productionRouteActive) {
      return;
    }

    setProductionOpen(
      (currentState) =>
        !currentState
    );
  };

  const handleInventoryToggle = () => {
    if (inventoryRouteActive) {
      return;
    }

    setInventoryOpen(
      (currentState) =>
        !currentState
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
            className={({ isActive }) =>
              `nav-item ${
                isActive
                  ? "active"
                  : ""
              }`
            }
          >
            <Home size={19} />

            <span className="nav-item-label">
              Home
            </span>
          </NavLink>
        )}

        {/* ========================================
            ORDERS
            ======================================== */}

        {featureConfig.orders.enabled && (
          <div
            className={`sidebar-dropdown ${
              ordersOpen
                ? "open"
                : ""
            }`}
          >
            <button
              type="button"
              className={`nav-item nav-dropdown-trigger ${
                ordersRouteActive
                  ? "active"
                  : ""
              }`}
              onClick={
                handleOrdersToggle
              }
              aria-expanded={
                ordersOpen
              }
              aria-controls="orders-dropdown-menu"
            >
              <ClipboardList
                size={19}
              />

              <span className="nav-item-label">
                Orders
              </span>

              <ChevronDown
                size={15}
                className={`dropdown-chevron ${
                  ordersOpen
                    ? "rotated"
                    : ""
                }`}
              />
            </button>

            <div
              id="orders-dropdown-menu"
              className={`sidebar-submenu ${
                ordersOpen
                  ? "visible"
                  : ""
              }`}
            >
              {featureConfig.orders
                .orderOverview && (
                <NavLink
                  to="/home/orders/overview"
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
                  Order Overview
                </NavLink>
              )}

              {featureConfig.orders
                .allOrders && (
                <NavLink
                  to="/home/orders/all"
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
                  All Orders
                </NavLink>
              )}

              {featureConfig.orders
                .createOrder && (
                <NavLink
                  to="/home/orders/create"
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
                  Create Order
                </NavLink>
              )}

              {featureConfig.orders
                .productionOrders && (
                <NavLink
                  to="/home/orders/production"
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
                  Production Orders
                </NavLink>
              )}

              {featureConfig.orders
                .dispatchDelivery && (
                <NavLink
                  to="/home/orders/dispatch"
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
                  Dispatch & Delivery
                </NavLink>
              )}

              {featureConfig.orders
                .exceptionsAfterSales && (
                <NavLink
                  to="/home/orders/exceptions"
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
                  Exceptions & After-Sales
                </NavLink>
              )}

              {featureConfig.orders
                .reportsHistory && (
                <NavLink
                  to="/home/orders/reports"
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
                  Order Reports & History
                </NavLink>
              )}
            </div>
          </div>
        )}

        {/* ========================================
            PRODUCTION
            ======================================== */}

        {featureConfig.production
          .enabled && (
          <div
            className={`sidebar-dropdown ${
              productionOpen
                ? "open"
                : ""
            }`}
          >
            <button
              type="button"
              className={`nav-item nav-dropdown-trigger ${
                productionRouteActive
                  ? "active"
                  : ""
              }`}
              onClick={
                handleProductionToggle
              }
              aria-expanded={
                productionOpen
              }
              aria-controls="production-dropdown-menu"
            >
              <Factory size={19} />

              <span className="nav-item-label">
                Production
              </span>

              <ChevronDown
                size={15}
                className={`dropdown-chevron ${
                  productionOpen
                    ? "rotated"
                    : ""
                }`}
              />
            </button>

            <div
              id="production-dropdown-menu"
              className={`sidebar-submenu ${
                productionOpen
                  ? "visible"
                  : ""
              }`}
            >
              <NavLink
                to="/home/production/overview"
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
                Production Overview
              </NavLink>

              <NavLink
                to="/home/production/planning"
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
                Production Planning
              </NavLink>

              <NavLink
                to="/home/production/machines"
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
                Machine Allocation
              </NavLink>

              <NavLink
                to="/home/production/entry"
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
                Production Entry
              </NavLink>

              <NavLink
                to="/home/production/wip"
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
                Work in Progress
              </NavLink>

              <NavLink
                to="/home/production/quality"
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
                Quality Check
              </NavLink>

              <NavLink
                to="/home/production/history"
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
                Production History
              </NavLink>
            </div>
          </div>
        )}

        {/* ========================================
            INVENTORY
            ======================================== */}

        {featureConfig.inventory
          .enabled && (
          <div
            className={`sidebar-dropdown ${
              inventoryOpen
                ? "open"
                : ""
            }`}
          >
            <button
              type="button"
              className={`nav-item nav-dropdown-trigger ${
                inventoryRouteActive
                  ? "active"
                  : ""
              }`}
              onClick={
                handleInventoryToggle
              }
              aria-expanded={
                inventoryOpen
              }
              aria-controls="inventory-dropdown-menu"
            >
              <Warehouse size={19} />

              <span className="nav-item-label">
                Inventory
              </span>

              <ChevronDown
                size={15}
                className={`dropdown-chevron ${
                  inventoryOpen
                    ? "rotated"
                    : ""
                }`}
              />
            </button>

            <div
              id="inventory-dropdown-menu"
              className={`sidebar-submenu ${
                inventoryOpen
                  ? "visible"
                  : ""
              }`}
            >
              <NavLink
                to="/home/inventory/overview"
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
                Inventory Overview
              </NavLink>

              <NavLink
                to="/home/inventory/raw-materials"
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
                Raw Material Stock
              </NavLink>

              <NavLink
                to="/home/inventory/finished-goods"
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
                Finished Goods Stock
              </NavLink>

              <button
                type="button"
                className="submenu-item"
              >
                <span className="submenu-dot" />
                Stock Entry
              </button>

              <button
                type="button"
                className="submenu-item"
              >
                <span className="submenu-dot" />
                Stock Issue / Consumption
              </button>

              <button
                type="button"
                className="submenu-item"
              >
                <span className="submenu-dot" />
                Stock Transfer
              </button>

              <button
                type="button"
                className="submenu-item"
              >
                <span className="submenu-dot" />
                Low Stock & Alerts
              </button>

              <button
                type="button"
                className="submenu-item"
              >
                <span className="submenu-dot" />
                Inventory History
              </button>
            </div>
          </div>
        )}

        {/* ========================================
            SALES
            ======================================== */}

        {featureConfig.sales.enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <ShoppingCart size={19} />

            <span className="nav-item-label">
              Sales
            </span>

            <ChevronDown size={15} />
          </button>
        )}

        {/* ========================================
            PURCHASE
            ======================================== */}

        {featureConfig.purchase
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <PackageSearch size={19} />

            <span className="nav-item-label">
              Purchase
            </span>
          </button>
        )}

        {/* ========================================
            CRM
            ======================================== */}

        {featureConfig.crm.enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Users size={19} />

            <span className="nav-item-label">
              CRM
            </span>
          </button>
        )}

        {/* ========================================
            REPORTS & ANALYTICS
            ======================================== */}

        {featureConfig
          .reportsAnalytics
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <FileBarChart size={19} />

            <span className="nav-item-label">
              Reports & Analytics
            </span>
          </button>
        )}

        {/* ========================================
            AI ASSISTANT
            ======================================== */}

        {featureConfig.aiAssistant
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Bot size={19} />

            <span className="nav-item-label">
              AI Business Assistant
            </span>

            <span className="new-badge">
              New
            </span>
          </button>
        )}

        {/* ========================================
            NOTIFICATIONS
            ======================================== */}

        {featureConfig.notifications
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Bell size={19} />

            <span className="nav-item-label">
              Notifications
            </span>

            <span className="count-badge">
              12
            </span>
          </button>
        )}

        {/* ========================================
            SETTINGS
            ======================================== */}

        {featureConfig.settings
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Settings size={19} />

            <span className="nav-item-label">
              Settings
            </span>
          </button>
        )}

        {/* ========================================
            USER MANAGEMENT
            ======================================== */}

        {featureConfig
          .userManagement
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <UserCog size={19} />

            <span className="nav-item-label">
              User Management
            </span>
          </button>
        )}

        {/* ========================================
            COMPANY MANAGEMENT
            ======================================== */}

        {featureConfig
          .companyManagement
          .enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Building2 size={19} />

            <span className="nav-item-label">
              Company Management
            </span>
          </button>
        )}
      </nav>

      {/* ========================================
          QUICK ACCESS
          ======================================== */}

      <div className="quick-access">
        <h4>Quick Access</h4>

        {featureConfig.orders
          .createOrder && (
          <NavLink
            to="/home/orders/create"
            className="quick-access-link"
          >
            <Plus size={16} />
            Create Order
          </NavLink>
        )}

        {featureConfig.production
          .enabled && (
          <NavLink
            to="/home/production/entry"
            className="quick-access-link"
          >
            <Plus size={16} />
            Add Production
          </NavLink>
        )}

        {featureConfig.inventory
          .enabled && (
          <button type="button">
            <Plus size={16} />
            Stock Entry
          </button>
        )}

        {featureConfig
          .reportsAnalytics
          .enabled && (
          <button type="button">
            <FileBarChart size={16} />
            Generate Report
          </button>
        )}
      </div>

      {/* ========================================
          USER / COMPANY
          ======================================== */}

      <div className="sidebar-user">
        <div className="user-avatar">
          {companyInitials}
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

export default Sidebar;