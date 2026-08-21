import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  BarChart3,
  Boxes,
  CheckCircle2,
  Clock3,
  Eye,
  PackageCheck,
  PackageOpen,
  RefreshCcw,
  Search,
  TrendingDown,
  TrendingUp,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/reports/InventoryAnalyticsPage.css";

const monthlyInventory = [
  {
    month: "Mar",
    stockValue: 4480000,
    rawMaterialValue: 2640000,
    finishedGoodsValue: 1840000,
    consumption: 28600,
    turnover: 3.4,
  },
  {
    month: "Apr",
    stockValue: 4620000,
    rawMaterialValue: 2710000,
    finishedGoodsValue: 1910000,
    consumption: 30150,
    turnover: 3.5,
  },
  {
    month: "May",
    stockValue: 4760000,
    rawMaterialValue: 2820000,
    finishedGoodsValue: 1940000,
    consumption: 31700,
    turnover: 3.6,
  },
  {
    month: "Jun",
    stockValue: 4890000,
    rawMaterialValue: 2890000,
    finishedGoodsValue: 2000000,
    consumption: 32850,
    turnover: 3.8,
  },
  {
    month: "Jul",
    stockValue: 5030000,
    rawMaterialValue: 2960000,
    finishedGoodsValue: 2070000,
    consumption: 34100,
    turnover: 3.9,
  },
  {
    month: "Aug",
    stockValue: 5180000,
    rawMaterialValue: 3040000,
    finishedGoodsValue: 2140000,
    consumption: 35650,
    turnover: 4.1,
  },
];

const inventoryItems = [
  {
    item: "PP Natural Granules",
    category: "Raw Material",
    stock: 620,
    unit: "KG",
    value: 68200,
    reorderLevel: 1000,
    monthlyConsumption: 4850,
    daysCover: 4,
    movement: "Fast Moving",
    ageing: "0–30 Days",
    status: "Critical",
  },
  {
    item: "HDPE Natural Granules",
    category: "Raw Material",
    stock: 2180,
    unit: "KG",
    value: 250700,
    reorderLevel: 1500,
    monthlyConsumption: 3950,
    daysCover: 17,
    movement: "Fast Moving",
    ageing: "0–30 Days",
    status: "Healthy",
  },
  {
    item: "Nylon 6 Granules",
    category: "Raw Material",
    stock: 1480,
    unit: "KG",
    value: 340400,
    reorderLevel: 900,
    monthlyConsumption: 1840,
    daysCover: 24,
    movement: "Medium Moving",
    ageing: "0–30 Days",
    status: "Healthy",
  },
  {
    item: "PTFE Powder",
    category: "Raw Material",
    stock: 840,
    unit: "KG",
    value: 722400,
    reorderLevel: 500,
    monthlyConsumption: 620,
    daysCover: 41,
    movement: "Slow Moving",
    ageing: "31–60 Days",
    status: "Watch",
  },
  {
    item: "PP Rod 50 mm",
    category: "Finished Goods",
    stock: 1280,
    unit: "KG",
    value: 198400,
    reorderLevel: 600,
    monthlyConsumption: 3120,
    daysCover: 12,
    movement: "Fast Moving",
    ageing: "0–30 Days",
    status: "Healthy",
  },
  {
    item: "HDPE Sheet 10 mm",
    category: "Finished Goods",
    stock: 940,
    unit: "KG",
    value: 178600,
    reorderLevel: 450,
    monthlyConsumption: 1560,
    daysCover: 18,
    movement: "Medium Moving",
    ageing: "31–60 Days",
    status: "Healthy",
  },
  {
    item: "Nylon Rod 40 mm",
    category: "Finished Goods",
    stock: 610,
    unit: "KG",
    value: 146400,
    reorderLevel: 300,
    monthlyConsumption: 740,
    daysCover: 25,
    movement: "Medium Moving",
    ageing: "31–60 Days",
    status: "Healthy",
  },
  {
    item: "Teflon Sheet 20 mm",
    category: "Finished Goods",
    stock: 520,
    unit: "KG",
    value: 416000,
    reorderLevel: 200,
    monthlyConsumption: 210,
    daysCover: 74,
    movement: "Slow Moving",
    ageing: "61–90 Days",
    status: "Watch",
  },
  {
    item: "UHMW Rod 80 mm",
    category: "Finished Goods",
    stock: 390,
    unit: "KG",
    value: 128700,
    reorderLevel: 150,
    monthlyConsumption: 95,
    daysCover: 123,
    movement: "Dead / Very Slow",
    ageing: "90+ Days",
    status: "Excess",
  },
];

