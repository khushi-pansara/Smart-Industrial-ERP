import { useNavigate } from "react-router-dom";

import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Filter,
  MoreHorizontal,
  Plus,
  RefreshCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import "../../styles/orders/allOrders.css";

function AllOrdersPage() {
  const navigate = useNavigate();

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleCreateOrder = () => {
    navigate("/home/orders/create");
  };

  return (
    <div className="all-orders-page">
      <section className="all-orders-header">
        <div>
          <p className="all-orders-eyebrow">
            Orders
          </p>

          <h1>All Orders</h1>

          <p>
            View, search, filter, and manage every order
            across your business.
          </p>
        </div>

        <div className="all-orders-header-actions">
          <button
            type="button"
            className="all-orders-refresh-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="all-orders-primary-button"
            onClick={handleCreateOrder}
          >
            <Plus size={16} />
            Create Order
          </button>
        </div>
      </section>

      <section className="all-orders-summary-grid">
        <SummaryCard
          title="Total Orders"
          value="186"
        />

        <SummaryCard
          title="Confirmed"
          value="76"
          status="confirmed"
        />

        <SummaryCard
          title="In Production"
          value="58"
          status="production"
        />

        <SummaryCard
          title="Pending"
          value="32"
          status="pending"
        />

        <SummaryCard
          title="Delayed"
          value="5"
          status="delayed"
        />
      </section>

      <section className="all-orders-panel">
        <div className="all-orders-toolbar">
          <div className="all-orders-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search order no., customer, product..."
            />
          </div>

          <div className="all-orders-filters">
            <button type="button">
              <Filter size={16} />
              Status
            </button>

            <button type="button">
              <SlidersHorizontal size={16} />
              More Filters
            </button>
          </div>
        </div>

        <div className="all-orders-table-wrapper">
          <table className="all-orders-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Order Date</th>
                <th>Delivery Date</th>
                <th>Sales Person</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              <AllOrdersRow
                orderNo="ORD-2026-186"
                customer="Sharma Industries"
                product="PP Rod 50mm"
                quantity="5.2 MT"
                priority="Critical"
                priorityClass="critical"
                status="In Production"
                statusClass="production"
                orderDate="07 Aug 2026"
                deliveryDate="08 Aug 2026"
                salesPerson="A. Patel"
              />

              <AllOrdersRow
                orderNo="ORD-2026-185"
                customer="Narmada Traders"
                product="HDPE Sheet 10mm"
                quantity="3.8 MT"
                priority="Normal"
                priorityClass="normal"
                status="Confirmed"
                statusClass="confirmed"
                orderDate="06 Aug 2026"
                deliveryDate="09 Aug 2026"
                salesPerson="R. Shah"
              />

              <AllOrdersRow
                orderNo="ORD-2026-184"
                customer="Kohinoor Corp."
                product="Nylon Rod 40mm"
                quantity="2.5 MT"
                priority="High"
                priorityClass="high"
                status="Pending"
                statusClass="pending"
                orderDate="06 Aug 2026"
                deliveryDate="10 Aug 2026"
                salesPerson="A. Patel"
              />

              <AllOrdersRow
                orderNo="ORD-2026-183"
                customer="ABC Plastics"
                product="PP Sheet 8mm"
                quantity="4.1 MT"
                priority="Urgent"
                priorityClass="urgent"
                status="Ready"
                statusClass="ready"
                orderDate="05 Aug 2026"
                deliveryDate="08 Aug 2026"
                salesPerson="K. Mehta"
              />

              <AllOrdersRow
                orderNo="ORD-2026-182"
                customer="Prime Polymer"
                product="HDPE Rod 75mm"
                quantity="6.4 MT"
                priority="Normal"
                priorityClass="normal"
                status="Delayed"
                statusClass="delayed"
                orderDate="04 Aug 2026"
                deliveryDate="07 Aug 2026"
                salesPerson="R. Shah"
              />

              <AllOrdersRow
                orderNo="ORD-2026-181"
                customer="Galaxy Engineering"
                product="Teflon Rod 30mm"
                quantity="1.7 MT"
                priority="High"
                priorityClass="high"
                status="In Production"
                statusClass="production"
                orderDate="04 Aug 2026"
                deliveryDate="11 Aug 2026"
                salesPerson="K. Mehta"
              />
            </tbody>
          </table>
        </div>

        <div className="all-orders-footer">
          <p>
            Showing <strong>1–6</strong> of{" "}
            <strong>186</strong> orders
          </p>

          <div className="all-orders-pagination">
            <button
              type="button"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              className="active-page"
            >
              1
            </button>

            <button type="button">
              2
            </button>

            <button type="button">
              3
            </button>

            <span>...</span>

            <button type="button">
              31
            </button>

            <button
              type="button"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  status = "default",
}) {
  return (
    <div
      className={`all-orders-summary-card ${status}`}
    >
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}

function AllOrdersRow({
  orderNo,
  customer,
  product,
  quantity,
  priority,
  priorityClass,
  status,
  statusClass,
  orderDate,
  deliveryDate,
  salesPerson,
}) {
  return (
    <tr>
      <td>
        <button
          type="button"
          className="order-number-button"
        >
          {orderNo}
        </button>
      </td>

      <td>{customer}</td>
      <td>{product}</td>
      <td>{quantity}</td>

      <td>
        <span
          className={`all-orders-priority ${priorityClass}`}
        >
          {priority}
        </span>
      </td>

      <td>
        <span
          className={`all-orders-status ${statusClass}`}
        >
          {status}
        </span>
      </td>

      <td>{orderDate}</td>
      <td>{deliveryDate}</td>
      <td>{salesPerson}</td>

      <td>
        <div className="all-orders-row-actions">
          <button
            type="button"
            aria-label={`View ${orderNo}`}
          >
            <Eye size={16} />
          </button>

          <button
            type="button"
            aria-label={`More actions for ${orderNo}`}
          >
            <MoreHorizontal size={17} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default AllOrdersPage;