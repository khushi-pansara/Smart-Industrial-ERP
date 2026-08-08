import {
  Box,
  ClipboardList,
  Factory,
  Plus,
  Send,
  ShieldCheck,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  WandSparkles,
} from "lucide-react";

import brandConfig from "../../config/brandConfig";
import "../../styles/home.css";

function HomePage() {
  const userName =
    brandConfig.currentUser?.name || "Admin";

  return (
    <div className="dashboard-content">
        <section className="dashboard-heading-row">
          <div>
            <h1>Welcome back, {userName}! 👋</h1>

            <p>
              Here’s what’s happening in your business today.
            </p>
          </div>

          <div className="quick-actions-row">
            <button type="button">
              <Plus size={16} />
              New Order
            </button>

            <button type="button">
              <Plus size={16} />
              Add Production
            </button>

            <button type="button">
              <Plus size={16} />
              Stock Entry
            </button>

            <button
              type="button"
              className="ai-action-button"
            >
              <WandSparkles size={16} />
              AI Assistant
            </button>
          </div>
        </section>

        <section className="kpi-grid">
          <KpiCard
            title="Total Turnover (MTD)"
            value="₹ 2,45,70,320"
            change="18.6%"
            positive
            icon={<ShieldCheck size={22} />}
          />

          <KpiCard
            title="Total Orders"
            value="186"
            change="12.4%"
            positive
            icon={<ShoppingCart size={22} />}
          />

          <KpiCard
            title="Production Output"
            value="325.4 MT"
            change="15.8%"
            positive
            icon={<Factory size={22} />}
          />

          <KpiCard
            title="Inventory Value"
            value="₹ 1,12,40,500"
            change="4.3%"
            icon={<Box size={22} />}
          />

          <KpiCard
            title="Pending Orders"
            value="42"
            change="8.2%"
            icon={<ClipboardList size={22} />}
          />
        </section>

        <section className="dashboard-grid-main">
          <div className="panel turnover-panel">
            <PanelHeader title="Turnover Overview" />

            <div className="big-metric">
              ₹ 2,45,70,320

              <span className="positive-text">
                <TrendingUp size={16} />
                18.6%
              </span>
            </div>

            <div className="line-chart-placeholder">
              <div className="chart-line"></div>
            </div>
          </div>

          <div className="panel product-panel">
            <PanelHeader title="Top Selling Products" />

            <div className="donut-row">
              <div className="donut-chart">
                <span>
                  Total
                  <strong>325.4</strong>
                  MT
                </span>
              </div>

              <ul className="product-list">
                <li>
                  <span className="dot navy"></span>
                  PP Rod — 120.5 MT
                </li>

                <li>
                  <span className="dot blue"></span>
                  HDPE Rod — 85.3 MT
                </li>

                <li>
                  <span className="dot green"></span>
                  Nylon Rod — 62.4 MT
                </li>

                <li>
                  <span className="dot orange"></span>
                  PP Sheet — 34.8 MT
                </li>

                <li>
                  <span className="dot red"></span>
                  Others — 22.4 MT
                </li>
              </ul>
            </div>
          </div>

          <aside className="ai-panel">
            <div className="ai-panel-header">
              <WandSparkles size={22} />

              <div>
                <h3>AI Business Assistant</h3>
                <span>Beta</span>
              </div>
            </div>

            <p>
              Ask anything about turnover, stock, production,
              sales, purchase, and business performance.
            </p>

            <div className="ai-suggestions">
              <button type="button">
                Show turnover trends for this month
              </button>

              <button type="button">
                What is the stock status of PP Rod?
              </button>

              <button type="button">
                Which raw materials are running low?
              </button>

              <button type="button">
                Suggest production plan for next week
              </button>

              <button type="button">
                Top 5 customers by sales this month
              </button>
            </div>

            <div className="ai-input">
              <input
                type="text"
                placeholder="Ask me anything..."
              />

              <button
                type="button"
                aria-label="Send AI question"
              >
                <Send size={17} />
              </button>
            </div>

            <small>
              AI can make mistakes. Please verify important
              data.
            </small>
          </aside>
        </section>

        <section className="dashboard-grid-secondary">
          <div className="panel recent-orders-panel">
            <PanelHeader
              title="Recent Orders"
              link="View All"
            />

            <table>
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Delivery Date</th>
                </tr>
              </thead>

              <tbody>
                <OrderRow
                  no="ORD-2024-186"
                  customer="Sharma Industries"
                  product="PP Rod (50mm)"
                  qty="5.2 MT"
                  status="In Progress"
                  date="28 May 2024"
                />

                <OrderRow
                  no="ORD-2024-185"
                  customer="Narmada Traders"
                  product="HDPE Sheet (10mm)"
                  qty="3.8 MT"
                  status="Confirmed"
                  date="26 May 2024"
                />

                <OrderRow
                  no="ORD-2024-184"
                  customer="Kohinoor Corp."
                  product="Nylon Rod (40mm)"
                  qty="2.5 MT"
                  status="Pending"
                  date="30 May 2024"
                />

                <OrderRow
                  no="ORD-2024-183"
                  customer="ABC Plastics"
                  product="PP Sheet (8mm)"
                  qty="4.1 MT"
                  status="In Progress"
                  date="27 May 2024"
                />
              </tbody>
            </table>
          </div>

          <div className="panel stock-alert-panel">
            <PanelHeader
              title="Stock Alert"
              link="View All"
            />

            <StockItem
              name="PP Raw Material"
              qty="2.4 MT"
              status="Low Stock"
            />

            <StockItem
              name="Masterbatch White"
              qty="18 KG"
              status="Low Stock"
            />

            <StockItem
              name="HDPE Raw Material"
              qty="1.8 MT"
              status="Low Stock"
            />

            <StockItem
              name="Nylon Raw Material"
              qty="3.2 MT"
              status="Reorder Soon"
            />
          </div>
        </section>

        <section className="bottom-chart-grid">
          <div className="panel">
            <PanelHeader title="Production Overview" />

            <div className="bar-chart-placeholder">
              <div style={{ height: "58%" }}></div>
              <div style={{ height: "74%" }}></div>
              <div style={{ height: "66%" }}></div>
              <div style={{ height: "80%" }}></div>
              <div style={{ height: "90%" }}></div>
            </div>
          </div>

          <div className="panel">
            <PanelHeader title="Inventory Value Trend" />

            <div className="area-chart-placeholder"></div>
          </div>

          <div className="panel">
            <PanelHeader title="Order Status Distribution" />

            <div className="donut-row">
              <div className="donut-chart status-donut">
                <span>
                  Total
                  <strong>186</strong>
                </span>
              </div>

              <ul className="product-list">
                <li>
                  <span className="dot green"></span>
                  Confirmed — 76
                </li>

                <li>
                  <span className="dot blue"></span>
                  In Progress — 58
                </li>

                <li>
                  <span className="dot orange"></span>
                  Pending — 32
                </li>

                <li>
                  <span className="dot red"></span>
                  Cancelled — 20
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
  );
}

