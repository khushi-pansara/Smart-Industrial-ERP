import { useNavigate } from "react-router-dom";

import {
  AlertTriangle,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  ClipboardList,
  PackageCheck,
  Plus,
  RefreshCcw,
  Search,
  Truck,
  XCircle,
} from "lucide-react";

import "../../styles/orders/orderOverview.css";

function OrderOverviewPage() {
  const navigate = useNavigate();

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleCreateOrder = () => {
    navigate("/home/orders/create");
  };

  return (
    <div className="order-overview-page">
      <section className="order-overview-header">
        <div>
          <p className="order-overview-eyebrow">
            Orders
          </p>

          <h1>Order Overview</h1>

          <p>
            Track order health, priorities, production readiness,
            dispatches, and delivery risks from one place.
          </p>
        </div>

        <div className="order-overview-actions">
          <button
            type="button"
            className="order-secondary-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="order-primary-button"
            onClick={handleCreateOrder}
          >
            <Plus size={16} />
            Create Order
          </button>
        </div>
      </section>

      <section className="order-overview-kpis">
        <OrderKpi
          title="Total Orders"
          value="186"
          subtitle="This month"
          icon={<ClipboardList size={21} />}
        />

        <OrderKpi
          title="Urgent Orders"
          value="7"
          subtitle="Need immediate attention"
          icon={<AlertTriangle size={21} />}
          status="warning"
        />

        <OrderKpi
          title="In Production"
          value="42"
          subtitle="Currently being processed"
          icon={<Clock3 size={21} />}
          status="info"
        />

        <OrderKpi
          title="Ready for Dispatch"
          value="18"
          subtitle="Awaiting shipment"
          icon={<PackageCheck size={21} />}
          status="success"
        />

        <OrderKpi
          title="Delayed"
          value="5"
          subtitle="Past planned timeline"
          icon={<XCircle size={21} />}
          status="danger"
        />
      </section>

      <section className="order-overview-main-grid">
        <div className="order-overview-panel order-status-panel">
          <div className="order-panel-header">
            <div>
              <h2>Order Status Distribution</h2>
              <p>
                Current order flow across all active stages.
              </p>
            </div>

            <button type="button">
              This Month
            </button>
          </div>

          <div className="order-status-content">
            <div className="order-status-donut">
              <div className="order-status-center">
                <strong>186</strong>
                <span>Total Orders</span>
              </div>
            </div>

            <div className="order-status-list">
              <OrderStatusRow
                label="Confirmed"
                value="76"
                className="confirmed"
              />

              <OrderStatusRow
                label="In Production"
                value="58"
                className="production"
              />

              <OrderStatusRow
                label="Pending"
                value="32"
                className="pending"
              />

              <OrderStatusRow
                label="Ready for Dispatch"
                value="14"
                className="dispatch"
              />

              <OrderStatusRow
                label="Delayed / Exception"
                value="6"
                className="delayed"
              />
            </div>
          </div>
        </div>

        <div className="order-overview-panel priority-panel">
          <div className="order-panel-header">
            <div>
              <h2>Priority Queue</h2>
              <p>
                Orders requiring faster attention.
              </p>
            </div>
          </div>

          <PriorityOrder
            orderNo="ORD-2026-186"
            customer="Sharma Industries"
            product="PP Rod 50mm"
            due="Today"
            priority="Critical"
          />

          <PriorityOrder
            orderNo="ORD-2026-181"
            customer="Narmada Traders"
            product="HDPE Sheet 10mm"
            due="Tomorrow"
            priority="Urgent"
          />

          <PriorityOrder
            orderNo="ORD-2026-174"
            customer="Kohinoor Corp."
            product="Nylon Rod 40mm"
            due="9 Aug"
            priority="High"
          />
        </div>

        <div className="order-overview-panel delivery-panel">
          <div className="order-panel-header">
            <div>
              <h2>Upcoming Deliveries</h2>
              <p>
                Orders approaching dispatch.
              </p>
            </div>
          </div>

          <DeliveryRow
            title="Today"
            count="3"
            detail="2 ready · 1 awaiting QC"
          />

          <DeliveryRow
            title="Tomorrow"
            count="6"
            detail="4 in production · 2 ready"
          />

          <DeliveryRow
            title="This Week"
            count="19"
            detail="Across 11 customers"
          />
        </div>
      </section>

      <section className="order-overview-bottom-grid">
        <div className="order-overview-panel recent-order-panel">
          <div className="order-panel-header">
            <div>
              <h2>Recent Orders</h2>
              <p>
                Latest order activity across customers.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/home/orders/all")
              }
            >
              View All
            </button>
          </div>

          <div className="order-table-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search orders, customers or products..."
            />
          </div>

          <div className="order-table-wrapper">
            <table className="order-overview-table">
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Delivery</th>
                </tr>
              </thead>

              <tbody>
                <OverviewOrderRow
                  orderNo="ORD-2026-186"
                  customer="Sharma Industries"
                  product="PP Rod 50mm"
                  qty="5.2 MT"
                  status="In Production"
                  statusClass="production"
                  delivery="Today"
                />

                <OverviewOrderRow
                  orderNo="ORD-2026-185"
                  customer="Narmada Traders"
                  product="HDPE Sheet 10mm"
                  qty="3.8 MT"
                  status="Confirmed"
                  statusClass="confirmed"
                  delivery="Tomorrow"
                />

                <OverviewOrderRow
                  orderNo="ORD-2026-184"
                  customer="Kohinoor Corp."
                  product="Nylon Rod 40mm"
                  qty="2.5 MT"
                  status="Pending"
                  statusClass="pending"
                  delivery="10 Aug"
                />

                <OverviewOrderRow
                  orderNo="ORD-2026-183"
                  customer="ABC Plastics"
                  product="PP Sheet 8mm"
                  qty="4.1 MT"
                  status="Ready"
                  statusClass="dispatch"
                  delivery="Today"
                />
              </tbody>
            </table>
          </div>
        </div>

        <div className="order-overview-panel order-health-panel">
          <div className="order-panel-header">
            <div>
              <h2>Order Health</h2>
              <p>
                Current execution quality.
              </p>
            </div>
          </div>

          <HealthRow
            icon={<CheckCircle2 size={18} />}
            label="On-time orders"
            value="92%"
            status="success"
          />

          <HealthRow
            icon={<Truck size={18} />}
            label="Dispatch readiness"
            value="84%"
            status="info"
          />

          <HealthRow
            icon={<CircleDollarSign size={18} />}
            label="Payment cleared"
            value="88%"
            status="success"
          />

          <HealthRow
            icon={<AlertTriangle size={18} />}
            label="Orders at risk"
            value="6"
            status="warning"
          />
        </div>
      </section>
    </div>
  );
}