const movementSummary = [
  {
    type: "Fast Moving",
    items: 18,
    value: 1940000,
    percentage: 37.5,
    status: "good",
  },
  {
    type: "Medium Moving",
    items: 24,
    value: 1580000,
    percentage: 30.5,
    status: "stable",
  },
  {
    type: "Slow Moving",
    items: 15,
    value: 1120000,
    percentage: 21.6,
    status: "watch",
  },
  {
    type: "Dead / Very Slow",
    items: 8,
    value: 540000,
    percentage: 10.4,
    status: "critical",
  },
];

const ageingSummary = [
  {
    bucket: "0–30 Days",
    items: 31,
    value: 2380000,
    percentage: 45.9,
  },
  {
    bucket: "31–60 Days",
    items: 17,
    value: 1370000,
    percentage: 26.4,
  },
  {
    bucket: "61–90 Days",
    items: 10,
    value: 890000,
    percentage: 17.2,
  },
  {
    bucket: "90+ Days",
    items: 7,
    value: 540000,
    percentage: 10.5,
  },
];

const inventoryInsights = [
  {
    id: "II-001",
    title: "PP Natural Granules below reorder level",
    detail:
      "Current stock is 620 KG against a reorder level of 1,000 KG.",
    type: "Critical",
  },
  {
    id: "II-002",
    title: "₹5.4 lakh stock is ageing beyond 90 days",
    detail:
      "Dead and very slow moving items should be reviewed for liquidation or production planning.",
    type: "Attention",
  },
  {
    id: "II-003",
    title: "Inventory turnover improved to 4.1x",
    detail:
      "Turnover has improved consistently over the last six months.",
    type: "Positive",
  },
  {
    id: "II-004",
    title: "Teflon Sheet 20 mm has high days of inventory cover",
    detail:
      "Current stock can cover approximately 74 days of recent consumption.",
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

function InventoryAnalyticsPage() {
  const [search, setSearch] =
    useState("");

  const [
    categoryFilter,
    setCategoryFilter,
  ] = useState("All");

  const [
    movementFilter,
    setMovementFilter,
  ] = useState("All");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedItem,
    setSelectedItem,
  ] = useState(null);

  const latestMonth =
    monthlyInventory[
      monthlyInventory.length - 1
    ];

  const previousMonth =
    monthlyInventory[
      monthlyInventory.length - 2
    ];

  const stockGrowth =
    ((latestMonth.stockValue -
      previousMonth.stockValue) /
      previousMonth.stockValue) *
    100;

  const consumptionGrowth =
    ((latestMonth.consumption -
      previousMonth.consumption) /
      previousMonth.consumption) *
    100;

  const lowStockItems =
    inventoryItems.filter(
      (item) =>
        item.stock <
        item.reorderLevel
    ).length;

  const excessItems =
    inventoryItems.filter(
      (item) =>
        item.status === "Excess"
    ).length;

  const deadStockValue =
    inventoryItems
      .filter(
        (item) =>
          item.movement ===
          "Dead / Very Slow"
      )
      .reduce(
        (total, item) =>
          total + item.value,
        0
      );

  const filteredItems =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return inventoryItems.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.item,
              item.category,
              item.movement,
              item.ageing,
              item.status,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesCategory =
            categoryFilter === "All" ||
            item.category ===
              categoryFilter;

          const matchesMovement =
            movementFilter === "All" ||
            item.movement ===
              movementFilter;

          const matchesStatus =
            statusFilter === "All" ||
            item.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesCategory &&
            matchesMovement &&
            matchesStatus
          );
        }
      );
    }, [
      search,
      categoryFilter,
      movementFilter,
      statusFilter,
    ]);

  return (
    <div className="inventory-analytics-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="inventory-analytics-header">
        <div>
          <p className="inventory-analytics-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            Inventory Analytics
          </h1>

          <p>
            Analyse stock value,
            material consumption,
            inventory movement,
            ageing, low-stock risk,
            stock turnover, excess stock
            and finished-goods
            availability.
          </p>
        </div>

        <div className="inventory-analytics-period">
          <Warehouse size={17} />

          <div>
            <span>
              Inventory Period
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

      <section className="inventory-analytics-kpi-grid">
        <KpiCard
          icon={
            <Warehouse size={20} />
          }
          label="Total Stock Value"
          value={formatCurrency(
            latestMonth.stockValue
          )}
          detail="Raw + finished stock"
          change={stockGrowth}
          type="stock"
        />

        <KpiCard
          icon={
            <PackageOpen
              size={20}
            />
          }
          label="Raw Material Value"
          value={formatCurrency(
            latestMonth.rawMaterialValue
          )}
          detail="Current valuation"
          type="raw"
        />

        <KpiCard
          icon={
            <PackageCheck
              size={20}
            />
          }
          label="Finished Goods Value"
          value={formatCurrency(
            latestMonth.finishedGoodsValue
          )}
          detail="Current valuation"
          type="finished"
        />

        <KpiCard
          icon={
            <RefreshCcw
              size={20}
            />
          }
          label="Monthly Consumption"
          value={`${latestMonth.consumption.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Material consumed"
          change={
            consumptionGrowth
          }
          type="consumption"
        />

        <KpiCard
          icon={
            <BarChart3
              size={20}
            />
          }
          label="Stock Turnover"
          value={`${latestMonth.turnover}x`}
          detail="Current turnover ratio"
          type="turnover"
        />

        <KpiCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Low Stock Items"
          value={lowStockItems}
          detail="Below reorder level"
          type="low"
        />
      </section>

      {/* ========================================
          SECONDARY SUMMARY
          ======================================== */}

      <section className="inventory-analytics-secondary-grid">
        <MiniCard
          icon={
            <Clock3 size={18} />
          }
          label="Dead Stock Value"
          value={formatCurrency(
            deadStockValue
          )}
          detail="Very slow / dead stock"
          type="dead"
        />

        <MiniCard
          icon={
            <Boxes size={18} />
          }
          label="Excess Stock Items"
          value={excessItems}
          detail="Above healthy holding"
          type="excess"
        />

        <MiniCard
          icon={
            <CheckCircle2
              size={18}
            />
          }
          label="Healthy Items"
          value={
            inventoryItems.filter(
              (item) =>
                item.status ===
                "Healthy"
            ).length
          }
          detail="Within normal range"
          type="healthy"
        />

        <MiniCard
          icon={
            <TrendingUp
              size={18}
            />
          }
          label="Turnover Trend"
          value="Improving"
          detail="3.4x → 4.1x"
          type="trend"
        />
      </section>

      {/* ========================================
          MONTHLY TREND
          ======================================== */}

      <section className="inventory-analytics-panel">
        <div className="inventory-analytics-panel-header">
          <div>
            <h2>
              Inventory Value & Consumption Trend
            </h2>

            <p>
              Six-month movement in
              total stock value, raw
              material, finished goods
              and monthly consumption.
            </p>
          </div>

          <span>
            6 Months
          </span>
        </div>

        <div className="inventory-analytics-month-grid">
          {monthlyInventory.map(
            (item, index) => {
              const previous =
                index > 0
                  ? monthlyInventory[
                      index - 1
                    ]
                  : null;

              const growth =
                previous
                  ? ((item.stockValue -
                      previous.stockValue) /
                      previous.stockValue) *
                    100
                  : 0;

              return (
                <div
                  key={item.month}
                  className="inventory-analytics-month-card"
                >
                  <div className="inventory-analytics-month-top">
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
                    label="Stock Value"
                    value={formatCurrency(
                      item.stockValue
                    )}
                  />

                  <MetricRow
                    label="Raw Material"
                    value={formatCurrency(
                      item.rawMaterialValue
                    )}
                  />

                  <MetricRow
                    label="Finished Goods"
                    value={formatCurrency(
                      item.finishedGoodsValue
                    )}
                  />

                  <MetricRow
                    label="Consumption"
                    value={`${item.consumption.toLocaleString(
                      "en-IN"
                    )} KG`}
                  />

                  <MetricRow
                    label="Turnover"
                    value={`${item.turnover}x`}
                  />
                </div>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          INVENTORY ITEM ANALYSIS
          ======================================== */}

      <section className="inventory-analytics-panel">
        <div className="inventory-analytics-panel-header">
          <div>
            <h2>
              Inventory Item Analysis
            </h2>

            <p>
              Stock level, reorder risk,
              movement category, ageing
              and days of inventory cover.
            </p>
          </div>

          <span>
            {filteredItems.length}{" "}
            Items
          </span>
        </div>

        <div className="inventory-analytics-toolbar">
          <div className="inventory-analytics-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search material, finished goods, movement or ageing..."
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

            <option value="Finished Goods">
              Finished Goods
            </option>
          </select>

          <select
            value={movementFilter}
            onChange={(event) =>
              setMovementFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Movement
            </option>

            <option value="Fast Moving">
              Fast Moving
            </option>

            <option value="Medium Moving">
              Medium Moving
            </option>

            <option value="Slow Moving">
              Slow Moving
            </option>

            <option value="Dead / Very Slow">
              Dead / Very Slow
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

            <option value="Healthy">
              Healthy
            </option>

            <option value="Watch">
              Watch
            </option>

            <option value="Critical">
              Critical
            </option>

            <option value="Excess">
              Excess
            </option>
          </select>
        </div>

        <div className="inventory-analytics-table-wrapper">
          <table className="inventory-analytics-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Stock Value</th>
                <th>Reorder Level</th>
                <th>Monthly Consumption</th>
                <th>Days Cover</th>
                <th>Movement</th>
                <th>Ageing</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredItems.map(
                (item) => (
                  <tr key={item.item}>
                    <td>
                      <strong>
                        {item.item}
                      </strong>
                    </td>

                    <td>
                      {item.category}
                    </td>

                    <td>
                      {item.stock.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {item.unit}
                    </td>

                    <td>
                      {formatCurrency(
                        item.value
                      )}
                    </td>

                    <td>
                      {item.reorderLevel.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {item.unit}
                    </td>

                    <td>
                      {item.monthlyConsumption.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {item.unit}
                    </td>

                    <td>
                      <span
                        className={
                          item.daysCover >
                          60
                            ? "inventory-days-high"
                            : item.daysCover <
                              7
                            ? "inventory-days-low"
                            : ""
                        }
                      >
                        {
                          item.daysCover
                        }{" "}
                        days
                      </span>
                    </td>

                    <td>
                      <MovementBadge
                        value={
                          item.movement
                        }
                      />
                    </td>

                    <td>
                      {item.ageing}
                    </td>

                    <td>
                      <InventoryStatus
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="inventory-analytics-view-button"
                        onClick={() =>
                          setSelectedItem(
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
          MOVEMENT + AGEING
          ======================================== */}

      <section className="inventory-analytics-double-grid">
        <div className="inventory-analytics-panel">
          <div className="inventory-analytics-panel-header">
            <div>
              <h2>
                Stock Movement Analysis
              </h2>

              <p>
                Inventory value grouped
                by movement speed.
              </p>
            </div>

            <span>
              Movement
            </span>
          </div>

          <div className="inventory-movement-list">
            {movementSummary.map(
              (item) => (
                <div
                  key={item.type}
                  className="inventory-movement-item"
                >
                  <div className="inventory-movement-top">
                    <div>
                      <strong>
                        {item.type}
                      </strong>

                      <span>
                        {item.items} items
                      </span>
                    </div>

                    <div>
                      <strong>
                        {formatCurrency(
                          item.value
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

                  <div className="inventory-movement-track">
                    <span
                      className={
                        item.status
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

        <div className="inventory-analytics-panel">
          <div className="inventory-analytics-panel-header">
            <div>
              <h2>
                Stock Ageing
              </h2>

              <p>
                Inventory value by age
                since stock receipt or
                production.
              </p>
            </div>

            <span>
              Ageing
            </span>
          </div>

          <div className="inventory-ageing-list">
            {ageingSummary.map(
              (item) => (
                <div
                  key={item.bucket}
                  className="inventory-ageing-item"
                >
                  <div className="inventory-ageing-top">
                    <div>
                      <strong>
                        {item.bucket}
                      </strong>

                      <span>
                        {item.items} items
                      </span>
                    </div>

                    <div>
                      <strong>
                        {formatCurrency(
                          item.value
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

                  <div className="inventory-ageing-track">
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
      </section>

      {/* ========================================
          INSIGHTS
          ======================================== */}

      <section className="inventory-analytics-panel">
        <div className="inventory-analytics-panel-header">
          <div>
            <h2>
              Inventory Insights
            </h2>

            <p>
              Key observations requiring
              inventory or purchase
              attention.
            </p>
          </div>

          <span>
            {
              inventoryInsights.length
            }{" "}
            Insights
          </span>
        </div>

        <div className="inventory-insight-grid">
          {inventoryInsights.map(
            (item) => (
              <div
                key={item.id}
                className={`inventory-insight-card ${item.type.toLowerCase()}`}
              >
                <div className="inventory-insight-icon">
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
          ITEM DETAIL MODAL
          ======================================== */}

      {selectedItem && (
        <div
          className="inventory-analytics-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedItem(
                null
              );
            }
          }}
        >
          <div className="inventory-analytics-modal">
            <div className="inventory-analytics-modal-header">
              <div>
                <p>
                  INVENTORY ANALYTICS
                </p>

                <h2>
                  {selectedItem.item}
                </h2>

                <span>
                  {
                    selectedItem.category
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedItem(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="inventory-analytics-modal-body">
              <div className="inventory-item-profile">
                <div className="inventory-item-profile-icon">
                  {selectedItem.category ===
                  "Raw Material" ? (
                    <PackageOpen
                      size={22}
                    />
                  ) : (
                    <PackageCheck
                      size={22}
                    />
                  )}
                </div>

                <div>
                  <h3>
                    {
                      selectedItem.item
                    }
                  </h3>

                  <p>
                    {
                      selectedItem.category
                    }
                    {" • "}
                    {
                      selectedItem.movement
                    }
                  </p>

                  <InventoryStatus
                    value={
                      selectedItem.status
                    }
                  />
                </div>
              </div>

              <div className="inventory-detail-grid">
                <Detail
                  label="Current Stock"
                  value={`${selectedItem.stock.toLocaleString(
                    "en-IN"
                  )} ${selectedItem.unit}`}
                />

                <Detail
                  label="Stock Value"
                  value={formatCurrency(
                    selectedItem.value
                  )}
                />

                <Detail
                  label="Reorder Level"
                  value={`${selectedItem.reorderLevel.toLocaleString(
                    "en-IN"
                  )} ${selectedItem.unit}`}
                />

                <Detail
                  label="Monthly Consumption"
                  value={`${selectedItem.monthlyConsumption.toLocaleString(
                    "en-IN"
                  )} ${selectedItem.unit}`}
                />

                <Detail
                  label="Days of Cover"
                  value={`${selectedItem.daysCover} days`}
                />

                <Detail
                  label="Movement"
                  value={
                    selectedItem.movement
                  }
                />

                <Detail
                  label="Ageing"
                  value={
                    selectedItem.ageing
                  }
                />

                <Detail
                  label="Inventory Status"
                  value={
                    selectedItem.status
                  }
                />
              </div>

              <div className="inventory-item-insight">
                <BarChart3
                  size={18}
                />

                <div>
                  <strong>
                    Inventory Insight
                  </strong>

                  <p>
                    This analytics page
                    should eventually
                    calculate movement,
                    ageing, consumption
                    rate, stock value and
                    days of cover from
                    live inventory,
                    production, sales and
                    purchase transactions.
                  </p>
                </div>
              </div>
            </div>

            <div className="inventory-analytics-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedItem(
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
      className={`inventory-analytics-kpi-card ${type}`}
    >
      <div className="inventory-analytics-kpi-icon">
        {icon}
      </div>

      <div className="inventory-analytics-kpi-content">
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <div className="inventory-analytics-kpi-bottom">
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
      className={`inventory-analytics-mini-card ${type}`}
    >
      <div className="inventory-analytics-mini-icon">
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
    <div className="inventory-analytics-metric-row">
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
      className={`inventory-growth-badge ${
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

function MovementBadge({
  value,
}) {
  return (
    <span
      className={`inventory-movement-badge ${value
        .toLowerCase()
        .replaceAll(
          " ",
          "-"
        )
        .replaceAll(
          "/",
          "-"
        )}`}
    >
      {value}
    </span>
  );
}

function InventoryStatus({
  value,
}) {
  return (
    <span
      className={`inventory-status-badge ${value.toLowerCase()}`}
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
    <div className="inventory-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default InventoryAnalyticsPage;