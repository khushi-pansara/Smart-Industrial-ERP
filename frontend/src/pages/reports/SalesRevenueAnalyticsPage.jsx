import {
  useMemo,
  useState,
} from "react";

import {
  BadgeIndianRupee,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Eye,
  FileText,
  PackageCheck,
  Search,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

import "../../styles/reports/SalesRevenueAnalyticsPage.css";

const monthlySales = [
  {
    month: "Mar",
    revenue: 5100000,
    orders: 96,
    collected: 4350000,
    returns: 125000,
  },
  {
    month: "Apr",
    revenue: 5480000,
    orders: 103,
    collected: 4610000,
    returns: 98000,
  },
  {
    month: "May",
    revenue: 5920000,
    orders: 109,
    collected: 5070000,
    returns: 142000,
  },
  {
    month: "Jun",
    revenue: 6210000,
    orders: 116,
    collected: 5350000,
    returns: 117000,
  },
  {
    month: "Jul",
    revenue: 6550000,
    orders: 122,
    collected: 5680000,
    returns: 136000,
  },
  {
    month: "Aug",
    revenue: 6845000,
    orders: 128,
    collected: 5740000,
    returns: 118000,
  },
];

const customerPerformance = [
  {
    customer: "Apex Engineering",
    orders: 18,
    revenue: 1260000,
    collected: 1040000,
    outstanding: 220000,
    overdue: 85000,
    contribution: 18.4,
    averageOrder: 70000,
    returns: 35000,
    status: "Strong",
  },
  {
    customer: "Shree Industries",
    orders: 15,
    revenue: 985000,
    collected: 875000,
    outstanding: 110000,
    overdue: 0,
    contribution: 14.4,
    averageOrder: 65667,
    returns: 18000,
    status: "Strong",
  },
  {
    customer: "Prime Polymers",
    orders: 12,
    revenue: 830000,
    collected: 650000,
    outstanding: 180000,
    overdue: 65000,
    contribution: 12.1,
    averageOrder: 69167,
    returns: 24000,
    status: "Watch",
  },
  {
    customer: "Kaveri Engineering",
    orders: 10,
    revenue: 745000,
    collected: 590000,
    outstanding: 155000,
    overdue: 95000,
    contribution: 10.9,
    averageOrder: 74500,
    returns: 12000,
    status: "Watch",
  },
  {
    customer: "Orbit Engineering",
    orders: 8,
    revenue: 520000,
    collected: 440000,
    outstanding: 80000,
    overdue: 0,
    contribution: 7.6,
    averageOrder: 65000,
    returns: 0,
    status: "Stable",
  },
  {
    customer: "Zenith Process Systems",
    orders: 7,
    revenue: 465000,
    collected: 360000,
    outstanding: 105000,
    overdue: 45000,
    contribution: 6.8,
    averageOrder: 66429,
    returns: 15000,
    status: "Watch",
  },
];

const productPerformance = [
  {
    product: "PP Rod",
    quantity: 11850,
    revenue: 1950000,
    contribution: 28.5,
    growth: 8.7,
    returns: 42000,
    averageRate: 164.56,
  },
  {
    product: "HDPE Sheet",
    quantity: 8240,
    revenue: 1430000,
    contribution: 20.9,
    growth: 5.4,
    returns: 28000,
    averageRate: 173.54,
  },
  {
    product: "Nylon Rod",
    quantity: 5480,
    revenue: 1120000,
    contribution: 16.4,
    growth: 11.2,
    returns: 17000,
    averageRate: 204.38,
  },
  {
    product: "Teflon Rod",
    quantity: 1850,
    revenue: 825000,
    contribution: 12.1,
    growth: 3.8,
    returns: 9000,
    averageRate: 445.95,
  },
  {
    product: "PP Sheet",
    quantity: 3920,
    revenue: 705000,
    contribution: 10.3,
    growth: -1.8,
    returns: 14000,
    averageRate: 179.85,
  },
  {
    product: "HDPE Rod",
    quantity: 3140,
    revenue: 515000,
    contribution: 7.5,
    growth: 6.1,
    returns: 8000,
    averageRate: 164.01,
  },
];

const receivableAgeing = [
  {
    bucket: "Current",
    amount: 520000,
    invoices: 18,
    percentage: 40.5,
    severity: "good",
  },
  {
    bucket: "1–30 Days",
    amount: 280000,
    invoices: 9,
    percentage: 21.8,
    severity: "good",
  },
  {
    bucket: "31–60 Days",
    amount: 215000,
    invoices: 6,
    percentage: 16.7,
    severity: "watch",
  },
  {
    bucket: "61–90 Days",
    amount: 145000,
    invoices: 4,
    percentage: 11.3,
    severity: "warning",
  },
  {
    bucket: "90+ Days",
    amount: 125000,
    invoices: 3,
    percentage: 9.7,
    severity: "critical",
  },
];

const quotationFunnel = [
  {
    stage: "Quotations Created",
    count: 86,
    value: 7250000,
    conversion: 100,
  },
  {
    stage: "Customer Discussion",
    count: 71,
    value: 6150000,
    conversion: 82.6,
  },
  {
    stage: "Negotiation",
    count: 62,
    value: 5480000,
    conversion: 72.1,
  },
  {
    stage: "Converted Orders",
    count: 54,
    value: 4560000,
    conversion: 62.8,
  },
];

const salesInsights = [
  {
    id: "INS-001",
    title: "PP Rod remains the highest revenue contributor",
    detail:
      "PP Rod currently contributes 28.5% of total sales revenue.",
    type: "Positive",
  },
  {
    id: "INS-002",
    title: "₹3.7 lakh receivables are older than 60 days",
    detail:
      "Management should prioritize overdue collection follow-ups.",
    type: "Attention",
  },
  {
    id: "INS-003",
    title: "Quotation conversion currently stands at 62.8%",
    detail:
      "Conversion remains healthy but lost quotation analysis can improve performance further.",
    type: "Positive",
  },
  {
    id: "INS-004",
    title: "Apex Engineering contributes the highest customer revenue",
    detail:
      "Customer contributes 18.4% of total monthly sales.",
    type: "Information",
  },
  {
    id: "INS-005",
    title: "PP Sheet revenue declined compared with last month",
    detail:
      "PP Sheet shows a negative growth rate of 1.8%.",
    type: "Attention",
  },
];

function formatCurrency(value) {
  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }
  ).format(value);
}