function OrderKpi({
  title,
  value,
  subtitle,
  icon,
  status = "default",
}) {
  return (
    <div className={`order-kpi-card ${status}`}>
      <div className="order-kpi-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}

function OrderStatusRow({
  label,
  value,
  className,
}) {
  return (
    <div className="order-status-row">
      <div>
        <span
          className={`order-status-dot ${className}`}
        ></span>

        {label}
      </div>

      <strong>{value}</strong>
    </div>
  );
}

function PriorityOrder({
  orderNo,
  customer,
  product,
  due,
  priority,
}) {
  return (
    <div className="priority-order">
      <div>
        <div className="priority-order-top">
          <strong>{orderNo}</strong>

          <span
            className={`priority-badge ${priority.toLowerCase()}`}
          >
            {priority}
          </span>
        </div>

        <h4>{customer}</h4>
        <p>{product}</p>
      </div>

      <span className="priority-due">
        {due}
      </span>
    </div>
  );
}

function DeliveryRow({
  title,
  count,
  detail,
}) {
  return (
    <div className="delivery-row">
      <div className="delivery-icon">
        <Truck size={18} />
      </div>

      <div>
        <h4>{title}</h4>
        <p>{detail}</p>
      </div>

      <strong>{count}</strong>
    </div>
  );
}

function OverviewOrderRow({
  orderNo,
  customer,
  product,
  qty,
  status,
  statusClass,
  delivery,
}) {
  return (
    <tr>
      <td>{orderNo}</td>
      <td>{customer}</td>
      <td>{product}</td>
      <td>{qty}</td>

      <td>
        <span
          className={`overview-status-pill ${statusClass}`}
        >
          {status}
        </span>
      </td>

      <td>{delivery}</td>
    </tr>
  );
}

function HealthRow({
  icon,
  label,
  value,
  status,
}) {
  return (
    <div className="health-row">
      <div
        className={`health-icon ${status}`}
      >
        {icon}
      </div>

      <span>{label}</span>

      <strong>{value}</strong>
    </div>
  );
}

export default OrderOverviewPage;