function KpiCard({
  title,
  value,
  change,
  positive,
  icon,
}) {
  return (
    <div className="kpi-card">
      <div className="kpi-icon">{icon}</div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>

        <span
          className={
            positive
              ? "kpi-change positive"
              : "kpi-change negative"
          }
        >
          {positive ? (
            <TrendingUp size={14} />
          ) : (
            <TrendingDown size={14} />
          )}

          {change} vs last month
        </span>
      </div>

      <div className="mini-sparkline"></div>
    </div>
  );
}

function PanelHeader({ title, link }) {
  return (
    <div className="panel-header">
      <h3>{title}</h3>

      {link ? (
        <button type="button">{link}</button>
      ) : (
        <button type="button">This Month</button>
      )}
    </div>
  );
}

function OrderRow({
  no,
  customer,
  product,
  qty,
  status,
  date,
}) {
  const statusClass = status
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <tr>
      <td>{no}</td>
      <td>{customer}</td>
      <td>{product}</td>
      <td>{qty}</td>

      <td>
        <span
          className={`status-pill ${statusClass}`}
        >
          {status}
        </span>
      </td>

      <td>{date}</td>
    </tr>
  );
}

function StockItem({ name, qty, status }) {
  return (
    <div className="stock-item">
      <div>
        <h4>{name}</h4>
        <p>Available: {qty}</p>
      </div>

      <span>{status}</span>
    </div>
  );
}

export default HomePage;