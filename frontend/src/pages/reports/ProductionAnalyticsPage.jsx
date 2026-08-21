import {
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock3,
  Eye,
  Factory,
  Gauge,
  PackageCheck,
  Search,
  TimerReset,
  TrendingDown,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";

import "../../styles/reports/ProductionAnalyticsPage.css";

const monthlyProduction = [
  {
    month: "Mar",
    output: 35200,
    rejection: 980,
    downtime: 142,
    utilization: 69,
  },
  {
    month: "Apr",
    output: 36950,
    rejection: 910,
    downtime: 136,
    utilization: 71,
  },
  {
    month: "May",
    output: 38100,
    rejection: 870,
    downtime: 129,
    utilization: 72,
  },
  {
    month: "Jun",
    output: 39900,
    rejection: 840,
    downtime: 121,
    utilization: 74,
  },
  {
    month: "Jul",
    output: 41450,
    rejection: 790,
    downtime: 117,
    utilization: 75,
  },
  {
    month: "Aug",
    output: 42850,
    rejection: 760,
    downtime: 108,
    utilization: 76,
  },
];

const machinePerformance = [
  {
    machine: "EX-01",
    product: "PP Rod",
    output: 4250,
    target: 4500,
    utilization: 86,
    downtime: 8,
    rejection: 1.6,
    efficiency: 94.4,
    status: "Strong",
  },
  {
    machine: "EX-02",
    product: "HDPE Rod",
    output: 3980,
    target: 4300,
    utilization: 82,
    downtime: 10,
    rejection: 1.9,
    efficiency: 92.6,
    status: "Strong",
  },
  {
    machine: "EX-03",
    product: "Nylon Rod",
    output: 3520,
    target: 3900,
    utilization: 78,
    downtime: 12,
    rejection: 2.4,
    efficiency: 90.3,
    status: "Stable",
  },
  {
    machine: "EX-04",
    product: "PP Sheet",
    output: 3310,
    target: 3800,
    utilization: 72,
    downtime: 15,
    rejection: 2.8,
    efficiency: 87.1,
    status: "Watch",
  },
  {
    machine: "EX-05",
    product: "Teflon Rod",
    output: 2860,
    target: 3400,
    utilization: 67,
    downtime: 18,
    rejection: 3.2,
    efficiency: 84.1,
    status: "Watch",
  },
  {
    machine: "EX-06",
    product: "HDPE Sheet",
    output: 3150,
    target: 3550,
    utilization: 74,
    downtime: 13,
    rejection: 2.1,
    efficiency: 88.7,
    status: "Stable",
  },
  {
    machine: "EX-07",
    product: "PP Rod",
    output: 4090,
    target: 4400,
    utilization: 84,
    downtime: 9,
    rejection: 1.7,
    efficiency: 93.0,
    status: "Strong",
  },
  {
    machine: "EX-08",
    product: "Nylon Rod",
    output: 1780,
    target: 3400,
    utilization: 44,
    downtime: 36,
    rejection: 4.6,
    efficiency: 52.4,
    status: "Critical",
  },
];

const productPerformance = [
  {
    product: "PP Rod",
    planned: 11800,
    actual: 11450,
    variance: -350,
    rejection: 185,
    completion: 97.0,
  },
  {
    product: "HDPE Rod",
    planned: 7600,
    actual: 7420,
    variance: -180,
    rejection: 132,
    completion: 97.6,
  },
  {
    product: "Nylon Rod",
    planned: 6400,
    actual: 5980,
    variance: -420,
    rejection: 218,
    completion: 93.4,
  },
  {
    product: "PP Sheet",
    planned: 5100,
    actual: 4860,
    variance: -240,
    rejection: 121,
    completion: 95.3,
  },
  {
    product: "HDPE Sheet",
    planned: 4300,
    actual: 4180,
    variance: -120,
    rejection: 84,
    completion: 97.2,
  },
  {
    product: "Teflon Rod",
    planned: 3800,
    actual: 3460,
    variance: -340,
    rejection: 96,
    completion: 91.1,
  },
];

const downtimeReasons = [
  {
    reason: "Die Change",
    hours: 28,
    percentage: 25.9,
  },
  {
    reason: "Maintenance",
    hours: 24,
    percentage: 22.2,
  },
  {
    reason: "Material Delay",
    hours: 18,
    percentage: 16.7,
  },
  {
    reason: "Power / Utility",
    hours: 15,
    percentage: 13.9,
  },
  {
    reason: "Quality Adjustment",
    hours: 13,
    percentage: 12.0,
  },
  {
    reason: "Other",
    hours: 10,
    percentage: 9.3,
  },
];

const productionAlerts = [
  {
    id: "PA-001",
    title: "Machine EX-08 utilization below 50%",
    detail:
      "Output remains significantly below target and downtime is high.",
    severity: "Critical",
  },
  {
    id: "PA-002",
    title: "Nylon Rod production behind plan",
    detail:
      "Current production is 420 KG below planned output.",
    severity: "High",
  },
  {
    id: "PA-003",
    title: "Teflon Rod rejection above preferred level",
    detail:
      "Reject quantity is higher than target for current production volume.",
    severity: "Medium",
  },
  {
    id: "PA-004",
    title: "Die change contributes 25.9% of downtime",
    detail:
      "Review changeover planning and die readiness before production shifts.",
    severity: "Medium",
  },
];

function ProductionAnalyticsPage() {
  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedMachine,
    setSelectedMachine,
  ] = useState(null);

  const latestMonth =
    monthlyProduction[
      monthlyProduction.length - 1
    ];

  const previousMonth =
    monthlyProduction[
      monthlyProduction.length - 2
    ];

  const outputGrowth =
    ((latestMonth.output -
      previousMonth.output) /
      previousMonth.output) *
    100;

  const rejectionRate =
    (latestMonth.rejection /
      latestMonth.output) *
    100;

  const downtimeImprovement =
    ((previousMonth.downtime -
      latestMonth.downtime) /
      previousMonth.downtime) *
    100;

  const averageEfficiency =
    machinePerformance.reduce(
      (total, item) =>
        total +
        item.efficiency,
      0
    ) /
    machinePerformance.length;

  const filteredMachines =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return machinePerformance.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.machine,
              item.product,
              item.output,
              item.target,
              item.utilization,
              item.rejection,
              item.efficiency,
              item.status,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter === "All" ||
            item.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      search,
      statusFilter,
    ]);

  return (
    <div className="production-analytics-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="production-analytics-header">
        <div>
          <p className="production-analytics-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            Production Analytics
          </h1>

          <p>
            Analyse production output,
            machine utilization,
            efficiency, rejection,
            downtime, planned versus
            actual production and
            operational bottlenecks.
          </p>
        </div>

        <div className="production-analytics-period">
          <Factory size={17} />

          <div>
            <span>
              Production Period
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

      <section className="production-analytics-kpi-grid">
        <KpiCard
          icon={
            <Factory size={20} />
          }
          label="Production Output"
          value={`${latestMonth.output.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Current month"
          change={outputGrowth}
          type="output"
        />

        <KpiCard
          icon={
            <Gauge size={20} />
          }
          label="Machine Utilization"
          value={`${latestMonth.utilization}%`}
          detail="Overall utilization"
          type="utilization"
        />

        <KpiCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Avg. Efficiency"
          value={`${averageEfficiency.toFixed(
            1
          )}%`}
          detail="Across listed machines"
          type="efficiency"
        />

        <KpiCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Rejection Rate"
          value={`${rejectionRate.toFixed(
            2
          )}%`}
          detail={`${latestMonth.rejection.toLocaleString(
            "en-IN"
          )} KG rejected`}
          type="rejection"
        />

        <KpiCard
          icon={
            <Clock3 size={20} />
          }
          label="Downtime"
          value={`${latestMonth.downtime} hrs`}
          detail="Current month"
          improvement={
            downtimeImprovement
          }
          type="downtime"
        />

        <KpiCard
          icon={
            <Activity size={20} />
          }
          label="Machines Analysed"
          value={
            machinePerformance.length
          }
          detail="Current analytics sample"
          type="machines"
        />
      </section>

      {/* ========================================
          MONTHLY PERFORMANCE
          ======================================== */}

      <section className="production-analytics-panel">
        <div className="production-analytics-panel-header">
          <div>
            <h2>
              Monthly Production Trend
            </h2>

            <p>
              Production output,
              utilization, rejection and
              downtime over the last six
              months.
            </p>
          </div>

          <span>
            6 Months
          </span>
        </div>

        <div className="production-analytics-month-grid">
          {monthlyProduction.map(
            (item, index) => {
              const previous =
                index > 0
                  ? monthlyProduction[
                      index - 1
                    ]
                  : null;

              const growth =
                previous
                  ? ((item.output -
                      previous.output) /
                      previous.output) *
                    100
                  : 0;

              return (
                <div
                  key={item.month}
                  className="production-analytics-month-card"
                >
                  <div className="production-analytics-month-top">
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
                    label="Output"
                    value={`${item.output.toLocaleString(
                      "en-IN"
                    )} KG`}
                  />

                  <MetricRow
                    label="Utilization"
                    value={`${item.utilization}%`}
                  />

                  <MetricRow
                    label="Rejection"
                    value={`${item.rejection.toLocaleString(
                      "en-IN"
                    )} KG`}
                  />

                  <MetricRow
                    label="Downtime"
                    value={`${item.downtime} hrs`}
                  />
                </div>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          MACHINE PERFORMANCE
          ======================================== */}

      <section className="production-analytics-panel">
        <div className="production-analytics-panel-header">
          <div>
            <h2>
              Machine Performance
            </h2>

            <p>
              Compare machine output,
              utilization, downtime,
              rejection and efficiency.
            </p>
          </div>

          <span>
            {
              filteredMachines.length
            }{" "}
            Machines
          </span>
        </div>

        <div className="production-analytics-toolbar">
          <div className="production-analytics-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search machine, product, efficiency or status..."
            />
          </div>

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

        <div className="production-analytics-table-wrapper">
          <table className="production-analytics-table">
            <thead>
              <tr>
                <th>Machine</th>
                <th>Current Product</th>
                <th>Actual Output</th>
                <th>Target Output</th>
                <th>Utilization</th>
                <th>Downtime</th>
                <th>Rejection</th>
                <th>Efficiency</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredMachines.map(
                (item) => (
                  <tr
                    key={
                      item.machine
                    }
                  >
                    <td>
                      <strong>
                        {
                          item.machine
                        }
                      </strong>
                    </td>

                    <td>
                      {
                        item.product
                      }
                    </td>

                    <td>
                      {item.output.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </td>

                    <td>
                      {item.target.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </td>

                    <td>
                      {
                        item.utilization
                      }
                      %
                    </td>

                    <td>
                      {
                        item.downtime
                      }{" "}
                      hrs
                    </td>

                    <td>
                      {
                        item.rejection
                      }
                      %
                    </td>

                    <td>
                      <strong>
                        {
                          item.efficiency
                        }
                        %
                      </strong>
                    </td>

                    <td>
                      <MachineStatus
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="production-analytics-view-button"
                        onClick={() =>
                          setSelectedMachine(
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
          PRODUCT PLAN VS ACTUAL
          ======================================== */}

      <section className="production-analytics-panel">
        <div className="production-analytics-panel-header">
          <div>
            <h2>
              Planned vs Actual Production
            </h2>

            <p>
              Production completion,
              shortfall and rejection by
              product family.
            </p>
          </div>

          <span>
            {
              productPerformance.length
            }{" "}
            Products
          </span>
        </div>

        <div className="production-analytics-product-grid">
          {productPerformance.map(
            (item) => (
              <div
                key={item.product}
                className="production-analytics-product-card"
              >
                <div className="production-analytics-product-top">
                  <div>
                    <p>
                      {
                        item.product
                      }
                    </p>

                    <h3>
                      {
                        item.completion
                      }
                      %
                    </h3>

                    <span>
                      Plan completion
                    </span>
                  </div>

                  <CompletionBadge
                    value={
                      item.completion
                    }
                  />
                </div>

                <div className="production-analytics-product-stats">
                  <div>
                    <span>
                      Planned
                    </span>

                    <strong>
                      {item.planned.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </strong>
                  </div>

                  <div>
                    <span>
                      Actual
                    </span>

                    <strong>
                      {item.actual.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </strong>
                  </div>

                  <div>
                    <span>
                      Variance
                    </span>

                    <strong className={
                      item.variance <
                      0
                        ? "production-negative-value"
                        : "production-positive-value"
                    }>
                      {item.variance.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </strong>
                  </div>

                  <div>
                    <span>
                      Rejected
                    </span>

                    <strong>
                      {item.rejection.toLocaleString(
                        "en-IN"
                      )}{" "}
                      KG
                    </strong>
                  </div>
                </div>

                <div className="production-analytics-progress-track">
                  <span
                    style={{
                      width: `${Math.min(
                        item.completion,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          DOWNTIME + ALERTS
          ======================================== */}

      <section className="production-analytics-double-grid">
        <div className="production-analytics-panel">
          <div className="production-analytics-panel-header">
            <div>
              <h2>
                Downtime Analysis
              </h2>

              <p>
                Main causes of machine
                downtime this month.
              </p>
            </div>

            <span>
              {latestMonth.downtime} hrs
            </span>
          </div>

          <div className="production-downtime-list">
            {downtimeReasons.map(
              (item) => (
                <div
                  key={
                    item.reason
                  }
                  className="production-downtime-item"
                >
                  <div className="production-downtime-top">
                    <div>
                      <strong>
                        {
                          item.reason
                        }
                      </strong>

                      <span>
                        {
                          item.hours
                        }{" "}
                        hours
                      </span>
                    </div>

                    <strong>
                      {
                        item.percentage
                      }
                      %
                    </strong>
                  </div>

                  <div className="production-downtime-track">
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

        <div className="production-analytics-panel">
          <div className="production-analytics-panel-header">
            <div>
              <h2>
                Production Alerts
              </h2>

              <p>
                Performance issues
                requiring operational
                attention.
              </p>
            </div>

            <span>
              {
                productionAlerts.length
              }{" "}
              Alerts
            </span>
          </div>

          <div className="production-alert-list">
            {productionAlerts.map(
              (item) => (
                <div
                  key={item.id}
                  className="production-alert-item"
                >
                  <div
                    className={`production-alert-icon ${item.severity.toLowerCase()}`}
                  >
                    <AlertTriangle
                      size={16}
                    />
                  </div>

                  <div>
                    <div className="production-alert-top">
                      <strong>
                        {
                          item.title
                        }
                      </strong>

                      <span>
                        {
                          item.severity
                        }
                      </span>
                    </div>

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
        </div>
      </section>

      {/* ========================================
          MANAGEMENT INSIGHT
          ======================================== */}

      <section className="production-analytics-insight-grid">
        <InsightCard
          icon={
            <TrendingUp
              size={18}
            />
          }
          title="Output Improving"
          detail={`Production output increased ${outputGrowth.toFixed(
            1
          )}% compared with last month.`}
          type="positive"
        />

        <InsightCard
          icon={
            <TimerReset
              size={18}
            />
          }
          title="Downtime Reduced"
          detail={`Downtime improved by ${downtimeImprovement.toFixed(
            1
          )}% compared with July.`}
          type="positive"
        />

        <InsightCard
          icon={
            <Wrench size={18} />
          }
          title="EX-08 Requires Review"
          detail="Machine EX-08 has low utilization, high downtime and the lowest efficiency."
          type="attention"
        />

        <InsightCard
          icon={
            <PackageCheck
              size={18}
            />
          }
          title="Plan Completion"
          detail="Most product families are above 93% of planned output."
          type="information"
        />
      </section>

      {/* ========================================
          MACHINE DETAIL MODAL
          ======================================== */}

      {selectedMachine && (
        <div
          className="production-analytics-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedMachine(
                null
              );
            }
          }}
        >
          <div className="production-analytics-modal">
            <div className="production-analytics-modal-header">
              <div>
                <p>
                  MACHINE ANALYTICS
                </p>

                <h2>
                  {
                    selectedMachine.machine
                  }
                </h2>

                <span>
                  {
                    selectedMachine.product
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedMachine(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="production-analytics-modal-body">
              <div className="production-machine-profile">
                <div className="production-machine-profile-icon">
                  <Factory
                    size={22}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedMachine.machine
                    }
                  </h3>

                  <p>
                    Current production:
                    {" "}
                    {
                      selectedMachine.product
                    }
                  </p>

                  <MachineStatus
                    value={
                      selectedMachine.status
                    }
                  />
                </div>
              </div>

              <div className="production-detail-grid">
                <Detail
                  label="Actual Output"
                  value={`${selectedMachine.output.toLocaleString(
                    "en-IN"
                  )} KG`}
                />

                <Detail
                  label="Target Output"
                  value={`${selectedMachine.target.toLocaleString(
                    "en-IN"
                  )} KG`}
                />

                <Detail
                  label="Utilization"
                  value={`${selectedMachine.utilization}%`}
                />

                <Detail
                  label="Downtime"
                  value={`${selectedMachine.downtime} hrs`}
                />

                <Detail
                  label="Rejection"
                  value={`${selectedMachine.rejection}%`}
                />

                <Detail
                  label="Efficiency"
                  value={`${selectedMachine.efficiency}%`}
                />
              </div>

              <div className="production-machine-insight">
                <BarChart3
                  size={18}
                />

                <div>
                  <strong>
                    Machine Insight
                  </strong>

                  <p>
                    Machine analytics
                    should eventually
                    use production
                    entries, allocation,
                    downtime logs,
                    quality checks and
                    machine master data
                    directly from the
                    backend.
                  </p>
                </div>
              </div>
            </div>

            <div className="production-analytics-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedMachine(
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
  improvement,
  type,
}) {
  return (
    <div
      className={`production-analytics-kpi-card ${type}`}
    >
      <div className="production-analytics-kpi-icon">
        {icon}
      </div>

      <div className="production-analytics-kpi-content">
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <div className="production-analytics-kpi-bottom">
          <span>
            {detail}
          </span>

          {typeof change ===
            "number" && (
            <GrowthBadge
              value={change}
            />
          )}

          {typeof improvement ===
            "number" && (
            <span className="production-improvement-badge">
              <TrendingDown
                size={11}
              />

              {improvement.toFixed(
                1
              )}
              % better
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricRow({
  label,
  value,
}) {
  return (
    <div className="production-analytics-metric-row">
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
      className={`production-growth-badge ${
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

function MachineStatus({
  value,
}) {
  return (
    <span
      className={`production-machine-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function CompletionBadge({
  value,
}) {
  let status = "good";

  if (value < 95) {
    status = "watch";
  }

  if (value < 92) {
    status = "critical";
  }

  return (
    <span
      className={`production-completion-badge ${status}`}
    >
      {value >= 95
        ? "On Track"
        : value >= 92
        ? "Watch"
        : "Behind"}
    </span>
  );
}

function InsightCard({
  icon,
  title,
  detail,
  type,
}) {
  return (
    <div
      className={`production-insight-card ${type}`}
    >
      <div className="production-insight-icon">
        {icon}
      </div>

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {detail}
        </p>
      </div>
    </div>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="production-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default ProductionAnalyticsPage;