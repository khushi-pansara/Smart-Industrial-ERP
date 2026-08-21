import { useMemo, useState } from "react";

import {
  AlertCircle,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock3,
  Eye,
  PackageSearch,
  Search,
  ShoppingCart,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/lowStockAlerts.css";

const initialAlerts = [
  {
    id: "ALT-001",
    code: "NYLON-6",
    item: "Nylon 6 Natural",
    stockType: "Raw Material",
    currentStock: 620,
    minimumStock: 800,
    reorderLevel: 1200,
    unit: "KG",
    supplier: "Polychem Traders",
    location: "RM-B01",
    lastReceived: "09 Aug 2026",
    avgDailyConsumption: 95,
    alertLevel: "Critical",
    actionStatus: "Reorder Required",
  },
  {
    id: "ALT-002",
    code: "MB-WHITE",
    item: "White Masterbatch",
    stockType: "Raw Material",
    currentStock: 72,
    minimumStock: 80,
    reorderLevel: 120,
    unit: "KG",
    supplier: "ColourTech Polymers",
    location: "RM-C02",
    lastReceived: "05 Aug 2026",
    avgDailyConsumption: 12,
    alertLevel: "Low Stock",
    actionStatus: "Pending Review",
  },
  {
    id: "ALT-003",
    code: "PTFE-NAT",
    item: "PTFE Natural Resin",
    stockType: "Raw Material",
    currentStock: 940,
    minimumStock: 700,
    reorderLevel: 1000,
    unit: "KG",
    supplier: "Fluoropolymers India",
    location: "RM-B02",
    lastReceived: "10 Aug 2026",
    avgDailyConsumption: 86,
    alertLevel: "Reorder",
    actionStatus: "Reorder Required",
  },
  {
    id: "ALT-004",
    code: "FG-PP-75",
    item: "PP Rod 75 mm",
    stockType: "Finished Goods",
    currentStock: 0,
    minimumStock: 150,
    reorderLevel: 300,
    unit: "KG",
    supplier: "Internal Production",
    location: "FG-A05",
    lastReceived: "06 Aug 2026",
    avgDailyConsumption: 65,
    alertLevel: "Out of Stock",
    actionStatus: "Production Required",
  },
  {
    id: "ALT-005",
    code: "HDPE-5502",
    item: "HDPE Extrusion Grade",
    stockType: "Raw Material",
    currentStock: 1560,
    minimumStock: 1200,
    reorderLevel: 1800,
    unit: "KG",
    supplier: "GAIL India",
    location: "RM-A02",
    lastReceived: "12 Aug 2026",
    avgDailyConsumption: 210,
    alertLevel: "Reorder",
    actionStatus: "Pending Review",
  },
];

function LowStockAlertsPage() {
  const [alerts, setAlerts] =
    useState(initialAlerts);

  const [search, setSearch] =
    useState("");

  const [alertFilter, setAlertFilter] =
    useState("All");

  const [stockTypeFilter, setStockTypeFilter] =
    useState("All");

  const [selectedAlert, setSelectedAlert] =
    useState(null);

  const summary = useMemo(() => {
    const critical = alerts.filter(
      (item) =>
        item.alertLevel === "Critical"
    ).length;

    const low = alerts.filter(
      (item) =>
        item.alertLevel === "Low Stock"
    ).length;

    const reorder = alerts.filter(
      (item) =>
        item.actionStatus ===
        "Reorder Required"
    ).length;

    const outOfStock = alerts.filter(
      (item) =>
        item.currentStock === 0
    ).length;

    return {
      total: alerts.length,
      critical,
      low,
      reorder,
      outOfStock,
    };
  }, [alerts]);

  const filteredAlerts = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return alerts.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.code,
          item.item,
          item.stockType,
          item.supplier,
          item.location,
          item.actionStatus,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesAlert =
        alertFilter === "All" ||
        item.alertLevel ===
          alertFilter ||
        (alertFilter ===
          "Reorder Required" &&
          item.actionStatus ===
            "Reorder Required");

      const matchesStockType =
        stockTypeFilter === "All" ||
        item.stockType ===
          stockTypeFilter;

      return (
        matchesSearch &&
        matchesAlert &&
        matchesStockType
      );
    });
  }, [
    alerts,
    search,
    alertFilter,
    stockTypeFilter,
  ]);

  const markForReorder = (id) => {
    setAlerts((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              actionStatus:
                "Reorder Required",
            }
          : item
      )
    );

    setSelectedAlert((current) =>
      current?.id === id
        ? {
            ...current,
            actionStatus:
              "Reorder Required",
          }
        : current
    );
  };

  return (
    <div className="low-stock-page">
      <section className="low-stock-header">
        <div>
          <p className="low-stock-eyebrow">
            Inventory
          </p>

          <h1>
            Low Stock & Alerts
          </h1>

          <p>
            Identify shortages, reorder
            requirements, stock-outs and
            inventory risks before they
            interrupt production or dispatch.
          </p>
        </div>
      </section>

      <section className="low-stock-summary-grid">
        <SummaryCard
          icon={
            <AlertCircle size={20} />
          }
          label="Total Alerts"
          value={summary.total}
          detail="Inventory attention items"
          type="total"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Critical"
          value={summary.critical}
          detail="Immediate attention"
          type="critical"
        />

        <SummaryCard
          icon={<Boxes size={20} />}
          label="Low Stock"
          value={summary.low}
          detail="Below minimum stock"
          type="low"
        />

        <SummaryCard
          icon={
            <PackageSearch size={20} />
          }
          label="Reorder Required"
          value={summary.reorder}
          detail="Purchase follow-up"
          type="reorder"
        />

        <SummaryCard
          icon={
            <Warehouse size={20} />
          }
          label="Out of Stock"
          value={summary.outOfStock}
          detail="Zero available stock"
          type="out"
        />
      </section>

      <section className="low-stock-card">
        <div className="low-stock-card-header">
          <div>
            <h2>
              Inventory Alerts
            </h2>

            <p>
              Current inventory shortages
              and replenishment requirements.
            </p>
          </div>

          <Clock3 size={18} />
        </div>

        <div className="low-stock-toolbar">
          <div className="low-stock-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search item, code, supplier, location or status..."
            />
          </div>

          <select
            value={alertFilter}
            onChange={(event) =>
              setAlertFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Alerts
            </option>

            <option value="Critical">
              Critical
            </option>

            <option value="Low Stock">
              Low Stock
            </option>

            <option value="Out of Stock">
              Out of Stock
            </option>

            <option value="Reorder">
              Reorder
            </option>

            <option value="Reorder Required">
              Reorder Required
            </option>
          </select>

          <select
            value={stockTypeFilter}
            onChange={(event) =>
              setStockTypeFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Stock Types
            </option>

            <option value="Raw Material">
              Raw Material
            </option>

            <option value="Finished Goods">
              Finished Goods
            </option>
          </select>
        </div>

        <div className="low-stock-table-wrapper">
          <table className="low-stock-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Stock Type</th>
                <th>Current Stock</th>
                <th>Minimum Stock</th>
                <th>Reorder Level</th>
                <th>Shortage</th>
                <th>Supplier / Source</th>
                <th>Location</th>
                <th>Last Received</th>
                <th>Avg. Daily Use</th>
                <th>Est. Days Left</th>
                <th>Alert Level</th>
                <th>Action Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAlerts.map(
                (item) => (
                  <AlertRow
                    key={item.id}
                    item={item}
                    onView={() =>
                      setSelectedAlert(
                        item
                      )
                    }
                    onReorder={() =>
                      markForReorder(
                        item.id
                      )
                    }
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="low-stock-bottom-grid">
        <div className="low-stock-card">
          <div className="low-stock-card-header">
            <div>
              <h2>
                Critical Attention
              </h2>

              <p>
                Highest-risk inventory
                shortages.
              </p>
            </div>

            <AlertTriangle
              size={18}
            />
          </div>

          <div className="low-stock-attention-list">
            {alerts
              .filter(
                (item) =>
                  item.alertLevel ===
                    "Critical" ||
                  item.alertLevel ===
                    "Out of Stock"
              )
              .map((item) => (
                <div
                  className="low-stock-attention-row"
                  key={item.id}
                >
                  <div>
                    <strong>
                      {item.item}
                    </strong>

                    <span>
                      {item.code}
                    </span>
                  </div>

                  <div>
                    <strong>
                      {item.currentStock}{" "}
                      {item.unit}
                    </strong>

                    <span>
                      {
                        item.alertLevel
                      }
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="low-stock-card">
          <div className="low-stock-card-header">
            <div>
              <h2>
                Reorder Queue
              </h2>

              <p>
                Items marked for purchasing
                action.
              </p>
            </div>

            <ShoppingCart size={18} />
          </div>

          <div className="low-stock-reorder-list">
            {alerts
              .filter(
                (item) =>
                  item.actionStatus ===
                  "Reorder Required"
              )
              .map((item) => (
                <div
                  className="low-stock-reorder-row"
                  key={item.id}
                >
                  <div>
                    <strong>
                      {item.item}
                    </strong>

                    <span>
                      {item.supplier}
                    </span>
                  </div>

                  <div>
                    <strong>
                      {Math.max(
                        item.reorderLevel -
                          item.currentStock,
                        0
                      )}{" "}
                      {item.unit}
                    </strong>

                    <span>
                      Suggested reorder
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {selectedAlert && (
        <div
          className="low-stock-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedAlert(null);
            }
          }}
        >
          <div className="low-stock-modal">
            <div className="low-stock-modal-header">
              <div>
                <p>
                  INVENTORY ALERT
                </p>

                <h2>
                  {selectedAlert.item}
                </h2>

                <span>
                  {selectedAlert.code}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedAlert(null)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="low-stock-modal-body">
              <div className="low-stock-detail-grid">
                <Detail
                  label="Stock Type"
                  value={
                    selectedAlert.stockType
                  }
                />

                <Detail
                  label="Current Stock"
                  value={`${selectedAlert.currentStock} ${selectedAlert.unit}`}
                />

                <Detail
                  label="Minimum Stock"
                  value={`${selectedAlert.minimumStock} ${selectedAlert.unit}`}
                />

                <Detail
                  label="Reorder Level"
                  value={`${selectedAlert.reorderLevel} ${selectedAlert.unit}`}
                />

                <Detail
                  label="Shortage to Minimum"
                  value={`${Math.max(
                    selectedAlert.minimumStock -
                      selectedAlert.currentStock,
                    0
                  )} ${
                    selectedAlert.unit
                  }`}
                />

                <Detail
                  label="Suggested Reorder"
                  value={`${Math.max(
                    selectedAlert.reorderLevel -
                      selectedAlert.currentStock,
                    0
                  )} ${
                    selectedAlert.unit
                  }`}
                />

                <Detail
                  label="Supplier / Source"
                  value={
                    selectedAlert.supplier
                  }
                />

                <Detail
                  label="Storage Location"
                  value={
                    selectedAlert.location
                  }
                />

                <Detail
                  label="Last Received"
                  value={
                    selectedAlert.lastReceived
                  }
                />

                <Detail
                  label="Average Daily Consumption"
                  value={`${selectedAlert.avgDailyConsumption} ${selectedAlert.unit}/day`}
                />

                <Detail
                  label="Estimated Days Remaining"
                  value={
                    selectedAlert.currentStock ===
                    0
                      ? "0 Days"
                      : `${Math.floor(
                          selectedAlert.currentStock /
                            selectedAlert.avgDailyConsumption
                        )} Days`
                  }
                />

                <Detail
                  label="Alert Level"
                  value={
                    selectedAlert.alertLevel
                  }
                />

                <Detail
                  label="Action Status"
                  value={
                    selectedAlert.actionStatus
                  }
                />
              </div>
            </div>

            <div className="low-stock-modal-footer">
              <button
                type="button"
                className="low-stock-close-button"
                onClick={() =>
                  setSelectedAlert(null)
                }
              >
                Close
              </button>

              <button
                type="button"
                className="low-stock-reorder-button"
                onClick={() =>
                  markForReorder(
                    selectedAlert.id
                  )
                }
              >
                <ShoppingCart size={15} />
                Mark for Reorder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`low-stock-summary-card ${type}`}
    >
      <div className="low-stock-summary-icon">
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

function AlertRow({
  item,
  onView,
  onReorder,
}) {
  const shortage = Math.max(
    item.minimumStock -
      item.currentStock,
    0
  );

  const daysRemaining =
    item.currentStock === 0
      ? 0
      : Math.floor(
          item.currentStock /
            item.avgDailyConsumption
        );

  const alertClass =
    item.alertLevel
      .toLowerCase()
      .replaceAll(" ", "-");

  const actionClass =
    item.actionStatus
      .toLowerCase()
      .replaceAll(" ", "-");

  return (
    <tr>
      <td>
        <div className="low-stock-item">
          <strong>
            {item.item}
          </strong>

          <span>{item.code}</span>
        </div>
      </td>

      <td>
        {item.stockType}
      </td>

      <td>
        <strong>
          {item.currentStock.toLocaleString(
            "en-IN"
          )}{" "}
          {item.unit}
        </strong>
      </td>

      <td>
        {item.minimumStock.toLocaleString(
          "en-IN"
        )}{" "}
        {item.unit}
      </td>

      <td>
        {item.reorderLevel.toLocaleString(
          "en-IN"
        )}{" "}
        {item.unit}
      </td>

      <td>
        <span
          className={
            shortage > 0
              ? "low-stock-shortage danger"
              : "low-stock-shortage"
          }
        >
          {shortage.toLocaleString(
            "en-IN"
          )}{" "}
          {item.unit}
        </span>
      </td>

      <td>
        {item.supplier}
      </td>

      <td>
        {item.location}
      </td>

      <td>
        {item.lastReceived}
      </td>

      <td>
        {item.avgDailyConsumption}{" "}
        {item.unit}/day
      </td>

      <td>
        <strong
          className={
            daysRemaining <= 5
              ? "low-stock-days critical"
              : "low-stock-days"
          }
        >
          {daysRemaining} Days
        </strong>
      </td>

      <td>
        <span
          className={`low-stock-alert-badge ${alertClass}`}
        >
          {item.alertLevel}
        </span>
      </td>

      <td>
        <span
          className={`low-stock-action-badge ${actionClass}`}
        >
          {item.actionStatus}
        </span>
      </td>

      <td>
        <div className="low-stock-actions">
          <button
            type="button"
            className="low-stock-view-button"
            onClick={onView}
          >
            <Eye size={14} />
            View
          </button>

          {item.actionStatus !==
            "Reorder Required" && (
            <button
              type="button"
              className="low-stock-row-reorder"
              onClick={onReorder}
            >
              Reorder
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="low-stock-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default LowStockAlertsPage;