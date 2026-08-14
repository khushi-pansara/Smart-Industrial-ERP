import { useMemo, useState } from "react";

import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
  CheckCircle2,
  Clock3,
  Package,
  Search,
  Warehouse,
} from "lucide-react";

import "../../styles/inventory/inventoryOverview.css";

const inventoryData = [
  {
    id: 1,
    code: "RM-PP-001",
    name: "PP Raw Material",
    category: "Raw Material",
    stock: 4280,
    unit: "KG",
    minimum: 1500,
    location: "RM-A01",
    status: "Healthy",
    movement: "In",
  },
  {
    id: 2,
    code: "RM-HDPE-002",
    name: "HDPE Raw Material",
    category: "Raw Material",
    stock: 2860,
    unit: "KG",
    minimum: 1200,
    location: "RM-A02",
    status: "Healthy",
    movement: "Out",
  },
  {
    id: 3,
    code: "RM-NYLON-003",
    name: "Nylon Raw Material",
    category: "Raw Material",
    stock: 620,
    unit: "KG",
    minimum: 800,
    location: "RM-B01",
    status: "Low Stock",
    movement: "Out",
  },
  {
    id: 4,
    code: "RM-PTFE-004",
    name: "PTFE / Teflon Material",
    category: "Raw Material",
    stock: 940,
    unit: "KG",
    minimum: 700,
    location: "RM-B02",
    status: "Healthy",
    movement: "In",
  },
  {
    id: 5,
    code: "FG-PP50-021",
    name: "PP Rod 50mm",
    category: "Finished Goods",
    stock: 840,
    unit: "KG",
    minimum: 300,
    location: "FG-R01",
    status: "Healthy",
    movement: "In",
  },
  {
    id: 6,
    code: "FG-HDPE75-018",
    name: "HDPE Rod 75mm",
    category: "Finished Goods",
    stock: 190,
    unit: "KG",
    minimum: 250,
    location: "FG-R03",
    status: "Low Stock",
    movement: "Out",
  },
];

const recentMovements = [
  {
    id: 1,
    time: "10:42 AM",
    item: "PP Raw Material",
    reference: "GRN-2026-0814-04",
    quantity: "+750 KG",
    type: "Stock In",
  },
  {
    id: 2,
    time: "10:15 AM",
    item: "HDPE Raw Material",
    reference: "PROD-2026-184",
    quantity: "-320 KG",
    type: "Production Issue",
  },
  {
    id: 3,
    time: "09:48 AM",
    item: "PP Rod 50mm",
    reference: "PROD-2026-181",
    quantity: "+505 KG",
    type: "Production Receipt",
  },
  {
    id: 4,
    time: "09:05 AM",
    item: "Nylon Raw Material",
    reference: "PROD-2026-179",
    quantity: "-180 KG",
    type: "Production Issue",
  },
];

