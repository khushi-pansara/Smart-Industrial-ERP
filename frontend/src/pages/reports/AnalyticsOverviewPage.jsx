import {
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertTriangle,
  BadgeIndianRupee,
  BarChart3,
  Boxes,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Eye,
  Factory,
  LineChart,
  PackageSearch,
  Search,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/reports/AnalyticsOverviewPage.css";

const initialSummary = {
  totalSales: 6845000,
  totalPurchase: 3920000,
  receivables: 1285000,
  payables: 845000,
  productionOutput: 42850,
  inventoryValue: 5180000,
  activeOrders: 38,
  delayedOrders: 7,
  crmPipeline: 2150000,
  lowStockItems: 12,
};

const monthlyPerformance = [
  {
    month: "Mar",
    sales: 5100000,
    purchase: 2980000,
    production: 35200,
  },
  {
    month: "Apr",
    sales: 5480000,
    purchase: 3150000,
    production: 36950,
  },
  {
    month: "May",
    sales: 5920000,
    purchase: 3440000,
    production: 38100,
  },
  {
    month: "Jun",
    sales: 6210000,
    purchase: 3590000,
    production: 39900,
  },
  {
    month: "Jul",
    sales: 6550000,
    purchase: 3710000,
    production: 41450,
  },
  {
    month: "Aug",
    sales: 6845000,
    purchase: 3920000,
    production: 42850,
  },
];

const moduleHealth = [
  {
    module: "Orders",
    metric: "On-time completion",
    value: "81%",
    status: "Watch",
    detail:
      "7 orders are currently delayed.",
  },
  {
    module: "Production",
    metric: "Machine utilization",
    value: "76%",
    status: "Good",
    detail:
      "Overall utilization remains stable.",
  },
  {
    module: "Inventory",
    metric: "Low-stock items",
    value: "12",
    status: "Action",
    detail:
      "Critical items require replenishment review.",
  },
  {
    module: "Sales",
    metric: "Collection efficiency",
    value: "84%",
    status: "Good",
    detail:
      "Receivables remain within manageable range.",
  },
  {
    module: "Purchase",
    metric: "Supplier on-time rate",
    value: "88%",
    status: "Good",
    detail:
      "Most suppliers are meeting delivery schedules.",
  },
  {
    module: "CRM",
    metric: "Pipeline conversion",
    value: "63%",
    status: "Good",
    detail:
      "Quotation-to-order conversion is healthy.",
  },
];

const priorityAlerts = [
  {
    id: "ALT-001",
    type: "Inventory",
    title: "PP Natural Granules below reorder level",
    detail:
      "Current stock 620 KG against reorder level of 1,000 KG.",
    severity: "High",
  },
  {
    id: "ALT-002",
    type: "Orders",
    title: "7 customer orders are delayed",
    detail:
      "Production and dispatch dates require review.",
    severity: "High",
  },
  {
    id: "ALT-003",
    type: "Receivables",
    title: "₹4.85 lakh overdue beyond 30 days",
    detail:
      "Follow-up required with 4 customers.",
    severity: "Medium",
  },
  {
    id: "ALT-004",
    type: "Production",
    title: "Machine EX-08 showing low utilization",
    detail:
      "Utilization has remained below 45% this week.",
    severity: "Medium",
  },
  {
    id: "ALT-005",
    type: "CRM",
    title: "3 high-value opportunities need follow-up",
    detail:
      "Combined pipeline value exceeds ₹9 lakh.",
    severity: "Medium",
  },
];

const recentBusinessActivity = [
  {
    id: "ACT-001",
    module: "Sales",
    title: "Invoice INV-2026-1028 generated",
    company: "Apex Engineering",
    time: "20 Aug 2026 • 01:30 PM",
    value: 185000,
  },
  {
    id: "ACT-002",
    module: "Purchase",
    title: "PO-2026-041 issued",
    company: "Reliance Polymers",
    time: "20 Aug 2026 • 11:20 AM",
    value: 725000,
  },
  {
    id: "ACT-003",
    module: "Production",
    title: "Production batch completed",
    company: "PP Rod 50 mm",
    time: "20 Aug 2026 • 10:10 AM",
    value: 0,
  },
  {
    id: "ACT-004",
    module: "CRM",
    title: "Quotation follow-up completed",
    company: "Nova Plastics",
    time: "20 Aug 2026 • 09:30 AM",
    value: 450000,
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function AnalyticsOverviewPage() {
  const [search, setSearch] =
    useState("");

  const [
    selectedModule,
    setSelectedModule,
  ] = useState("All");

  const [
    selectedHealth,
    setSelectedHealth,
  ] = useState(null);

  const filteredHealth =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return moduleHealth.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.module,
              item.metric,
              item.value,
              item.status,
              item.detail,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesModule =
            selectedModule === "All" ||
            item.module ===
              selectedModule;

          return (
            matchesSearch &&
            matchesModule
          );
        }
      );
    }, [
      search,
      selectedModule,
    ]);

  const latestMonth =
    monthlyPerformance[
      monthlyPerformance.length - 1
    ];

  const previousMonth =
    monthlyPerformance[
      monthlyPerformance.length - 2
    ];

  const salesGrowth =
    ((latestMonth.sales -
      previousMonth.sales) /
      previousMonth.sales) *
    100;

  const purchaseGrowth =
    ((latestMonth.purchase -
      previousMonth.purchase) /
      previousMonth.purchase) *
    100;

  const productionGrowth =
    ((latestMonth.production -
      previousMonth.production) /
      previousMonth.production) *
    100;

  return (
    <div className="analytics-overview-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="analytics-overview-header">
        <div>
          <p className="analytics-overview-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            Analytics Overview
          </h1>

          <p>
            Monitor the overall health
            of sales, production,
            inventory, purchases,
            collections, orders and CRM
            performance from one
            management dashboard.
          </p>
        </div>

        <div className="analytics-overview-header-status">
          <Activity size={17} />

          <div>
            <span>
              Business Health
            </span>

            <strong>
              Stable
            </strong>
          </div>
        </div>
      </section>

      {/* ========================================
          TOP KPI GRID
          ======================================== */}

      <section className="analytics-overview-kpi-grid">
        <KpiCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Total Sales"
          value={formatCurrency(
            initialSummary.totalSales
          )}
          detail="Current month"
          change={salesGrowth}
          type="sales"
        />

        <KpiCard
          icon={
            <PackageSearch
              size={20}
            />
          }
          label="Total Purchase"
          value={formatCurrency(
            initialSummary.totalPurchase
          )}
          detail="Current month"
          change={purchaseGrowth}
          type="purchase"
        />

        <KpiCard
          icon={
            <CircleDollarSign
              size={20}
            />
          }
          label="Receivables"
          value={formatCurrency(
            initialSummary.receivables
          )}
          detail="Outstanding customer balance"
          type="receivable"
        />

        <KpiCard
          icon={
            <CircleDollarSign
              size={20}
            />
          }
          label="Payables"
          value={formatCurrency(
            initialSummary.payables
          )}
          detail="Outstanding supplier balance"
          type="payable"
        />

        <KpiCard
          icon={
            <Factory size={20} />
          }
          label="Production Output"
          value={`${initialSummary.productionOutput.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Current month"
          change={productionGrowth}
          type="production"
        />

        <KpiCard
          icon={
            <Warehouse size={20} />
          }
          label="Inventory Value"
          value={formatCurrency(
            initialSummary.inventoryValue
          )}
          detail="Raw + finished stock"
          type="inventory"
        />
      </section>

      {/* ========================================
          OPERATIONS SUMMARY
          ======================================== */}

      <section className="analytics-overview-operation-grid">
        <OperationCard
          icon={
            <ShoppingCart
              size={20}
            />
          }
          label="Active Orders"
          value={
            initialSummary.activeOrders
          }
          detail="Currently open"
          type="orders"
        />

        <OperationCard
          icon={
            <Clock3 size={20} />
          }
          label="Delayed Orders"
          value={
            initialSummary.delayedOrders
          }
          detail="Require intervention"
          type="delayed"
        />

        <OperationCard
          icon={
            <Users size={20} />
          }
          label="CRM Pipeline"
          value={formatCurrency(
            initialSummary.crmPipeline
          )}
          detail="Open opportunity value"
          type="crm"
        />

        <OperationCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Low Stock"
          value={
            initialSummary.lowStockItems
          }
          detail="Items below threshold"
          type="stock"
        />
      </section>

      {/* ========================================
          PERFORMANCE TREND
          ======================================== */}

      <section className="analytics-overview-panel">
        <div className="analytics-overview-panel-header">
          <div>
            <h2>
              Business Performance Trend
            </h2>

            <p>
              Six-month comparison of
              sales, purchases and
              production output.
            </p>
          </div>

          <span>
            Last 6 Months
          </span>
        </div>

        <div className="analytics-overview-trend-grid">
          {monthlyPerformance.map(
            (item) => (
              <div
                key={item.month}
                className="analytics-overview-trend-card"
              >
                <div className="analytics-overview-trend-month">
                  {item.month}
                </div>

                <TrendRow
                  label="Sales"
                  value={formatCurrency(
                    item.sales
                  )}
                  icon={
                    <TrendingUp
                      size={14}
                    />
                  }
                />

                <TrendRow
                  label="Purchase"
                  value={formatCurrency(
                    item.purchase
                  )}
                  icon={
                    <PackageSearch
                      size={14}
                    />
                  }
                />

                <TrendRow
                  label="Production"
                  value={`${item.production.toLocaleString(
                    "en-IN"
                  )} KG`}
                  icon={
                    <Factory
                      size={14}
                    />
                  }
                />
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          MODULE HEALTH
          ======================================== */}

      <section className="analytics-overview-panel">
        <div className="analytics-overview-panel-header">
          <div>
            <h2>
              Module Health
            </h2>

            <p>
              Key operational indicators
              across the ERP.
            </p>
          </div>

          <span>
            {filteredHealth.length}{" "}
            Modules
          </span>
        </div>

        <div className="analytics-overview-toolbar">
          <div className="analytics-overview-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search module, metric or performance..."
            />
          </div>

          <select
            value={selectedModule}
            onChange={(event) =>
              setSelectedModule(
                event.target.value
              )
            }
          >
            <option value="All">
              All Modules
            </option>

            <option value="Orders">
              Orders
            </option>

            <option value="Production">
              Production
            </option>

            <option value="Inventory">
              Inventory
            </option>

            <option value="Sales">
              Sales
            </option>

            <option value="Purchase">
              Purchase
            </option>

            <option value="CRM">
              CRM
            </option>
          </select>
        </div>

        <div className="analytics-overview-table-wrapper">
          <table className="analytics-overview-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Metric</th>
                <th>Current Value</th>
                <th>Status</th>
                <th>Insight</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredHealth.map(
                (item) => (
                  <tr
                    key={
                      item.module
                    }
                  >
                    <td>
                      <div className="analytics-overview-module-name">
                        {getModuleIcon(
                          item.module
                        )}

                        <strong>
                          {
                            item.module
                          }
                        </strong>
                      </div>
                    </td>

                    <td>
                      {
                        item.metric
                      }
                    </td>

                    <td>
                      <strong>
                        {
                          item.value
                        }
                      </strong>
                    </td>

                    <td>
                      <HealthBadge
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      {
                        item.detail
                      }
                    </td>

                    <td>
                      <button
                        type="button"
                        className="analytics-overview-view-button"
                        onClick={() =>
                          setSelectedHealth(
                            item
                          )
                        }
                      >
                        <Eye
                          size={14}
                        />
                        View
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          BOTTOM GRID
          ======================================== */}

      <section className="analytics-overview-bottom-grid">
        {/* ALERTS */}

        <div className="analytics-overview-panel analytics-overview-alert-panel">
          <div className="analytics-overview-panel-header">
            <div>
              <h2>
                Priority Alerts
              </h2>

              <p>
                Items that may require
                management attention.
              </p>
            </div>

            <span>
              {
                priorityAlerts.length
              }{" "}
              Alerts
            </span>
          </div>

          <div className="analytics-overview-alert-list">
            {priorityAlerts.map(
              (alert) => (
                <div
                  key={alert.id}
                  className="analytics-overview-alert-item"
                >
                  <div
                    className={`analytics-overview-alert-icon ${alert.severity.toLowerCase()}`}
                  >
                    <AlertTriangle
                      size={16}
                    />
                  </div>

                  <div>
                    <div className="analytics-overview-alert-top">
                      <strong>
                        {
                          alert.title
                        }
                      </strong>

                      <span>
                        {
                          alert.type
                        }
                      </span>
                    </div>

                    <p>
                      {
                        alert.detail
                      }
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* RECENT ACTIVITY */}

        <div className="analytics-overview-panel analytics-overview-activity-panel">
          <div className="analytics-overview-panel-header">
            <div>
              <h2>
                Recent Business Activity
              </h2>

              <p>
                Latest ERP activity across
                major modules.
              </p>
            </div>

            <span>
              Recent
            </span>
          </div>

          <div className="analytics-overview-activity-list">
            {recentBusinessActivity.map(
              (item) => (
                <div
                  key={item.id}
                  className="analytics-overview-activity-item"
                >
                  <div className="analytics-overview-activity-icon">
                    {getModuleIcon(
                      item.module
                    )}
                  </div>

                  <div className="analytics-overview-activity-content">
                    <div>
                      <strong>
                        {
                          item.title
                        }
                      </strong>

                      <p>
                        {
                          item.company
                        }
                      </p>
                    </div>

                    <div className="analytics-overview-activity-meta">
                      <span>
                        {
                          item.time
                        }
                      </span>

                      {item.value >
                        0 && (
                        <strong>
                          {formatCurrency(
                            item.value
                          )}
                        </strong>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ========================================
          HEALTH DETAIL MODAL
          ======================================== */}

      {selectedHealth && (
        <div
          className="analytics-overview-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedHealth(
                null
              );
            }
          }}
        >
          <div className="analytics-overview-modal">
            <div className="analytics-overview-modal-header">
              <div>
                <p>
                  MODULE HEALTH
                </p>

                <h2>
                  {
                    selectedHealth.module
                  }
                </h2>

                <span>
                  {
                    selectedHealth.metric
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedHealth(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="analytics-overview-modal-body">
              <div className="analytics-overview-health-profile">
                <div className="analytics-overview-health-profile-icon">
                  {getModuleIcon(
                    selectedHealth.module
                  )}
                </div>

                <div>
                  <h3>
                    {
                      selectedHealth.metric
                    }
                  </h3>

                  <p>
                    {
                      selectedHealth.module
                    }{" "}
                    performance indicator
                  </p>

                  <HealthBadge
                    value={
                      selectedHealth.status
                    }
                  />
                </div>
              </div>

              <div className="analytics-overview-detail-grid">
                <Detail
                  label="Module"
                  value={
                    selectedHealth.module
                  }
                />

                <Detail
                  label="Metric"
                  value={
                    selectedHealth.metric
                  }
                />

                <Detail
                  label="Current Value"
                  value={
                    selectedHealth.value
                  }
                />

                <Detail
                  label="Health Status"
                  value={
                    selectedHealth.status
                  }
                />

                <Detail
                  label="Management Insight"
                  value={
                    selectedHealth.detail
                  }
                  full
                />
              </div>

              <div className="analytics-overview-info-box">
                <BarChart3
                  size={18}
                />

                <div>
                  <strong>
                    Analytics Role
                  </strong>

                  <p>
                    This page summarizes
                    data from operational
                    modules. Detailed
                    transactions should
                    still be managed from
                    their respective ERP
                    sections.
                  </p>
                </div>
              </div>
            </div>

            <div className="analytics-overview-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedHealth(
                    null
                  )
                }
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  detail,
  change,
  type,
}) {
  const hasChange =
    typeof change ===
    "number";

  const positive =
    hasChange &&
    change >= 0;

  return (
    <div
      className={`analytics-overview-kpi-card ${type}`}
    >
      <div className="analytics-overview-kpi-icon">
        {icon}
      </div>

      <div className="analytics-overview-kpi-content">
        <p>{label}</p>

        <h3>{value}</h3>

        <div className="analytics-overview-kpi-bottom">
          <span>
            {detail}
          </span>

          {hasChange && (
            <div
              className={`analytics-overview-change ${
                positive
                  ? "positive"
                  : "negative"
              }`}
            >
              {positive ? (
                <TrendingUp
                  size={12}
                />
              ) : (
                <TrendingDown
                  size={12}
                />
              )}

              {Math.abs(
                change
              ).toFixed(1)}
              %
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OperationCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`analytics-overview-operation-card ${type}`}
    >
      <div className="analytics-overview-operation-icon">
        {icon}
      </div>

      <div>
        <p>{label}</p>
        <h3>{value}</h3>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function TrendRow({
  label,
  value,
  icon,
}) {
  return (
    <div className="analytics-overview-trend-row">
      <div>
        {icon}
        <span>
          {label}
        </span>
      </div>

      <strong>
        {value}
      </strong>
    </div>
  );
}

function HealthBadge({
  value,
}) {
  return (
    <span
      className={`analytics-overview-health-badge ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function Detail({
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={`analytics-overview-detail ${
        full ? "full" : ""
      }`}
    >
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

function getModuleIcon(
  module
) {
  if (module === "Orders") {
    return (
      <ShoppingCart
        size={16}
      />
    );
  }

  if (
    module ===
    "Production"
  ) {
    return (
      <Factory size={16} />
    );
  }

  if (
    module === "Inventory"
  ) {
    return (
      <Warehouse
        size={16}
      />
    );
  }

  if (module === "Sales") {
    return (
      <LineChart
        size={16}
      />
    );
  }

  if (
    module === "Purchase"
  ) {
    return (
      <PackageSearch
        size={16}
      />
    );
  }

  if (module === "CRM") {
    return (
      <Users size={16} />
    );
  }

  return (
    <Boxes size={16} />
  );
}

export default AnalyticsOverviewPage;