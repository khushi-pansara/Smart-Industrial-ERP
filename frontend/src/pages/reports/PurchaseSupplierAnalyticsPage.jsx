import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  BadgeIndianRupee,
  BarChart3,
  CheckCircle2,
  Clock3,
  Eye,
  PackageCheck,
  PackageSearch,
  Search,
  TrendingDown,
  TrendingUp,
  Truck,
  Users,
  X,
} from "lucide-react";

import "../../styles/reports/PurchaseSupplierAnalyticsPage.css";

const monthlyPurchase = [
  {
    month: "Mar",
    purchaseValue: 2980000,
    orders: 42,
    receivedValue: 2710000,
    returns: 82000,
    averageRateIndex: 94,
  },
  {
    month: "Apr",
    purchaseValue: 3150000,
    orders: 46,
    receivedValue: 2890000,
    returns: 76000,
    averageRateIndex: 96,
  },
  {
    month: "May",
    purchaseValue: 3440000,
    orders: 49,
    receivedValue: 3180000,
    returns: 91000,
    averageRateIndex: 93,
  },
  {
    month: "Jun",
    purchaseValue: 3590000,
    orders: 51,
    receivedValue: 3340000,
    returns: 87000,
    averageRateIndex: 97,
  },
  {
    month: "Jul",
    purchaseValue: 3710000,
    orders: 54,
    receivedValue: 3480000,
    returns: 73000,
    averageRateIndex: 95,
  },
  {
    month: "Aug",
    purchaseValue: 3920000,
    orders: 57,
    receivedValue: 3660000,
    returns: 68000,
    averageRateIndex: 94,
  },
];

const supplierPerformance = [
  {
    supplier: "Reliance Polymers",
    category: "Raw Material",
    orders: 12,
    purchaseValue: 1125000,
    receivedValue: 1080000,
    outstanding: 245000,
    onTimeDelivery: 94,
    qualityAcceptance: 98,
    returns: 18000,
    avgLeadTime: 4,
    dependency: 28.7,
    status: "Preferred",
  },
  {
    supplier: "Shree Polymers",
    category: "Raw Material",
    orders: 10,
    purchaseValue: 860000,
    receivedValue: 812000,
    outstanding: 165000,
    onTimeDelivery: 88,
    qualityAcceptance: 96,
    returns: 22000,
    avgLeadTime: 5,
    dependency: 21.9,
    status: "Strong",
  },
  {
    supplier: "Prime Resin Traders",
    category: "Raw Material",
    orders: 8,
    purchaseValue: 665000,
    receivedValue: 610000,
    outstanding: 140000,
    onTimeDelivery: 79,
    qualityAcceptance: 92,
    returns: 31000,
    avgLeadTime: 7,
    dependency: 17.0,
    status: "Watch",
  },
  {
    supplier: "Kaveri Industrial Supply",
    category: "Consumables",
    orders: 7,
    purchaseValue: 425000,
    receivedValue: 402000,
    outstanding: 85000,
    onTimeDelivery: 91,
    qualityAcceptance: 97,
    returns: 9000,
    avgLeadTime: 3,
    dependency: 10.8,
    status: "Strong",
  },
  {
    supplier: "Apex Technical Solutions",
    category: "Maintenance",
    orders: 5,
    purchaseValue: 315000,
    receivedValue: 298000,
    outstanding: 75000,
    onTimeDelivery: 84,
    qualityAcceptance: 95,
    returns: 0,
    avgLeadTime: 6,
    dependency: 8.0,
    status: "Stable",
  },
  {
    supplier: "Zenith Polymer House",
    category: "Raw Material",
    orders: 6,
    purchaseValue: 530000,
    receivedValue: 458000,
    outstanding: 135000,
    onTimeDelivery: 72,
    qualityAcceptance: 89,
    returns: 42000,
    avgLeadTime: 8,
    dependency: 13.5,
    status: "Critical",
  },
];

