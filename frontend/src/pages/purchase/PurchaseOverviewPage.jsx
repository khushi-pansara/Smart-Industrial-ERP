import { useMemo } from "react";

import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock3,
  IndianRupee,
  PackageCheck,
  ShoppingBag,
  Truck,
  Users,
} from "lucide-react";

import "../../styles/purchase/PurchaseOverviewPage.css";

const purchaseOrders = [
  {
    id: "PO-2026-001",
    supplier: "Reliance Polymers",
    material: "PP Granules",
    quantity: 2500,
    unit: "KG",
    value: 225000,
    status: "Received",
    paymentStatus: "Paid",
    expectedDate: "18 Aug 2026",
  },
  {
    id: "PO-2026-002",
    supplier: "Gujarat Polymer Traders",
    material: "HDPE Granules",
    quantity: 1800,
    unit: "KG",
    value: 171000,
    status: "In Transit",
    paymentStatus: "Pending",
    expectedDate: "22 Aug 2026",
  },
  {
    id: "PO-2026-003",
    supplier: "Prime Engineering Plastics",
    material: "Nylon Granules",
    quantity: 900,
    unit: "KG",
    value: 148500,
    status: "Pending",
    paymentStatus: "Pending",
    expectedDate: "25 Aug 2026",
  },
  {
    id: "PO-2026-004",
    supplier: "Industrial Polymer Supply",
    material: "Masterbatch Black",
    quantity: 300,
    unit: "KG",
    value: 54000,
    status: "Received",
    paymentStatus: "Partial",
    expectedDate: "17 Aug 2026",
  },
];

