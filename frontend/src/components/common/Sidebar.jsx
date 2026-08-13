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

  const ordersRouteActive =
    location.pathname.startsWith(
      "/home/orders"
    );

  const [ordersOpen, setOrdersOpen] =
    useState(ordersRouteActive);

  useEffect(() => {
    if (ordersRouteActive) {
      setOrdersOpen(true);
    }
  }, [ordersRouteActive]);

  const handleOrdersToggle = () => {
    if (ordersRouteActive) {
      return;
    }

    setOrdersOpen(
      (currentState) => !currentState
    );
  };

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
        word.charAt(0).toUpperCase()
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
        {featureConfig.home && (
          <NavLink
            to="/home"
            end
            className={({ isActive }) =>
              `nav-item ${
                isActive ? "active" : ""
              }`
            }
          >
            <Home size={19} />

            <span className="nav-item-label">
              Home
            </span>
          </NavLink>
        )}

        {featureConfig.orders.enabled && (
          <div
            className={`sidebar-dropdown ${
              ordersOpen ? "open" : ""
            }`}
          >
            <button
              type="button"
              className={`nav-item nav-dropdown-trigger ${
                ordersRouteActive
                  ? "active"
                  : ""
              }`}
              onClick={handleOrdersToggle}
              aria-expanded={ordersOpen}
              aria-controls="orders-dropdown-menu"
            >
              <ClipboardList size={19} />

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
                  className={({ isActive }) =>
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
                  className={({ isActive }) =>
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
                  className={({ isActive }) =>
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
                  className={({ isActive }) =>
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
                  className={({ isActive }) =>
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
                  className={({ isActive }) =>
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
                  className={({ isActive }) =>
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

        {featureConfig.production.enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Factory size={19} />

            <span className="nav-item-label">
              Production
            </span>

            <ChevronDown size={15} />
          </button>
        )}

        {featureConfig.inventory.enabled && (
          <button
            type="button"
            className="nav-item"
          >
            <Warehouse size={19} />

            <span className="nav-item-label">
              Inventory
            </span>

            <ChevronDown size={15} />
          </button>
        )}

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

        {featureConfig.purchase.enabled && (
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

        {featureConfig.reportsAnalytics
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

        {featureConfig.aiAssistant.enabled && (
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

        {featureConfig.settings.enabled && (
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

        {featureConfig.userManagement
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

        {featureConfig.companyManagement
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

      <div className="quick-access">
        <h4>Quick Access</h4>

        {featureConfig.orders.createOrder && (
          <NavLink
            to="/home/orders/create"
            className="quick-access-link"
          >
            <Plus size={16} />
            Create Order
          </NavLink>
        )}

        {featureConfig.production.enabled && (
          <button type="button">
            <Plus size={16} />
            Add Production
          </button>
        )}

        {featureConfig.inventory.enabled && (
          <button type="button">
            <Plus size={16} />
            Stock Entry
          </button>
        )}

        {featureConfig.reportsAnalytics
          .enabled && (
          <button type="button">
            <FileBarChart size={16} />
            Generate Report
          </button>
        )}
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">
          {companyInitials}
        </div>

        <div>
          <h5>
            {brandConfig.client?.code ||
              "CPPL0104"}
          </h5>

          <p>
            {brandConfig.client?.name ||
              "CPPL Industries"}
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;