const materialPriceTrend = [
  {
    material: "PP Natural Granules",
    april: 92,
    may: 95,
    june: 91,
    july: 97,
    august: 94,
    change: -3.1,
  },
  {
    material: "HDPE Natural Granules",
    april: 108,
    may: 110,
    june: 109,
    july: 112,
    august: 111,
    change: -0.9,
  },
  {
    material: "Nylon 6 Granules",
    april: 218,
    may: 221,
    june: 225,
    july: 229,
    august: 230,
    change: 0.4,
  },
  {
    material: "PTFE Powder",
    april: 845,
    may: 852,
    june: 848,
    july: 861,
    august: 860,
    change: -0.1,
  },
];

const purchaseReturns = [
  {
    reason: "Quality Rejection",
    value: 31000,
    percentage: 45.6,
  },
  {
    reason: "Quantity Difference",
    value: 14000,
    percentage: 20.6,
  },
  {
    reason: "Wrong Specification",
    value: 11000,
    percentage: 16.2,
  },
  {
    reason: "Transit Damage",
    value: 7000,
    percentage: 10.3,
  },
  {
    reason: "Other",
    value: 5000,
    percentage: 7.3,
  },
];

const supplierInsights = [
  {
    id: "SI-001",
    title: "Reliance Polymers is the highest-value supplier",
    detail:
      "The supplier currently contributes 28.7% of total purchase value.",
    type: "Positive",
  },
  {
    id: "SI-002",
    title: "Zenith Polymer House needs supplier review",
    detail:
      "On-time delivery is 72% and quality acceptance is below 90%.",
    type: "Critical",
  },
  {
    id: "SI-003",
    title: "PP Natural Granule rate improved in August",
    detail:
      "Average rate decreased from ₹97/kg in July to ₹94/kg in August.",
    type: "Positive",
  },
  {
    id: "SI-004",
    title: "Quality rejection is the largest purchase-return reason",
    detail:
      "Quality-related returns contribute 45.6% of total purchase returns.",
    type: "Attention",
  },
  {
    id: "SI-005",
    title: "Supplier concentration should be monitored",
    detail:
      "Top two suppliers together account for more than half of raw-material purchase value.",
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

function PurchaseSupplierAnalyticsPage() {
  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    categoryFilter,
    setCategoryFilter,
  ] = useState("All");

  const [
    selectedSupplier,
    setSelectedSupplier,
  ] = useState(null);

  const latestMonth =
    monthlyPurchase[
      monthlyPurchase.length - 1
    ];

  const previousMonth =
    monthlyPurchase[
      monthlyPurchase.length - 2
    ];

  const purchaseGrowth =
    ((latestMonth.purchaseValue -
      previousMonth.purchaseValue) /
      previousMonth.purchaseValue) *
    100;

  const orderGrowth =
    ((latestMonth.orders -
      previousMonth.orders) /
      previousMonth.orders) *
    100;

  const totalOutstanding =
    supplierPerformance.reduce(
      (total, item) =>
        total +
        item.outstanding,
      0
    );

  const averageOnTime =
    supplierPerformance.reduce(
      (total, item) =>
        total +
        item.onTimeDelivery,
      0
    ) /
    supplierPerformance.length;

  const averageQuality =
    supplierPerformance.reduce(
      (total, item) =>
        total +
        item.qualityAcceptance,
      0
    ) /
    supplierPerformance.length;

  const totalReturns =
    monthlyPurchase.reduce(
      (total, item) =>
        total +
        item.returns,
      0
    );

  const filteredSuppliers =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return supplierPerformance.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.supplier,
              item.category,
              item.status,
              item.purchaseValue,
              item.onTimeDelivery,
              item.qualityAcceptance,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter === "All" ||
            item.status ===
              statusFilter;

          const matchesCategory =
            categoryFilter === "All" ||
            item.category ===
              categoryFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesCategory
          );
        }
      );
    }, [
      search,
      statusFilter,
      categoryFilter,
    ]);

  return (
    <div className="purchase-supplier-analytics-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="purchase-supplier-analytics-header">
        <div>
          <p className="purchase-supplier-analytics-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            Purchase & Supplier Analytics
          </h1>

          <p>
            Analyse purchasing spend,
            supplier performance,
            delivery reliability,
            quality acceptance,
            payables, returns, raw
            material pricing and supplier
            dependency.
          </p>
        </div>

        <div className="purchase-supplier-analytics-period">
          <PackageSearch size={17} />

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
          KPI GRID
          ======================================== */}

      <section className="purchase-supplier-analytics-kpi-grid">
        <KpiCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Purchase Value"
          value={formatCurrency(
            latestMonth.purchaseValue
          )}
          detail="Current month"
          change={purchaseGrowth}
          type="purchase"
        />

        <KpiCard
          icon={
            <PackageSearch
              size={20}
            />
          }
          label="Purchase Orders"
          value={latestMonth.orders}
          detail="Current month"
          change={orderGrowth}
          type="orders"
        />

        <KpiCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Payables"
          value={formatCurrency(
            totalOutstanding
          )}
          detail="Supplier outstanding"
          type="payables"
        />

        <KpiCard
          icon={
            <Truck size={20} />
          }
          label="On-Time Delivery"
          value={`${averageOnTime.toFixed(
            1
          )}%`}
          detail="Average supplier rate"
          type="delivery"
        />

        <KpiCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Quality Acceptance"
          value={`${averageQuality.toFixed(
            1
          )}%`}
          detail="Average accepted supply"
          type="quality"
        />

        <KpiCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Purchase Returns"
          value={formatCurrency(
            totalReturns
          )}
          detail="Last six months"
          type="returns"
        />
      </section>

      {/* ========================================
          SECONDARY SUMMARY
          ======================================== */}

      <section className="purchase-supplier-analytics-secondary-grid">
        <MiniCard
          icon={
            <Users size={18} />
          }
          label="Suppliers Analysed"
          value={
            supplierPerformance.length
          }
          detail="Current supplier sample"
          type="suppliers"
        />

        <MiniCard
          icon={
            <CheckCircle2
              size={18}
            />
          }
          label="Preferred Supplier"
          value="Reliance Polymers"
          detail="Highest performance"
          type="preferred"
        />

        <MiniCard
          icon={
            <Clock3 size={18} />
          }
          label="Avg. Lead Time"
          value={`${(
            supplierPerformance.reduce(
              (total, item) =>
                total +
                item.avgLeadTime,
              0
            ) /
            supplierPerformance.length
          ).toFixed(1)} Days`}
          detail="Across suppliers"
          type="leadtime"
        />

        <MiniCard
          icon={
            <TrendingDown
              size={18}
            />
          }
          label="PP Rate Movement"
          value="-3.1%"
          detail="July to August"
          type="rate"
        />
      </section>

      {/* ========================================
          MONTHLY PURCHASE TREND
          ======================================== */}

      <section className="purchase-supplier-analytics-panel">
        <div className="purchase-supplier-analytics-panel-header">
          <div>
            <h2>
              Monthly Purchase Trend
            </h2>

            <p>
              Purchase value, orders,
              receipt value and return
              movement over the last six
              months.
            </p>
          </div>

          <span>
            6 Months
          </span>
        </div>

        <div className="purchase-supplier-analytics-month-grid">
          {monthlyPurchase.map(
            (item, index) => {
              const previous =
                index > 0
                  ? monthlyPurchase[
                      index - 1
                    ]
                  : null;

              const growth =
                previous
                  ? ((item.purchaseValue -
                      previous.purchaseValue) /
                      previous.purchaseValue) *
                    100
                  : 0;

              return (
                <div
                  key={item.month}
                  className="purchase-supplier-analytics-month-card"
                >
                  <div className="purchase-supplier-analytics-month-top">
                    <strong>
                      {item.month}
                    </strong>

                    {index > 0 && (
                      <GrowthBadge
                        value={growth}
                      />
                    )}
                  </div>

                  <MetricRow
                    label="Purchase"
                    value={formatCurrency(
                      item.purchaseValue
                    )}
                  />

                  <MetricRow
                    label="Orders"
                    value={item.orders}
                  />

                  <MetricRow
                    label="Received"
                    value={formatCurrency(
                      item.receivedValue
                    )}
                  />

                  <MetricRow
                    label="Returns"
                    value={formatCurrency(
                      item.returns
                    )}
                  />

                  <MetricRow
                    label="Rate Index"
                    value={
                      item.averageRateIndex
                    }
                  />
                </div>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          SUPPLIER PERFORMANCE
          ======================================== */}

      <section className="purchase-supplier-analytics-panel">
        <div className="purchase-supplier-analytics-panel-header">
          <div>
            <h2>
              Supplier Performance
            </h2>

            <p>
              Compare spend, delivery,
              quality, lead time,
              returns and dependency by
              supplier.
            </p>
          </div>

          <span>
            {filteredSuppliers.length}{" "}
            Suppliers
          </span>
        </div>

        <div className="purchase-supplier-analytics-toolbar">
          <div className="purchase-supplier-analytics-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search supplier, category, performance or status..."
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Categories
            </option>

            <option value="Raw Material">
              Raw Material
            </option>

            <option value="Consumables">
              Consumables
            </option>

            <option value="Maintenance">
              Maintenance
            </option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Preferred">
              Preferred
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

            <option value="Critical">
              Critical
            </option>
          </select>
        </div>

        <div className="purchase-supplier-analytics-table-wrapper">
          <table className="purchase-supplier-analytics-table">
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Category</th>
                <th>Orders</th>
                <th>Purchase Value</th>
                <th>Received Value</th>
                <th>Outstanding</th>
                <th>On-Time Delivery</th>
                <th>Quality Acceptance</th>
                <th>Avg. Lead Time</th>
                <th>Returns</th>
                <th>Dependency</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSuppliers.map(
                (item) => (
                  <tr
                    key={item.supplier}
                  >
                    <td>
                      <strong>
                        {item.supplier}
                      </strong>
                    </td>

                    <td>
                      {item.category}
                    </td>

                    <td>
                      {item.orders}
                    </td>

                    <td>
                      {formatCurrency(
                        item.purchaseValue
                      )}
                    </td>

                    <td>
                      {formatCurrency(
                        item.receivedValue
                      )}
                    </td>

                    <td>
                      {formatCurrency(
                        item.outstanding
                      )}
                    </td>

                    <td>
                      <PerformanceValue
                        value={
                          item.onTimeDelivery
                        }
                      />
                    </td>

                    <td>
                      <PerformanceValue
                        value={
                          item.qualityAcceptance
                        }
                      />
                    </td>

                    <td>
                      {
                        item.avgLeadTime
                      }{" "}
                      days
                    </td>

                    <td>
                      {formatCurrency(
                        item.returns
                      )}
                    </td>

                    <td>
                      {
                        item.dependency
                      }
                      %
                    </td>

                    <td>
                      <SupplierStatus
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="purchase-supplier-analytics-view-button"
                        onClick={() =>
                          setSelectedSupplier(
                            item
                          )
                        }
                      >
                        <Eye size={14} />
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
          MATERIAL PRICE TREND
          ======================================== */}

      <section className="purchase-supplier-analytics-panel">
        <div className="purchase-supplier-analytics-panel-header">
          <div>
            <h2>
              Raw Material Price Trend
            </h2>

            <p>
              Compare average purchase
              rates across recent months
              to support purchase and
              costing decisions.
            </p>
          </div>

          <span>
            ₹ / KG
          </span>
        </div>

        <div className="purchase-material-price-grid">
          {materialPriceTrend.map(
            (item) => (
              <div
                key={item.material}
                className="purchase-material-price-card"
              >
                <div className="purchase-material-price-top">
                  <div>
                    <p>
                      {item.material}
                    </p>

                    <h3>
                      ₹{item.august}/KG
                    </h3>
                  </div>

                  <GrowthBadge
                    value={
                      item.change
                    }
                    reverseMeaning
                  />
                </div>

                <div className="purchase-material-price-history">
                  <PricePoint
                    month="Apr"
                    value={item.april}
                  />

                  <PricePoint
                    month="May"
                    value={item.may}
                  />

                  <PricePoint
                    month="Jun"
                    value={item.june}
                  />

                  <PricePoint
                    month="Jul"
                    value={item.july}
                  />

                  <PricePoint
                    month="Aug"
                    value={item.august}
                  />
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          RETURNS + DEPENDENCY
          ======================================== */}

      <section className="purchase-supplier-analytics-double-grid">
        <div className="purchase-supplier-analytics-panel">
          <div className="purchase-supplier-analytics-panel-header">
            <div>
              <h2>
                Purchase Return Reasons
              </h2>

              <p>
                Analyse why purchased
                material is being
                returned to suppliers.
              </p>
            </div>

            <span>
              August
            </span>
          </div>

          <div className="purchase-return-reason-list">
            {purchaseReturns.map(
              (item) => (
                <div
                  key={item.reason}
                  className="purchase-return-reason-item"
                >
                  <div className="purchase-return-reason-top">
                    <div>
                      <strong>
                        {item.reason}
                      </strong>

                      <span>
                        {
                          item.percentage
                        }
                        %
                      </span>
                    </div>

                    <strong>
                      {formatCurrency(
                        item.value
                      )}
                    </strong>
                  </div>

                  <div className="purchase-return-reason-track">
                    <span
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

        <div className="purchase-supplier-analytics-panel">
          <div className="purchase-supplier-analytics-panel-header">
            <div>
              <h2>
                Supplier Dependency
              </h2>

              <p>
                Share of current purchase
                value by supplier.
              </p>
            </div>

            <span>
              Concentration
            </span>
          </div>

          <div className="purchase-dependency-list">
            {supplierPerformance.map(
              (item) => (
                <div
                  key={
                    item.supplier
                  }
                  className="purchase-dependency-item"
                >
                  <div className="purchase-dependency-top">
                    <div>
                      <strong>
                        {
                          item.supplier
                        }
                      </strong>

                      <span>
                        {
                          item.category
                        }
                      </span>
                    </div>

                    <strong>
                      {
                        item.dependency
                      }
                      %
                    </strong>
                  </div>

                  <div className="purchase-dependency-track">
                    <span
                      style={{
                        width: `${item.dependency}%`,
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
          INSIGHTS
          ======================================== */}

      <section className="purchase-supplier-analytics-panel">
        <div className="purchase-supplier-analytics-panel-header">
          <div>
            <h2>
              Purchase & Supplier Insights
            </h2>

            <p>
              Important observations
              for procurement,
              supplier management and
              material costing.
            </p>
          </div>

          <span>
            {
              supplierInsights.length
            }{" "}
            Insights
          </span>
        </div>

        <div className="purchase-supplier-insight-grid">
          {supplierInsights.map(
            (item) => (
              <div
                key={item.id}
                className={`purchase-supplier-insight-card ${item.type.toLowerCase()}`}
              >
                <div className="purchase-supplier-insight-icon">
                  {item.type ===
                  "Positive" ? (
                    <TrendingUp
                      size={17}
                    />
                  ) : item.type ===
                    "Critical" ? (
                    <AlertTriangle
                      size={17}
                    />
                  ) : (
                    <Clock3
                      size={17}
                    />
                  )}
                </div>

                <div>
                  <strong>
                    {item.title}
                  </strong>

                  <p>
                    {item.detail}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          SUPPLIER DETAIL MODAL
          ======================================== */}

      {selectedSupplier && (
        <div
          className="purchase-supplier-analytics-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedSupplier(
                null
              );
            }
          }}
        >
          <div className="purchase-supplier-analytics-modal">
            <div className="purchase-supplier-analytics-modal-header">
              <div>
                <p>
                  SUPPLIER ANALYTICS
                </p>

                <h2>
                  {
                    selectedSupplier.supplier
                  }
                </h2>

                <span>
                  {
                    selectedSupplier.category
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedSupplier(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-supplier-analytics-modal-body">
              <div className="purchase-supplier-profile">
                <div className="purchase-supplier-profile-icon">
                  <Users size={22} />
                </div>

                <div>
                  <h3>
                    {
                      selectedSupplier.supplier
                    }
                  </h3>

                  <p>
                    {
                      selectedSupplier.category
                    }
                    {" supplier"}
                  </p>

                  <SupplierStatus
                    value={
                      selectedSupplier.status
                    }
                  />
                </div>
              </div>

              <div className="purchase-supplier-detail-grid">
                <Detail
                  label="Purchase Orders"
                  value={
                    selectedSupplier.orders
                  }
                />

                <Detail
                  label="Purchase Value"
                  value={formatCurrency(
                    selectedSupplier.purchaseValue
                  )}
                />

                <Detail
                  label="Received Value"
                  value={formatCurrency(
                    selectedSupplier.receivedValue
                  )}
                />

                <Detail
                  label="Outstanding Payable"
                  value={formatCurrency(
                    selectedSupplier.outstanding
                  )}
                />

                <Detail
                  label="On-Time Delivery"
                  value={`${selectedSupplier.onTimeDelivery}%`}
                />

                <Detail
                  label="Quality Acceptance"
                  value={`${selectedSupplier.qualityAcceptance}%`}
                />

                <Detail
                  label="Average Lead Time"
                  value={`${selectedSupplier.avgLeadTime} days`}
                />

                <Detail
                  label="Purchase Returns"
                  value={formatCurrency(
                    selectedSupplier.returns
                  )}
                />

                <Detail
                  label="Purchase Dependency"
                  value={`${selectedSupplier.dependency}%`}
                />

                <Detail
                  label="Supplier Status"
                  value={
                    selectedSupplier.status
                  }
                />
              </div>

              <div className="purchase-supplier-analysis-info">
                <BarChart3 size={18} />

                <div>
                  <strong>
                    Supplier Insight
                  </strong>

                  <p>
                    This analysis should
                    eventually combine
                    purchase orders,
                    GRNs, supplier
                    invoices, payables,
                    purchase returns and
                    raw-material rates
                    directly from live
                    ERP data.
                  </p>
                </div>
              </div>
            </div>

            <div className="purchase-supplier-analytics-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedSupplier(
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
  return (
    <div
      className={`purchase-supplier-analytics-kpi-card ${type}`}
    >
      <div className="purchase-supplier-analytics-kpi-icon">
        {icon}
      </div>

      <div className="purchase-supplier-analytics-kpi-content">
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <div className="purchase-supplier-analytics-kpi-bottom">
          <span>
            {detail}
          </span>

          {typeof change ===
            "number" && (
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
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`purchase-supplier-analytics-mini-card ${type}`}
    >
      <div className="purchase-supplier-analytics-mini-icon">
        {icon}
      </div>

      <div>
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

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
    <div className="purchase-supplier-analytics-metric-row">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

function PricePoint({
  month,
  value,
}) {
  return (
    <div className="purchase-material-price-point">
      <span>
        {month}
      </span>

      <strong>
        ₹{value}
      </strong>
    </div>
  );
}

function GrowthBadge({
  value,
  reverseMeaning = false,
}) {
  const standardPositive =
    value >= 0;

  const positive =
    reverseMeaning
      ? value <= 0
      : standardPositive;

  return (
    <span
      className={`purchase-growth-badge ${
        positive
          ? "positive"
          : "negative"
      }`}
    >
      {value >= 0 ? (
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

function PerformanceValue({
  value,
}) {
  let type = "good";

  if (value < 90) {
    type = "watch";
  }

  if (value < 80) {
    type = "critical";
  }

  return (
    <span
      className={`purchase-performance-value ${type}`}
    >
      {value}%
    </span>
  );
}

function SupplierStatus({
  value,
}) {
  return (
    <span
      className={`purchase-supplier-status ${value.toLowerCase()}`}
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
    <div className="purchase-supplier-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default PurchaseSupplierAnalyticsPage;