function SalesRevenueAnalyticsPage() {
  const [search, setSearch] =
    useState("");

  const [
    customerStatusFilter,
    setCustomerStatusFilter,
  ] = useState("All");

  const [
    selectedCustomer,
    setSelectedCustomer,
  ] = useState(null);

  const latestMonth =
    monthlySales[
      monthlySales.length - 1
    ];

  const previousMonth =
    monthlySales[
      monthlySales.length - 2
    ];

  const totalOutstanding =
    customerPerformance.reduce(
      (total, item) =>
        total +
        item.outstanding,
      0
    );

  const totalOverdue =
    customerPerformance.reduce(
      (total, item) =>
        total +
        item.overdue,
      0
    );

  const totalReturns =
    monthlySales.reduce(
      (total, item) =>
        total +
        item.returns,
      0
    );

  const averageOrderValue =
    latestMonth.revenue /
    latestMonth.orders;

  const collectionEfficiency =
    (latestMonth.collected /
      latestMonth.revenue) *
    100;

  const revenueGrowth =
    ((latestMonth.revenue -
      previousMonth.revenue) /
      previousMonth.revenue) *
    100;

  const orderGrowth =
    ((latestMonth.orders -
      previousMonth.orders) /
      previousMonth.orders) *
    100;

  const filteredCustomers =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return customerPerformance.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.customer,
              item.orders,
              item.revenue,
              item.collected,
              item.outstanding,
              item.status,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            customerStatusFilter ===
              "All" ||
            item.status ===
              customerStatusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      search,
      customerStatusFilter,
    ]);

  return (
    <div className="sales-revenue-analytics-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="sales-revenue-analytics-header">
        <div>
          <p className="sales-revenue-analytics-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            Sales & Revenue Analytics
          </h1>

          <p>
            Analyse revenue growth,
            customer contribution,
            product performance,
            quotation conversion,
            collections, receivables,
            overdue balances and returns.
          </p>
        </div>

        <div className="sales-revenue-analytics-period">
          <CalendarDays
            size={17}
          />

          <div>
            <span>
              Reporting Period
            </span>

            <strong>
              August 2026
            </strong>
          </div>
        </div>
      </section>

      {/* ========================================
          PRIMARY KPIs
          ======================================== */}

      <section className="sales-revenue-analytics-kpi-grid">
        <KpiCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Revenue"
          value={formatCurrency(
            latestMonth.revenue
          )}
          detail="Current month"
          change={revenueGrowth}
          type="revenue"
        />

        <KpiCard
          icon={
            <ShoppingCart
              size={20}
            />
          }
          label="Sales Orders"
          value={
            latestMonth.orders
          }
          detail="Current month"
          change={orderGrowth}
          type="orders"
        />

        <KpiCard
          icon={
            <CircleDollarSign
              size={20}
            />
          }
          label="Receivables"
          value={formatCurrency(
            totalOutstanding
          )}
          detail="Customer outstanding"
          type="receivable"
        />

        <KpiCard
          icon={
            <Clock3
              size={20}
            />
          }
          label="Overdue"
          value={formatCurrency(
            totalOverdue
          )}
          detail="Past due amount"
          type="overdue"
        />

        <KpiCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Collection Efficiency"
          value={`${collectionEfficiency.toFixed(
            1
          )}%`}
          detail="Collected vs billed"
          type="collection"
        />

        <KpiCard
          icon={
            <BarChart3
              size={20}
            />
          }
          label="Avg. Order Value"
          value={formatCurrency(
            averageOrderValue
          )}
          detail="Revenue per order"
          type="average"
        />
      </section>

      {/* ========================================
          SECONDARY KPI
          ======================================== */}

      <section className="sales-revenue-analytics-secondary-grid">
        <MiniCard
          label="Quotation Conversion"
          value="62.8%"
          detail="Quotation to sales order"
          icon={
            <FileText
              size={18}
            />
          }
          type="quotation"
        />

        <MiniCard
          label="Total Returns"
          value={formatCurrency(
            totalReturns
          )}
          detail="Last six months"
          icon={
            <PackageCheck
              size={18}
            />
          }
          type="returns"
        />

        <MiniCard
          label="Top Customer"
          value="Apex Engineering"
          detail="18.4% revenue contribution"
          icon={
            <Users size={18} />
          }
          type="customer"
        />

        <MiniCard
          label="Top Product"
          value="PP Rod"
          detail="28.5% revenue contribution"
          icon={
            <TrendingUp
              size={18}
            />
          }
          type="product"
        />
      </section>

      {/* ========================================
          MONTHLY TREND
          ======================================== */}

      <section className="sales-revenue-analytics-panel">
        <div className="sales-revenue-analytics-panel-header">
          <div>
            <h2>
              Monthly Revenue Performance
            </h2>

            <p>
              Revenue, collection and
              return movement across the
              last six months.
            </p>
          </div>

          <span>
            6 Months
          </span>
        </div>

        <div className="sales-revenue-analytics-month-grid">
          {monthlySales.map(
            (item, index) => {
              const previous =
                index > 0
                  ? monthlySales[
                      index - 1
                    ]
                  : null;

              const growth =
                previous
                  ? ((item.revenue -
                      previous.revenue) /
                      previous.revenue) *
                    100
                  : 0;

              return (
                <div
                  key={item.month}
                  className="sales-revenue-analytics-month-card"
                >
                  <div className="sales-revenue-analytics-month-top">
                    <strong>
                      {item.month}
                    </strong>

                    {index >
                      0 && (
                      <GrowthBadge
                        value={
                          growth
                        }
                      />
                    )}
                  </div>

                  <MetricRow
                    label="Revenue"
                    value={formatCurrency(
                      item.revenue
                    )}
                  />

                  <MetricRow
                    label="Orders"
                    value={
                      item.orders
                    }
                  />

                  <MetricRow
                    label="Collected"
                    value={formatCurrency(
                      item.collected
                    )}
                  />

                  <MetricRow
                    label="Returns"
                    value={formatCurrency(
                      item.returns
                    )}
                  />
                </div>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          PRODUCT PERFORMANCE
          ======================================== */}

      <section className="sales-revenue-analytics-panel">
        <div className="sales-revenue-analytics-panel-header">
          <div>
            <h2>
              Product Revenue Performance
            </h2>

            <p>
              Compare sales value,
              quantity, contribution and
              growth by product group.
            </p>
          </div>

          <span>
            {
              productPerformance.length
            }{" "}
            Products
          </span>
        </div>

        <div className="sales-revenue-analytics-product-grid">
          {productPerformance.map(
            (item) => (
              <div
                key={item.product}
                className="sales-revenue-analytics-product-card"
              >
                <div className="sales-revenue-analytics-product-top">
                  <div>
                    <p>
                      {
                        item.product
                      }
                    </p>

                    <h3>
                      {formatCurrency(
                        item.revenue
                      )}
                    </h3>
                  </div>

                  <GrowthBadge
                    value={
                      item.growth
                    }
                  />
                </div>

                <div className="sales-revenue-analytics-product-stats">
                  <div>
                    <span>
                      Qty Sold
                    </span>

                    <strong>
                      {item.quantity.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </strong>
                  </div>

                  <div>
                    <span>
                      Contribution
                    </span>

                    <strong>
                      {
                        item.contribution
                      }
                      %
                    </strong>
                  </div>

                  <div>
                    <span>
                      Avg. Rate
                    </span>

                    <strong>
                      ₹
                      {item.averageRate.toFixed(
                        2
                      )}
                      /KG
                    </strong>
                  </div>

                  <div>
                    <span>
                      Returns
                    </span>

                    <strong>
                      {formatCurrency(
                        item.returns
                      )}
                    </strong>
                  </div>
                </div>

                <div className="sales-revenue-analytics-contribution-track">
                  <span
                    style={{
                      width: `${item.contribution}%`,
                    }}
                  />
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          CUSTOMER ANALYSIS
          ======================================== */}

      <section className="sales-revenue-analytics-panel">
        <div className="sales-revenue-analytics-panel-header">
          <div>
            <h2>
              Customer Performance
            </h2>

            <p>
              Revenue contribution,
              collections, outstanding
              balances and overdue
              exposure by customer.
            </p>
          </div>

          <span>
            {
              filteredCustomers.length
            }{" "}
            Customers
          </span>
        </div>

        <div className="sales-revenue-analytics-toolbar">
          <div className="sales-revenue-analytics-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search customer, status or amount..."
            />
          </div>

          <select
            value={
              customerStatusFilter
            }
            onChange={(event) =>
              setCustomerStatusFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Strong">
              Strong
            </option>

            <option value="Stable">
              Stable
            </option>

            <option value="Watch">
              Watch
            </option>
          </select>
        </div>

        <div className="sales-revenue-analytics-table-wrapper">
          <table className="sales-revenue-analytics-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Orders</th>
                <th>Revenue</th>
                <th>Collected</th>
                <th>Outstanding</th>
                <th>Overdue</th>
                <th>Contribution</th>
                <th>Avg. Order Value</th>
                <th>Returns</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map(
                (item) => (
                  <tr
                    key={
                      item.customer
                    }
                  >
                    <td>
                      <strong>
                        {
                          item.customer
                        }
                      </strong>
                    </td>

                    <td>
                      {item.orders}
                    </td>

                    <td>
                      {formatCurrency(
                        item.revenue
                      )}
                    </td>

                    <td>
                      {formatCurrency(
                        item.collected
                      )}
                    </td>

                    <td>
                      <strong>
                        {formatCurrency(
                          item.outstanding
                        )}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={
                          item.overdue >
                          0
                            ? "sales-revenue-overdue-value"
                            : ""
                        }
                      >
                        {formatCurrency(
                          item.overdue
                        )}
                      </span>
                    </td>

                    <td>
                      {
                        item.contribution
                      }
                      %
                    </td>

                    <td>
                      {formatCurrency(
                        item.averageOrder
                      )}
                    </td>

                    <td>
                      {formatCurrency(
                        item.returns
                      )}
                    </td>

                    <td>
                      <CustomerStatus
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="sales-revenue-analytics-view-button"
                        onClick={() =>
                          setSelectedCustomer(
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
          RECEIVABLE + FUNNEL
          ======================================== */}

      <section className="sales-revenue-analytics-double-grid">
        <div className="sales-revenue-analytics-panel">
          <div className="sales-revenue-analytics-panel-header">
            <div>
              <h2>
                Receivable Ageing
              </h2>

              <p>
                Outstanding customer
                balances by ageing
                period.
              </p>
            </div>

            <span>
              {formatCurrency(
                receivableAgeing.reduce(
                  (
                    total,
                    item
                  ) =>
                    total +
                    item.amount,
                  0
                )
              )}
            </span>
          </div>

          <div className="sales-revenue-ageing-list">
            {receivableAgeing.map(
              (item) => (
                <div
                  key={
                    item.bucket
                  }
                  className="sales-revenue-ageing-item"
                >
                  <div className="sales-revenue-ageing-top">
                    <div>
                      <strong>
                        {
                          item.bucket
                        }
                      </strong>

                      <span>
                        {
                          item.invoices
                        }{" "}
                        invoices
                      </span>
                    </div>

                    <div>
                      <strong>
                        {formatCurrency(
                          item.amount
                        )}
                      </strong>

                      <span>
                        {
                          item.percentage
                        }
                        %
                      </span>
                    </div>
                  </div>

                  <div className="sales-revenue-ageing-track">
                    <span
                      className={
                        item.severity
                      }
                      style={{
                        width: `${item.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="sales-revenue-analytics-panel">
          <div className="sales-revenue-analytics-panel-header">
            <div>
              <h2>
                Quotation Funnel
              </h2>

              <p>
                Conversion from
                quotation creation to
                confirmed order.
              </p>
            </div>

            <span>
              62.8% Converted
            </span>
          </div>

          <div className="sales-revenue-funnel-list">
            {quotationFunnel.map(
              (item) => (
                <div
                  key={
                    item.stage
                  }
                  className="sales-revenue-funnel-item"
                >
                  <div className="sales-revenue-funnel-top">
                    <div>
                      <strong>
                        {
                          item.stage
                        }
                      </strong>

                      <span>
                        {
                          item.count
                        }{" "}
                        records
                      </span>
                    </div>

                    <div>
                      <strong>
                        {
                          item.conversion
                        }
                        %
                      </strong>

                      <span>
                        {formatCurrency(
                          item.value
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="sales-revenue-funnel-track">
                    <span
                      style={{
                        width: `${item.conversion}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ========================================
          MANAGEMENT INSIGHTS
          ======================================== */}

      <section className="sales-revenue-analytics-panel">
        <div className="sales-revenue-analytics-panel-header">
          <div>
            <h2>
              Management Insights
            </h2>

            <p>
              Important observations
              generated from current
              sales performance.
            </p>
          </div>

          <span>
            {
              salesInsights.length
            }{" "}
            Insights
          </span>
        </div>

        <div className="sales-revenue-insight-grid">
          {salesInsights.map(
            (item) => (
              <div
                key={item.id}
                className={`sales-revenue-insight-card ${item.type.toLowerCase()}`}
              >
                <div className="sales-revenue-insight-icon">
                  {item.type ===
                  "Positive" ? (
                    <TrendingUp
                      size={17}
                    />
                  ) : item.type ===
                    "Attention" ? (
                    <Clock3
                      size={17}
                    />
                  ) : (
                    <BarChart3
                      size={17}
                    />
                  )}
                </div>

                <div>
                  <strong>
                    {
                      item.title
                    }
                  </strong>

                  <p>
                    {
                      item.detail
                    }
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          CUSTOMER DETAIL MODAL
          ======================================== */}

      {selectedCustomer && (
        <div
          className="sales-revenue-analytics-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedCustomer(
                null
              );
            }
          }}
        >
          <div className="sales-revenue-analytics-modal">
            <div className="sales-revenue-analytics-modal-header">
              <div>
                <p>
                  CUSTOMER ANALYTICS
                </p>

                <h2>
                  {
                    selectedCustomer.customer
                  }
                </h2>

                <span>
                  Revenue and collection
                  performance
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedCustomer(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="sales-revenue-analytics-modal-body">
              <div className="sales-revenue-customer-profile">
                <div className="sales-revenue-customer-profile-icon">
                  <Users
                    size={22}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedCustomer.customer
                    }
                  </h3>

                  <p>
                    Customer sales
                    contribution and
                    payment behaviour
                  </p>

                  <CustomerStatus
                    value={
                      selectedCustomer.status
                    }
                  />
                </div>
              </div>

              <div className="sales-revenue-detail-grid">
                <Detail
                  label="Total Orders"
                  value={
                    selectedCustomer.orders
                  }
                />

                <Detail
                  label="Revenue"
                  value={formatCurrency(
                    selectedCustomer.revenue
                  )}
                />

                <Detail
                  label="Collected"
                  value={formatCurrency(
                    selectedCustomer.collected
                  )}
                />

                <Detail
                  label="Outstanding"
                  value={formatCurrency(
                    selectedCustomer.outstanding
                  )}
                />

                <Detail
                  label="Overdue"
                  value={formatCurrency(
                    selectedCustomer.overdue
                  )}
                />

                <Detail
                  label="Revenue Contribution"
                  value={`${selectedCustomer.contribution}%`}
                />

                <Detail
                  label="Average Order Value"
                  value={formatCurrency(
                    selectedCustomer.averageOrder
                  )}
                />

                <Detail
                  label="Sales Returns"
                  value={formatCurrency(
                    selectedCustomer.returns
                  )}
                />
              </div>

              <div className="sales-revenue-customer-insight">
                <BarChart3
                  size={18}
                />

                <div>
                  <strong>
                    Customer Insight
                  </strong>

                  <p>
                    This analysis should
                    eventually use live
                    invoices, payment
                    receipts, sales
                    orders and sales
                    returns from the
                    database rather than
                    duplicate manual
                    records.
                  </p>
                </div>
              </div>
            </div>

            <div className="sales-revenue-analytics-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedCustomer(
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

  return (
    <div
      className={`sales-revenue-analytics-kpi-card ${type}`}
    >
      <div className="sales-revenue-analytics-kpi-icon">
        {icon}
      </div>

      <div className="sales-revenue-analytics-kpi-content">
        <p>{label}</p>

        <h3>{value}</h3>

        <div className="sales-revenue-analytics-kpi-bottom">
          <span>
            {detail}
          </span>

          {hasChange && (
            <GrowthBadge
              value={change}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function MiniCard({
  label,
  value,
  detail,
  icon,
  type,
}) {
  return (
    <div
      className={`sales-revenue-analytics-mini-card ${type}`}
    >
      <div className="sales-revenue-analytics-mini-icon">
        {icon}
      </div>

      <div>
        <p>{label}</p>

        <h3>{value}</h3>

        <span>
          {detail}
        </span>
      </div>
    </div>
  );
}

function MetricRow({
  label,
  value,
}) {
  return (
    <div className="sales-revenue-analytics-metric-row">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

function GrowthBadge({
  value,
}) {
  const positive =
    value >= 0;

  return (
    <span
      className={`sales-revenue-growth-badge ${
        positive
          ? "positive"
          : "negative"
      }`}
    >
      {positive ? (
        <TrendingUp
          size={11}
        />
      ) : (
        <TrendingDown
          size={11}
        />
      )}

      {Math.abs(
        value
      ).toFixed(1)}
      %
    </span>
  );
}

function CustomerStatus({
  value,
}) {
  return (
    <span
      className={`sales-revenue-customer-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="sales-revenue-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default SalesRevenueAnalyticsPage;