const supplierSummary = [
  {
    name: "Reliance Polymers",
    category: "PP Raw Material",
    openOrders: 1,
    totalValue: 225000,
  },
  {
    name: "Gujarat Polymer Traders",
    category: "HDPE Raw Material",
    openOrders: 1,
    totalValue: 171000,
  },
  {
    name: "Prime Engineering Plastics",
    category: "Nylon Raw Material",
    openOrders: 1,
    totalValue: 148500,
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function PurchaseOverviewPage() {
  const summary = useMemo(() => {
    const totalPurchaseValue =
      purchaseOrders.reduce(
        (total, order) =>
          total + order.value,
        0
      );

    const openOrders =
      purchaseOrders.filter(
        (order) =>
          order.status !== "Received"
      ).length;

    const receivedOrders =
      purchaseOrders.filter(
        (order) =>
          order.status === "Received"
      ).length;

    const pendingPayments =
      purchaseOrders.filter(
        (order) =>
          order.paymentStatus !== "Paid"
      ).length;

    return {
      totalPurchaseValue,
      openOrders,
      receivedOrders,
      pendingPayments,
    };
  }, []);

  return (
    <div className="purchase-overview-page">
      <section className="purchase-overview-header">
        <div>
          <p className="purchase-overview-eyebrow">
            Purchase Management
          </p>

          <h1>Purchase Overview</h1>

          <p>
            Monitor purchase orders,
            suppliers, incoming materials,
            pending deliveries and supplier
            payments.
          </p>
        </div>
      </section>

      <section className="purchase-overview-summary-grid">
        <SummaryCard
          icon={
            <IndianRupee size={20} />
          }
          label="Purchase Value"
          value={formatCurrency(
            summary.totalPurchaseValue
          )}
          detail="Total purchase order value"
          type="value"
        />

        <SummaryCard
          icon={<ShoppingBag size={20} />}
          label="Open Purchase Orders"
          value={summary.openOrders}
          detail="Awaiting receipt"
          type="open"
        />

        <SummaryCard
          icon={
            <PackageCheck size={20} />
          }
          label="Material Received"
          value={summary.receivedOrders}
          detail="Completed receipts"
          type="received"
        />

        <SummaryCard
          icon={<Clock3 size={20} />}
          label="Pending Payments"
          value={
            summary.pendingPayments
          }
          detail="Supplier payments due"
          type="pending"
        />
      </section>

      <section className="purchase-overview-grid">
        <div className="purchase-overview-panel purchase-overview-orders">
          <div className="purchase-overview-panel-header">
            <div>
              <h2>
                Recent Purchase Orders
              </h2>

              <p>
                Latest purchase activity
                and delivery status.
              </p>
            </div>

            <span>
              {purchaseOrders.length} Orders
            </span>
          </div>

          <div className="purchase-overview-table-wrapper">
            <table className="purchase-overview-table">
              <thead>
                <tr>
                  <th>PO Number</th>
                  <th>Supplier</th>
                  <th>Material</th>
                  <th>Quantity</th>
                  <th>Value</th>
                  <th>Expected</th>
                  <th>Status</th>
                  <th>Payment</th>
                </tr>
              </thead>

              <tbody>
                {purchaseOrders.map(
                  (order) => (
                    <tr key={order.id}>
                      <td>
                        <strong>
                          {order.id}
                        </strong>
                      </td>

                      <td>
                        {order.supplier}
                      </td>

                      <td>
                        {order.material}
                      </td>

                      <td>
                        {order.quantity.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {order.unit}
                      </td>

                      <td>
                        {formatCurrency(
                          order.value
                        )}
                      </td>

                      <td>
                        {
                          order.expectedDate
                        }
                      </td>

                      <td>
                        <StatusBadge
                          value={order.status}
                        />
                      </td>

                      <td>
                        <StatusBadge
                          value={
                            order.paymentStatus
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

        <div className="purchase-overview-side-column">
          <div className="purchase-overview-panel">
            <div className="purchase-overview-panel-header">
              <div>
                <h2>Supplier Summary</h2>

                <p>
                  Current supplier activity.
                </p>
              </div>
            </div>

            <div className="purchase-overview-supplier-list">
              {supplierSummary.map(
                (supplier) => (
                  <div
                    key={supplier.name}
                    className="purchase-overview-supplier-item"
                  >
                    <div className="purchase-overview-supplier-icon">
                      <Users size={17} />
                    </div>

                    <div className="purchase-overview-supplier-content">
                      <strong>
                        {supplier.name}
                      </strong>

                      <span>
                        {supplier.category}
                      </span>

                      <small>
                        {
                          supplier.openOrders
                        }{" "}
                        open order •{" "}
                        {formatCurrency(
                          supplier.totalValue
                        )}
                      </small>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="purchase-overview-panel">
            <div className="purchase-overview-panel-header">
              <div>
                <h2>
                  Purchase Attention
                </h2>

                <p>
                  Items needing action.
                </p>
              </div>
            </div>

            <div className="purchase-overview-alert-list">
              <AlertItem
                icon={
                  <Truck size={17} />
                }
                title="Incoming Material"
                text="HDPE Granules expected on 22 Aug 2026."
              />

              <AlertItem
                icon={
                  <AlertTriangle
                    size={17}
                  />
                }
                title="Pending PO"
                text="Nylon Granules purchase order is awaiting supplier confirmation."
              />

              <AlertItem
                icon={
                  <Clock3 size={17} />
                }
                title="Supplier Payment"
                text="3 purchase orders have pending or partial payment."
              />

              <AlertItem
                icon={
                  <Boxes size={17} />
                }
                title="Inventory Link"
                text="Received raw material will later update inventory automatically."
              />
            </div>
          </div>
        </div>
      </section>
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
      className={`purchase-overview-summary-card ${type}`}
    >
      <div className="purchase-overview-summary-icon">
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

function StatusBadge({ value }) {
  const className = value
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`purchase-overview-status ${className}`}
    >
      {value}
    </span>
  );
}

function AlertItem({
  icon,
  title,
  text,
}) {
  return (
    <div className="purchase-overview-alert-item">
      <div className="purchase-overview-alert-icon">
        {icon}
      </div>

      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default PurchaseOverviewPage;