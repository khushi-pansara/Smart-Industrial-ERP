import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeIndianRupee,
  CircleDollarSign,
  Clock3,
  FileText,
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";

import "../../styles/sales/SalesOverviewPage.css";

function SalesOverviewPage() {
  const salesStats = [
    {
      title: "Total Sales",
      value: "₹18,45,600",
      subtitle: "Current month",
      icon: IndianRupee,
      trend: "+12.4%",
      positive: true,
    },
    {
      title: "Sales Orders",
      value: "148",
      subtitle: "Current month",
      icon: ShoppingCart,
      trend: "+8.2%",
      positive: true,
    },
    {
      title: "Outstanding",
      value: "₹4,28,500",
      subtitle: "Pending receivables",
      icon: Clock3,
      trend: "+3.6%",
      positive: false,
    },
    {
      title: "Active Customers",
      value: "64",
      subtitle: "Current customers",
      icon: Users,
      trend: "+5.1%",
      positive: true,
    },
  ];

  const recentSales = [
    {
      invoice: "INV-1028",
      customer: "Apex Engineering",
      amount: "₹1,24,500",
      status: "Paid",
    },
    {
      invoice: "INV-1027",
      customer: "Shree Industries",
      amount: "₹86,750",
      status: "Pending",
    },
    {
      invoice: "INV-1026",
      customer: "Prime Polymers",
      amount: "₹2,18,000",
      status: "Partial",
    },
    {
      invoice: "INV-1025",
      customer: "Western Engineering",
      amount: "₹74,200",
      status: "Paid",
    },
  ];

  return (
    <div className="sales-overview-page">
      {/* ========================================
          PAGE HEADER
          ======================================== */}

      <div className="sales-page-header">
        <div>
          <p className="sales-page-eyebrow">
            Sales Management
          </p>

          <h1>Sales Overview</h1>

          <p className="sales-page-description">
            Track sales performance, customer activity,
            invoices and outstanding receivables.
          </p>
        </div>

        <button
          type="button"
          className="sales-report-button"
        >
          <FileText size={17} />
          Sales Report
        </button>
      </div>

      {/* ========================================
          SUMMARY CARDS
          ======================================== */}

      <div className="sales-stats-grid">
        {salesStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              className="sales-stat-card"
              key={stat.title}
            >
              <div className="sales-stat-top">
                <div className="sales-stat-icon">
                  <Icon size={20} />
                </div>

                <span
                  className={`sales-stat-trend ${
                    stat.positive
                      ? "positive"
                      : "negative"
                  }`}
                >
                  {stat.positive ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}

                  {stat.trend}
                </span>
              </div>

              <p className="sales-stat-title">
                {stat.title}
              </p>

              <h2>{stat.value}</h2>

              <p className="sales-stat-subtitle">
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* ========================================
          SALES PERFORMANCE
          ======================================== */}

      <div className="sales-content-grid">
        <section className="sales-panel sales-performance-panel">
          <div className="sales-panel-header">
            <div>
              <h3>Sales Performance</h3>

              <p>
                Monthly sales performance overview
              </p>
            </div>

            <TrendingUp size={20} />
          </div>

          <div className="sales-performance-placeholder">
            <div className="performance-icon">
              <BadgeIndianRupee size={28} />
            </div>

            <h4>Sales Analytics</h4>

            <p>
              Sales charts will use live backend data
              when the analytics API is connected.
            </p>
          </div>
        </section>

        {/* ========================================
            RECEIVABLE SUMMARY
            ======================================== */}

        <section className="sales-panel">
          <div className="sales-panel-header">
            <div>
              <h3>Receivables</h3>

              <p>
                Current payment position
              </p>
            </div>

            <CircleDollarSign size={20} />
          </div>

          <div className="receivable-list">
            <div className="receivable-row">
              <span>Total Receivable</span>
              <strong>₹4,28,500</strong>
            </div>

            <div className="receivable-row">
              <span>Due This Week</span>
              <strong>₹1,46,800</strong>
            </div>

            <div className="receivable-row">
              <span>Overdue</span>
              <strong className="receivable-danger">
                ₹82,400
              </strong>
            </div>

            <div className="receivable-row">
              <span>Received This Month</span>
              <strong className="receivable-success">
                ₹14,17,100
              </strong>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================
          RECENT SALES
          ======================================== */}

      <section className="sales-panel sales-recent-panel">
        <div className="sales-panel-header">
          <div>
            <h3>Recent Sales</h3>

            <p>
              Latest invoices and customer transactions
            </p>
          </div>
        </div>

        <div className="sales-table-wrapper">
          <table className="sales-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentSales.map((sale) => (
                <tr key={sale.invoice}>
                  <td>
                    <strong>{sale.invoice}</strong>
                  </td>

                  <td>{sale.customer}</td>

                  <td>{sale.amount}</td>

                  <td>
                    <span
                      className={`sales-status ${sale.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {sale.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default SalesOverviewPage;