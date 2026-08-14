import { useMemo, useState } from "react";

import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Download,
  Eye,
  FileBarChart,
  Filter,
  PackageCheck,
  RefreshCcw,
  Search,
  ShoppingCart,
  XCircle,
} from "lucide-react";

import "../../styles/orders/orderReportsHistory.css";

const mockOrders = [
  {
    id: "ORD-2026-1048",
    poNumber: "PO-45821",
    customer: "Apex Engineering",
    product: "PP Rod",
    material: "Polypropylene",
    hsn: "391690",
    orderDate: "2026-08-08",
    deliveryDate: "2026-08-14",
    status: "Delivered",
    priority: "Normal",
    quantity: 480,
    unit: "KG",
    value: 148560,
  },
  {
    id: "ORD-2026-1047",
    poNumber: "PO-45809",
    customer: "Nova Plastics",
    product: "HDPE Sheet",
    material: "HDPE",
    hsn: "392099",
    orderDate: "2026-08-07",
    deliveryDate: "2026-08-15",
    status: "Dispatched",
    priority: "High",
    quantity: 310,
    unit: "KG",
    value: 98200,
  },
  {
    id: "ORD-2026-1046",
    poNumber: "PO-45796",
    customer: "Orbit Industries",
    product: "Nylon Rod",
    material: "Nylon",
    hsn: "392099",
    orderDate: "2026-08-06",
    deliveryDate: "2026-08-13",
    status: "Production",
    priority: "Urgent",
    quantity: 225,
    unit: "KG",
    value: 87450,
  },
  {
    id: "ORD-2026-1045",
    poNumber: "PO-45772",
    customer: "Vertex Components",
    product: "Teflon Rod",
    material: "PTFE",
    hsn: "391690",
    orderDate: "2026-08-05",
    deliveryDate: "2026-08-12",
    status: "Cancelled",
    priority: "Normal",
    quantity: 120,
    unit: "KG",
    value: 54600,
  },
  {
    id: "ORD-2026-1044",
    poNumber: "PO-45751",
    customer: "Prime Process Systems",
    product: "Cast Nylon Round Rod",
    material: "Cast Nylon",
    hsn: "392099",
    orderDate: "2026-08-04",
    deliveryDate: "2026-08-11",
    status: "Delivered",
    priority: "High",
    quantity: 350,
    unit: "KG",
    value: 126000,
  },
  {
    id: "ORD-2026-1043",
    poNumber: "PO-45720",
    customer: "Delta Fabrication",
    product: "UHMW Rod",
    material: "UHMW",
    hsn: "391690",
    orderDate: "2026-08-03",
    deliveryDate: "2026-08-10",
    status: "Delivered",
    priority: "Normal",
    quantity: 275,
    unit: "KG",
    value: 105875,
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

function OrderReportsHistoryPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedOrder, setSelectedOrder] =
    useState(null);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return mockOrders.filter((order) => {
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.poNumber.toLowerCase().includes(query) ||
        order.customer.toLowerCase().includes(query) ||
        order.product.toLowerCase().includes(query) ||
        order.material.toLowerCase().includes(query) ||
        order.hsn.toLowerCase().includes(query);

      const matchesStatus =
        status === "All" || order.status === status;

      const matchesPriority =
        priority === "All" ||
        order.priority === priority;

      const matchesFrom =
        !fromDate || order.orderDate >= fromDate;

      const matchesTo =
        !toDate || order.orderDate <= toDate;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [
    search,
    status,
    priority,
    fromDate,
    toDate,
  ]);

  const statistics = useMemo(() => {
    const total = mockOrders.length;

    const delivered = mockOrders.filter(
      (order) => order.status === "Delivered"
    ).length;

    const cancelled = mockOrders.filter(
      (order) => order.status === "Cancelled"
    ).length;

    const totalValue = mockOrders
      .filter((order) => order.status !== "Cancelled")
      .reduce(
        (sum, order) => sum + order.value,
        0
      );

    return {
      total,
      delivered,
      cancelled,
      totalValue,
    };
  }, []);

  const resetFilters = () => {
    setSearch("");
    setStatus("All");
    setPriority("All");
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="order-history-page">
      <section className="order-history-header">
        <div>
          <p className="order-history-eyebrow">
            Orders
          </p>

          <h1>Order Reports & History</h1>

          <p>
            Review order records, lifecycle history
            and commercial performance from one place.
          </p>
        </div>

        <div className="order-history-header-actions">
          <button
            type="button"
            className="order-history-secondary-button"
            onClick={resetFilters}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="order-history-primary-button"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </section>

      <section className="order-history-stats">
        <StatCard
          icon={<ShoppingCart size={19} />}
          label="Total Orders"
          value={statistics.total}
          detail="Recorded orders"
        />

        <StatCard
          icon={<PackageCheck size={19} />}
          label="Completed Orders"
          value={statistics.delivered}
          detail="Successfully delivered"
        />

        <StatCard
          icon={<XCircle size={19} />}
          label="Cancelled Orders"
          value={statistics.cancelled}
          detail="Cancelled records"
        />

        <StatCard
          icon={<CircleDollarSign size={19} />}
          label="Order Value"
          value={formatCurrency(
            statistics.totalValue
          )}
          detail="Excluding cancelled orders"
        />
      </section>

      <section className="order-history-card">
        <div className="order-history-card-title">
          <div className="order-history-card-icon">
            <Filter size={18} />
          </div>

          <div>
            <h2>Search & Filters</h2>
            <p>
              Find historical orders using operational
              or commercial information.
            </p>
          </div>
        </div>

        <div className="order-history-filter-grid">
          <label className="order-history-search">
            <span>Search Orders</span>

            <div>
              <Search size={16} />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Order ID, PO, customer, product or HSN..."
              />
            </div>
          </label>

          <FilterSelect
            label="Status"
            value={status}
            onChange={setStatus}
            options={[
              "All",
              "Production",
              "Dispatched",
              "Delivered",
              "Cancelled",
            ]}
          />

          <FilterSelect
            label="Priority"
            value={priority}
            onChange={setPriority}
            options={[
              "All",
              "Normal",
              "High",
              "Urgent",
              "Critical",
            ]}
          />

          <label className="order-history-filter-field">
            <span>From Date</span>

            <input
              type="date"
              value={fromDate}
              onChange={(event) =>
                setFromDate(event.target.value)
              }
            />
          </label>

          <label className="order-history-filter-field">
            <span>To Date</span>

            <input
              type="date"
              value={toDate}
              onChange={(event) =>
                setToDate(event.target.value)
              }
            />
          </label>

          <button
            type="button"
            className="order-history-clear-button"
            onClick={resetFilters}
          >
            Clear Filters
          </button>
        </div>
      </section>

      <section className="order-history-card">
        <div className="order-history-table-header">
          <div className="order-history-card-title">
            <div className="order-history-card-icon">
              <FileBarChart size={18} />
            </div>

            <div>
              <h2>Order History</h2>
              <p>
                {filteredOrders.length} records found
              </p>
            </div>
          </div>

          <div className="order-history-record-count">
            Showing {filteredOrders.length} of{" "}
            {mockOrders.length}
          </div>
        </div>

        <div className="order-history-table-wrap">
          <table className="order-history-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Order Date</th>
                <th>Delivery</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Value</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <div className="order-history-order-cell">
                      <strong>{order.id}</strong>
                      <span>{order.poNumber}</span>
                    </div>
                  </td>

                  <td>{order.customer}</td>

                  <td>
                    <div className="order-history-product-cell">
                      <strong>{order.product}</strong>
                      <span>
                        {order.material} · {order.hsn}
                      </span>
                    </div>
                  </td>

                  <td>{order.orderDate}</td>

                  <td>{order.deliveryDate}</td>

                  <td>
                    <PriorityBadge
                      priority={order.priority}
                    />
                  </td>

                  <td>
                    <StatusBadge
                      status={order.status}
                    />
                  </td>

                  <td className="order-history-value">
                    {formatCurrency(order.value)}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="order-history-view-button"
                      onClick={() =>
                        setSelectedOrder(order)
                      }
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="order-history-empty"
                  >
                    No orders match the selected
                    filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="order-history-insights">
        <div className="order-history-card">
          <div className="order-history-card-title">
            <div className="order-history-card-icon">
              <BarChart3 size={18} />
            </div>

            <div>
              <h2>Order Performance</h2>
              <p>
                Quick operational summary.
              </p>
            </div>
          </div>

          <PerformanceRow
            label="Delivery Completion"
            value={`${Math.round(
              (statistics.delivered /
                statistics.total) *
                100
            )}%`}
          />

          <PerformanceRow
            label="Active Orders"
            value={String(
              statistics.total -
                statistics.delivered -
                statistics.cancelled
            )}
          />

          <PerformanceRow
            label="Cancellation Rate"
            value={`${Math.round(
              (statistics.cancelled /
                statistics.total) *
                100
            )}%`}
          />
        </div>

        <div className="order-history-card">
          <div className="order-history-card-title">
            <div className="order-history-card-icon">
              <Clock3 size={18} />
            </div>

            <div>
              <h2>Recent Activity</h2>
              <p>
                Latest lifecycle movements.
              </p>
            </div>
          </div>

          <ActivityRow
            title="Order delivered"
            detail="ORD-2026-1048 · Apex Engineering"
            time="Today"
          />

          <ActivityRow
            title="Order dispatched"
            detail="ORD-2026-1047 · Nova Plastics"
            time="Today"
          />

          <ActivityRow
            title="Production in progress"
            detail="ORD-2026-1046 · Orbit Industries"
            time="Yesterday"
          />
        </div>
      </section>

      {selectedOrder && (
        <OrderDetailsPanel
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  detail,
}) {
  return (
    <div className="order-history-stat-card">
      <div className="order-history-stat-top">
        <div className="order-history-stat-icon">
          {icon}
        </div>
      </div>

      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <label className="order-history-filter-field">
      <span>{label}</span>

      <div className="order-history-select-wrap">
        <select
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
        >
          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>

        <ChevronDown size={14} />
      </div>
    </label>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`order-history-status ${status
        .toLowerCase()
        .replaceAll(" ", "-")}`}
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  return (
    <span
      className={`order-history-priority ${priority.toLowerCase()}`}
    >
      {priority}
    </span>
  );
}

function PerformanceRow({
  label,
  value,
}) {
  return (
    <div className="order-history-performance-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ActivityRow({
  title,
  detail,
  time,
}) {
  return (
    <div className="order-history-activity">
      <div className="order-history-activity-dot" />

      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>

      <span>{time}</span>
    </div>
  );
}

function OrderDetailsPanel({
  order,
  onClose,
}) {
  return (
    <div
      className="order-history-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="order-history-modal"
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        <div className="order-history-modal-header">
          <div>
            <p>ORDER RECORD</p>
            <h2>{order.id}</h2>
            <span>{order.poNumber}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="order-history-modal-status">
          <StatusBadge status={order.status} />
          <PriorityBadge
            priority={order.priority}
          />
        </div>

        <div className="order-history-modal-grid">
          <Detail
            label="Customer"
            value={order.customer}
          />

          <Detail
            label="Product Material"
            value={order.material}
          />

          <Detail
            label="Product"
            value={order.product}
          />

          <Detail
            label="HSN Code"
            value={order.hsn}
          />

          <Detail
            label="Quantity"
            value={`${order.quantity} ${order.unit}`}
          />

          <Detail
            label="Order Value"
            value={formatCurrency(order.value)}
          />

          <Detail
            label="Order Date"
            value={order.orderDate}
          />

          <Detail
            label="Delivery Date"
            value={order.deliveryDate}
          />
        </div>

        <div className="order-history-lifecycle">
          <h3>Order Lifecycle</h3>

          <LifecycleStep
            title="Order Created"
            detail={order.orderDate}
            complete
          />

          <LifecycleStep
            title="Production"
            detail="Production activity recorded"
            complete={
              order.status !== "Cancelled"
            }
          />

          <LifecycleStep
            title="Dispatch"
            detail="Dispatch activity"
            complete={[
              "Dispatched",
              "Delivered",
            ].includes(order.status)}
          />

          <LifecycleStep
            title="Delivered"
            detail={order.deliveryDate}
            complete={
              order.status === "Delivered"
            }
          />
        </div>

        <div className="order-history-modal-footer">
          <button
            type="button"
            onClick={onClose}
          >
            Close
          </button>

          <button type="button">
            <Download size={15} />
            Export Order
          </button>
        </div>
      </div>
    </div>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="order-history-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function LifecycleStep({
  title,
  detail,
  complete,
}) {
  return (
    <div className="order-history-lifecycle-step">
      <div
        className={`order-history-lifecycle-icon ${
          complete ? "complete" : ""
        }`}
      >
        {complete ? (
          <CheckCircle2 size={16} />
        ) : (
          <Clock3 size={16} />
        )}
      </div>

      <div>
        <strong>{title}</strong>
        <span>{detail}</span>
      </div>
    </div>
  );
}

export default OrderReportsHistoryPage;