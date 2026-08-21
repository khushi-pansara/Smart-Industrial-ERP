import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Eye,
  Filter,
  IndianRupee,
  PackageCheck,
  Search,
  ShoppingCart,
  Truck,
} from "lucide-react";

import "../../styles/sales/SalesOrdersPage.css";

function SalesOrdersPage() {
  /*
    TEMPORARY FRONTEND DATA

    Later this will come from the backend/database.
    We are keeping the UI ready for API integration.
  */

  const salesOrders = [
    {
      id: "SO-2026-0148",
      customer: "Apex Engineering",
      orderDate: "18 Aug 2026",
      deliveryDate: "24 Aug 2026",
      amount: "₹1,24,500",
      payment: "Paid",
      status: "Production",
    },
    {
      id: "SO-2026-0147",
      customer: "Shree Industries",
      orderDate: "18 Aug 2026",
      deliveryDate: "22 Aug 2026",
      amount: "₹86,750",
      payment: "Pending",
      status: "Confirmed",
    },
    {
      id: "SO-2026-0146",
      customer: "Prime Polymers",
      orderDate: "17 Aug 2026",
      deliveryDate: "21 Aug 2026",
      amount: "₹2,18,000",
      payment: "Partial",
      status: "Ready",
    },
    {
      id: "SO-2026-0145",
      customer: "Western Engineering",
      orderDate: "16 Aug 2026",
      deliveryDate: "20 Aug 2026",
      amount: "₹74,200",
      payment: "Paid",
      status: "Dispatched",
    },
    {
      id: "SO-2026-0144",
      customer: "Shakti Plastics",
      orderDate: "15 Aug 2026",
      deliveryDate: "19 Aug 2026",
      amount: "₹1,56,400",
      payment: "Pending",
      status: "Delivered",
    },
  ];

  const summaryCards = [
    {
      title: "Total Sales Orders",
      value: "148",
      subtitle: "Current month",
      icon: ShoppingCart,
    },
    {
      title: "Order Value",
      value: "₹18.45L",
      subtitle: "Current month",
      icon: IndianRupee,
    },
    {
      title: "In Production",
      value: "32",
      subtitle: "Active orders",
      icon: Clock3,
    },
    {
      title: "Ready / Dispatched",
      value: "41",
      subtitle: "Awaiting or under delivery",
      icon: Truck,
    },
  ];

  const getStatusClass = (status) => {
    return status
      .toLowerCase()
      .replaceAll(" ", "-")
      .replaceAll("/", "-");
  };

  return (
    <div className="sales-orders-page">
      {/* ========================================
          PAGE HEADER
          ======================================== */}

      <div className="sales-orders-header">
        <div>
          <p className="sales-orders-eyebrow">
            Sales Management
          </p>

          <h1>Sales Orders</h1>

          <p className="sales-orders-description">
            View and track customer sales orders from
            confirmation through production and delivery.
          </p>
        </div>
      </div>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <div className="sales-orders-summary-grid">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              className="sales-orders-summary-card"
              key={card.title}
            >
              <div className="sales-orders-summary-icon">
                <Icon size={20} />
              </div>

              <div>
                <p>{card.title}</p>

                <h2>{card.value}</h2>

                <span>{card.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================
          MAIN PANEL
          ======================================== */}

      <section className="sales-orders-panel">
        <div className="sales-orders-panel-header">
          <div>
            <h3>All Sales Orders</h3>

            <p>
              Manage and monitor current customer orders
            </p>
          </div>

          <span className="sales-orders-count">
            {salesOrders.length} Orders
          </span>
        </div>

        {/* ========================================
            SEARCH / FILTERS
            ======================================== */}

        <div className="sales-orders-toolbar">
          <div className="sales-orders-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search order or customer..."
            />
          </div>

          <div className="sales-orders-filter">
            <Filter size={16} />

            <select defaultValue="all">
              <option value="all">
                All Status
              </option>

              <option value="confirmed">
                Confirmed
              </option>

              <option value="production">
                Production
              </option>

              <option value="ready">
                Ready
              </option>

              <option value="dispatched">
                Dispatched
              </option>

              <option value="delivered">
                Delivered
              </option>
            </select>
          </div>

          <div className="sales-orders-filter">
            <CalendarDays size={16} />

            <select defaultValue="month">
              <option value="today">
                Today
              </option>

              <option value="week">
                This Week
              </option>

              <option value="month">
                This Month
              </option>

              <option value="all">
                All Time
              </option>
            </select>
          </div>
        </div>

        {/* ========================================
            TABLE
            ======================================== */}

        <div className="sales-orders-table-wrapper">
          <table className="sales-orders-table">
            <thead>
              <tr>
                <th>Sales Order</th>
                <th>Customer</th>
                <th>Order Date</th>
                <th>Delivery Date</th>
                <th>Order Value</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {salesOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <div className="sales-order-number">
                      <PackageCheck size={16} />

                      <strong>
                        {order.id}
                      </strong>
                    </div>
                  </td>

                  <td>
                    {order.customer}
                  </td>

                  <td>
                    {order.orderDate}
                  </td>

                  <td>
                    {order.deliveryDate}
                  </td>

                  <td>
                    <strong className="sales-order-amount">
                      {order.amount}
                    </strong>
                  </td>

                  <td>
                    <span
                      className={`sales-payment-status ${order.payment.toLowerCase()}`}
                    >
                      {order.payment}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`sales-order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status ===
                      "Delivered" ? (
                        <CheckCircle2
                          size={13}
                        />
                      ) : null}

                      {order.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="sales-order-view-button"
                      aria-label={`View ${order.id}`}
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ========================================
            FOOTER
            ======================================== */}

        <div className="sales-orders-table-footer">
          <p>
            Showing {salesOrders.length} temporary
            frontend records
          </p>

          <div className="sales-orders-pagination">
            <button
              type="button"
              disabled
            >
              Previous
            </button>

            <span>1</span>

            <button type="button">
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SalesOrdersPage;