function InventoryOverviewPage() {
  const [search, setSearch] = useState("");

  const summary = useMemo(() => {
    const rawMaterial = inventoryData
      .filter(
        (item) =>
          item.category === "Raw Material"
      )
      .reduce(
        (total, item) => total + item.stock,
        0
      );

    const finishedGoods = inventoryData
      .filter(
        (item) =>
          item.category === "Finished Goods"
      )
      .reduce(
        (total, item) => total + item.stock,
        0
      );

    const lowStock = inventoryData.filter(
      (item) => item.stock < item.minimum
    ).length;

    return {
      rawMaterial,
      finishedGoods,
      lowStock,
      totalItems: inventoryData.length,
    };
  }, []);

  const filteredInventory = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return inventoryData;
    }

    return inventoryData.filter((item) =>
      [
        item.code,
        item.name,
        item.category,
        item.location,
        item.status,
      ].some((value) =>
        value
          .toLowerCase()
          .includes(query)
      )
    );
  }, [search]);

  return (
    <div className="inventory-overview-page">
      <section className="inventory-overview-header">
        <div>
          <p className="inventory-overview-eyebrow">
            Inventory
          </p>

          <h1>Inventory Overview</h1>

          <p>
            Monitor raw materials, finished
            goods, stock levels and inventory
            movements across the plant.
          </p>
        </div>

        <div className="inventory-overview-status">
          <span />
          Inventory Monitoring Active
        </div>
      </section>

      <section className="inventory-overview-summary">
        <SummaryCard
          icon={<Boxes size={20} />}
          label="Raw Material Stock"
          value={`${summary.rawMaterial.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Available for production"
        />

        <SummaryCard
          icon={<Package size={20} />}
          label="Finished Goods"
          value={`${summary.finishedGoods.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Available finished stock"
        />

        <SummaryCard
          icon={
            <AlertTriangle size={20} />
          }
          label="Low Stock Items"
          value={summary.lowStock}
          detail="Require attention"
          warning
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Tracked Items"
          value={summary.totalItems}
          detail="Inventory records"
        />
      </section>

      <section className="inventory-overview-grid">
        <div className="inventory-overview-card inventory-stock-card">
          <div className="inventory-card-header">
            <div>
              <h2>Current Stock</h2>

              <p>
                Current material and finished
                goods availability.
              </p>
            </div>

            <div className="inventory-search">
              <Search size={15} />

              <input
                type="text"
                placeholder="Search inventory..."
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
              />
            </div>
          </div>

          <div className="inventory-table-wrapper">
            <table className="inventory-overview-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Available Stock</th>
                  <th>Minimum Level</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredInventory.map(
                  (item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="inventory-item-name">
                          <strong>
                            {item.name}
                          </strong>

                          <span>
                            {item.code}
                          </span>
                        </div>
                      </td>

                      <td>
                        {item.category}
                      </td>

                      <td>
                        <strong>
                          {item.stock.toLocaleString(
                            "en-IN"
                          )}{" "}
                          {item.unit}
                        </strong>
                      </td>

                      <td>
                        {item.minimum.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {item.unit}
                      </td>

                      <td>
                        {item.location}
                      </td>

                      <td>
                        <StockStatus
                          status={
                            item.status
                          }
                        />
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="inventory-overview-card inventory-alert-card">
          <div className="inventory-card-header">
            <div>
              <h2>Stock Attention</h2>

              <p>
                Items requiring inventory
                action.
              </p>
            </div>

            <AlertTriangle size={18} />
          </div>

          <div className="inventory-alert-list">
            {inventoryData
              .filter(
                (item) =>
                  item.stock < item.minimum
              )
              .map((item) => (
                <div
                  className="inventory-alert-item"
                  key={item.id}
                >
                  <div className="inventory-alert-icon">
                    <AlertTriangle
                      size={16}
                    />
                  </div>

                  <div>
                    <strong>
                      {item.name}
                    </strong>

                    <p>
                      Available:{" "}
                      {item.stock}{" "}
                      {item.unit}
                    </p>

                    <span>
                      Minimum required:{" "}
                      {item.minimum}{" "}
                      {item.unit}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="inventory-overview-card inventory-movement-card">
        <div className="inventory-card-header">
          <div>
            <h2>Recent Stock Movement</h2>

            <p>
              Latest inventory transactions
              across production and stores.
            </p>
          </div>

          <Clock3 size={18} />
        </div>

        <div className="inventory-movement-list">
          {recentMovements.map(
            (movement) => (
              <div
                className="inventory-movement-row"
                key={movement.id}
              >
                <div
                  className={`inventory-movement-icon ${
                    movement.quantity.startsWith(
                      "+"
                    )
                      ? "incoming"
                      : "outgoing"
                  }`}
                >
                  {movement.quantity.startsWith(
                    "+"
                  ) ? (
                    <ArrowDownToLine
                      size={17}
                    />
                  ) : (
                    <ArrowUpFromLine
                      size={17}
                    />
                  )}
                </div>

                <div className="inventory-movement-main">
                  <strong>
                    {movement.item}
                  </strong>

                  <span>
                    {movement.reference}
                  </span>
                </div>

                <div className="inventory-movement-type">
                  {movement.type}
                </div>

                <strong
                  className={
                    movement.quantity.startsWith(
                      "+"
                    )
                      ? "inventory-qty-in"
                      : "inventory-qty-out"
                  }
                >
                  {movement.quantity}
                </strong>

                <span className="inventory-movement-time">
                  {movement.time}
                </span>
              </div>
            )
          )}
        </div>
      </section>

      <section className="inventory-overview-footer-note">
        <CheckCircle2 size={16} />

        <p>
          Inventory quantities shown here are
          temporary frontend data. Later,
          stock movements will update
          automatically from purchases,
          production consumption, finished
          production and dispatch records.
        </p>
      </section>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  detail,
  warning = false,
}) {
  return (
    <div
      className={`inventory-summary-card ${
        warning ? "warning" : ""
      }`}
    >
      <div className="inventory-summary-icon">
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

function StockStatus({ status }) {
  return (
    <span
      className={`inventory-stock-status ${
        status === "Low Stock"
          ? "low"
          : "healthy"
      }`}
    >
      {status}
    </span>
  );
}

export default InventoryOverviewPage;