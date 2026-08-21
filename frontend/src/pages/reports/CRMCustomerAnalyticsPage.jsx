import {
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertTriangle,
  BadgeIndianRupee,
  BarChart3,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  MessageCircle,
  Search,
  TrendingDown,
  TrendingUp,
  UserRoundCheck,
  Users,
  X,
} from "lucide-react";

import "../../styles/reports/CRMCustomerAnalyticsPage.css";

const monthlyCRM = [
  {
    month: "Mar",
    leads: 48,
    qualified: 31,
    quotations: 25,
    converted: 15,
    lost: 8,
    pipelineValue: 1420000,
  },
  {
    month: "Apr",
    leads: 52,
    qualified: 35,
    quotations: 28,
    converted: 18,
    lost: 7,
    pipelineValue: 1580000,
  },
  {
    month: "May",
    leads: 57,
    qualified: 39,
    quotations: 31,
    converted: 20,
    lost: 9,
    pipelineValue: 1720000,
  },
  {
    month: "Jun",
    leads: 61,
    qualified: 43,
    quotations: 35,
    converted: 22,
    lost: 8,
    pipelineValue: 1860000,
  },
  {
    month: "Jul",
    leads: 66,
    qualified: 46,
    quotations: 38,
    converted: 24,
    lost: 9,
    pipelineValue: 1980000,
  },
  {
    month: "Aug",
    leads: 72,
    qualified: 51,
    quotations: 43,
    converted: 27,
    lost: 10,
    pipelineValue: 2150000,
  },
];

const leadSources = [
  {
    source: "Existing Contacts",
    leads: 23,
    percentage: 31.9,
    converted: 11,
    conversion: 47.8,
  },
  {
    source: "Referrals",
    leads: 19,
    percentage: 26.4,
    converted: 8,
    conversion: 42.1,
  },
  {
    source: "Direct Enquiries",
    leads: 16,
    percentage: 22.2,
    converted: 5,
    conversion: 31.3,
  },
  {
    source: "Website",
    leads: 9,
    percentage: 12.5,
    converted: 2,
    conversion: 22.2,
  },
  {
    source: "Trade / Industry Contact",
    leads: 5,
    percentage: 7.0,
    converted: 1,
    conversion: 20.0,
  },
];

const opportunityPerformance = [
  {
    company: "Nova Plastics",
    contact: "Rakesh Mehta",
    stage: "Negotiation",
    source: "Referral",
    value: 450000,
    probability: 75,
    followUps: 5,
    lastActivity: "20 Aug 2026",
    nextFollowUp: "22 Aug 2026",
    ageDays: 18,
    owner: "Sales Team",
    status: "Hot",
  },
  {
    company: "Kaveri Engineering",
    contact: "Nirav Shah",
    stage: "Quotation Sent",
    source: "Existing Contacts",
    value: 680000,
    probability: 60,
    followUps: 3,
    lastActivity: "19 Aug 2026",
    nextFollowUp: "23 Aug 2026",
    ageDays: 14,
    owner: "Sales Team",
    status: "Warm",
  },
  {
    company: "Orbit Industrial",
    contact: "Kunal Desai",
    stage: "Qualified",
    source: "Direct Enquiry",
    value: 285000,
    probability: 40,
    followUps: 2,
    lastActivity: "18 Aug 2026",
    nextFollowUp: "24 Aug 2026",
    ageDays: 9,
    owner: "CRM Team",
    status: "Warm",
  },
  {
    company: "Apex Process Systems",
    contact: "Harsh Patel",
    stage: "Negotiation",
    source: "Existing Contacts",
    value: 520000,
    probability: 80,
    followUps: 6,
    lastActivity: "20 Aug 2026",
    nextFollowUp: "21 Aug 2026",
    ageDays: 24,
    owner: "Sales Team",
    status: "Hot",
  },
  {
    company: "Zenith Engineering",
    contact: "Mehul Shah",
    stage: "Initial Discussion",
    source: "Website",
    value: 195000,
    probability: 25,
    followUps: 1,
    lastActivity: "16 Aug 2026",
    nextFollowUp: "26 Aug 2026",
    ageDays: 6,
    owner: "CRM Team",
    status: "Cold",
  },
  {
    company: "Prime Industrial Works",
    contact: "Ankit Joshi",
    stage: "Quotation Sent",
    source: "Referral",
    value: 365000,
    probability: 55,
    followUps: 4,
    lastActivity: "17 Aug 2026",
    nextFollowUp: "25 Aug 2026",
    ageDays: 16,
    owner: "Sales Team",
    status: "Warm",
  },
];

const followUpPerformance = [
  {
    owner: "Sales Team",
    assigned: 38,
    completed: 33,
    overdue: 5,
    completion: 86.8,
  },
  {
    owner: "CRM Team",
    assigned: 26,
    completed: 22,
    overdue: 4,
    completion: 84.6,
  },
  {
    owner: "Management",
    assigned: 9,
    completed: 8,
    overdue: 1,
    completion: 88.9,
  },
];

const lossReasons = [
  {
    reason: "Price Difference",
    count: 4,
    percentage: 40,
  },
  {
    reason: "Competitor Selected",
    count: 2,
    percentage: 20,
  },
  {
    reason: "Requirement Delayed",
    count: 2,
    percentage: 20,
  },
  {
    reason: "Specification Mismatch",
    count: 1,
    percentage: 10,
  },
  {
    reason: "No Response",
    count: 1,
    percentage: 10,
  },
];

const relationshipHealth = [
  {
    company: "Apex Engineering",
    type: "Customer",
    activities: 18,
    lastContact: "20 Aug 2026",
    relationshipAge: "3 Years",
    salesValue: 1260000,
    openOpportunity: 0,
    pendingFollowUps: 1,
    status: "Strong",
  },
  {
    company: "Nova Plastics",
    type: "Prospect",
    activities: 11,
    lastContact: "20 Aug 2026",
    relationshipAge: "5 Months",
    salesValue: 0,
    openOpportunity: 450000,
    pendingFollowUps: 1,
    status: "Active",
  },
  {
    company: "Kaveri Engineering",
    type: "Prospect",
    activities: 9,
    lastContact: "19 Aug 2026",
    relationshipAge: "4 Months",
    salesValue: 0,
    openOpportunity: 680000,
    pendingFollowUps: 1,
    status: "Active",
  },
  {
    company: "Prime Polymers",
    type: "Customer",
    activities: 14,
    lastContact: "15 Aug 2026",
    relationshipAge: "2 Years",
    salesValue: 830000,
    openOpportunity: 0,
    pendingFollowUps: 0,
    status: "Strong",
  },
  {
    company: "Zenith Engineering",
    type: "Prospect",
    activities: 3,
    lastContact: "16 Aug 2026",
    relationshipAge: "1 Month",
    salesValue: 0,
    openOpportunity: 195000,
    pendingFollowUps: 1,
    status: "Developing",
  },
  {
    company: "Legacy Components",
    type: "Inactive Contact",
    activities: 7,
    lastContact: "02 May 2026",
    relationshipAge: "4 Years",
    salesValue: 460000,
    openOpportunity: 0,
    pendingFollowUps: 0,
    status: "Inactive",
  },
];

const crmInsights = [
  {
    id: "CI-001",
    title: "Pipeline value reached ₹21.5 lakh",
    detail:
      "Open opportunities have increased compared with the previous month.",
    type: "Positive",
  },
  {
    id: "CI-002",
    title: "Existing contacts remain the strongest lead source",
    detail:
      "Existing contacts generated 31.9% of leads and achieved the highest conversion rate.",
    type: "Positive",
  },
  {
    id: "CI-003",
    title: "10 CRM opportunities were lost this month",
    detail:
      "Price difference is the largest recorded reason for lost opportunities.",
    type: "Attention",
  },
  {
    id: "CI-004",
    title: "10 follow-ups remain overdue",
    detail:
      "Overdue activities should be reviewed to prevent opportunity leakage.",
    type: "Critical",
  },
  {
    id: "CI-005",
    title: "Legacy Components has become inactive",
    detail:
      "No relationship activity has been recorded for more than three months.",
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

function CRMCustomerAnalyticsPage() {
  const [search, setSearch] =
    useState("");

  const [
    stageFilter,
    setStageFilter,
  ] = useState("All");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedOpportunity,
    setSelectedOpportunity,
  ] = useState(null);

  const latestMonth =
    monthlyCRM[
      monthlyCRM.length - 1
    ];

  const previousMonth =
    monthlyCRM[
      monthlyCRM.length - 2
    ];

  const leadGrowth =
    ((latestMonth.leads -
      previousMonth.leads) /
      previousMonth.leads) *
    100;

  const pipelineGrowth =
    ((latestMonth.pipelineValue -
      previousMonth.pipelineValue) /
      previousMonth.pipelineValue) *
    100;

  const conversionRate =
    (latestMonth.converted /
      latestMonth.quotations) *
    100;

  const qualificationRate =
    (latestMonth.qualified /
      latestMonth.leads) *
    100;

  const totalFollowUps =
    followUpPerformance.reduce(
      (total, item) =>
        total +
        item.assigned,
      0
    );

  const completedFollowUps =
    followUpPerformance.reduce(
      (total, item) =>
        total +
        item.completed,
      0
    );

  const overdueFollowUps =
    followUpPerformance.reduce(
      (total, item) =>
        total +
        item.overdue,
      0
    );

  const followUpCompletion =
    (completedFollowUps /
      totalFollowUps) *
    100;

  const filteredOpportunities =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return opportunityPerformance.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.company,
              item.contact,
              item.stage,
              item.source,
              item.owner,
              item.status,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStage =
            stageFilter === "All" ||
            item.stage ===
              stageFilter;

          const matchesStatus =
            statusFilter === "All" ||
            item.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStage &&
            matchesStatus
          );
        }
      );
    }, [
      search,
      stageFilter,
      statusFilter,
    ]);

  return (
    <div className="crm-customer-analytics-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="crm-customer-analytics-header">
        <div>
          <p className="crm-customer-analytics-eyebrow">
            Reports & Analytics
          </p>

          <h1>
            CRM & Customer Analytics
          </h1>

          <p>
            Analyse lead generation,
            opportunity pipeline,
            quotation conversion,
            follow-up performance,
            relationship health,
            lost opportunities and
            customer engagement.
          </p>
        </div>

        <div className="crm-customer-analytics-period">
          <Users size={17} />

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

      <section className="crm-customer-analytics-kpi-grid">
        <KpiCard
          icon={
            <Users size={20} />
          }
          label="New Leads"
          value={latestMonth.leads}
          detail="Current month"
          change={leadGrowth}
          type="leads"
        />

        <KpiCard
          icon={
            <UserRoundCheck
              size={20}
            />
          }
          label="Qualified Leads"
          value={
            latestMonth.qualified
          }
          detail={`${qualificationRate.toFixed(
            1
          )}% qualification rate`}
          type="qualified"
        />

        <KpiCard
          icon={
            <FileText size={20} />
          }
          label="Quotations"
          value={
            latestMonth.quotations
          }
          detail="Current opportunities"
          type="quotations"
        />

        <KpiCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Converted"
          value={
            latestMonth.converted
          }
          detail={`${conversionRate.toFixed(
            1
          )}% quotation conversion`}
          type="converted"
        />

        <KpiCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Pipeline Value"
          value={formatCurrency(
            latestMonth.pipelineValue
          )}
          detail="Open opportunity value"
          change={pipelineGrowth}
          type="pipeline"
        />

        <KpiCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Lost Opportunities"
          value={latestMonth.lost}
          detail="Current month"
          type="lost"
        />
      </section>

      {/* ========================================
          SECONDARY KPI
          ======================================== */}

      <section className="crm-customer-analytics-secondary-grid">
        <MiniCard
          icon={
            <Activity size={18} />
          }
          label="Follow-up Completion"
          value={`${followUpCompletion.toFixed(
            1
          )}%`}
          detail={`${completedFollowUps} of ${totalFollowUps} completed`}
          type="followup"
        />

        <MiniCard
          icon={
            <Clock3 size={18} />
          }
          label="Overdue Follow-ups"
          value={overdueFollowUps}
          detail="Need attention"
          type="overdue"
        />

        <MiniCard
          icon={
            <TrendingUp
              size={18}
            />
          }
          label="Best Lead Source"
          value="Existing Contacts"
          detail="47.8% conversion"
          type="source"
        />

        <MiniCard
          icon={
            <MessageCircle
              size={18}
            />
          }
          label="Active Relationships"
          value={
            relationshipHealth.filter(
              (item) =>
                item.status !==
                "Inactive"
            ).length
          }
          detail="Current active records"
          type="relationships"
        />
      </section>

      {/* ========================================
          MONTHLY CRM TREND
          ======================================== */}

      <section className="crm-customer-analytics-panel">
        <div className="crm-customer-analytics-panel-header">
          <div>
            <h2>
              CRM Performance Trend
            </h2>

            <p>
              Lead growth, qualification,
              quotations, conversions and
              pipeline movement over six
              months.
            </p>
          </div>

          <span>
            6 Months
          </span>
        </div>

        <div className="crm-customer-analytics-month-grid">
          {monthlyCRM.map(
            (item, index) => {
              const previous =
                index > 0
                  ? monthlyCRM[
                      index - 1
                    ]
                  : null;

              const growth =
                previous
                  ? ((item.leads -
                      previous.leads) /
                      previous.leads) *
                    100
                  : 0;

              return (
                <div
                  key={item.month}
                  className="crm-customer-analytics-month-card"
                >
                  <div className="crm-customer-analytics-month-top">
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
                    label="Leads"
                    value={item.leads}
                  />

                  <MetricRow
                    label="Qualified"
                    value={
                      item.qualified
                    }
                  />

                  <MetricRow
                    label="Quotations"
                    value={
                      item.quotations
                    }
                  />

                  <MetricRow
                    label="Converted"
                    value={
                      item.converted
                    }
                  />

                  <MetricRow
                    label="Pipeline"
                    value={formatCurrency(
                      item.pipelineValue
                    )}
                  />
                </div>
              );
            }
          )}
        </div>
      </section>

      {/* ========================================
          LEAD SOURCE ANALYSIS
          ======================================== */}

      <section className="crm-customer-analytics-panel">
        <div className="crm-customer-analytics-panel-header">
          <div>
            <h2>
              Lead Source Performance
            </h2>

            <p>
              Compare lead volume and
              conversion performance by
              source.
            </p>
          </div>

          <span>
            {
              leadSources.length
            }{" "}
            Sources
          </span>
        </div>

        <div className="crm-lead-source-grid">
          {leadSources.map(
            (item) => (
              <div
                key={item.source}
                className="crm-lead-source-card"
              >
                <div className="crm-lead-source-top">
                  <div>
                    <p>
                      {item.source}
                    </p>

                    <h3>
                      {item.leads}
                    </h3>

                    <span>
                      Leads generated
                    </span>
                  </div>

                  <div className="crm-lead-source-conversion">
                    <strong>
                      {item.conversion}%
                    </strong>

                    <span>
                      Conversion
                    </span>
                  </div>
                </div>

                <div className="crm-lead-source-stats">
                  <div>
                    <span>
                      Lead Share
                    </span>

                    <strong>
                      {
                        item.percentage
                      }
                      %
                    </strong>
                  </div>

                  <div>
                    <span>
                      Converted
                    </span>

                    <strong>
                      {
                        item.converted
                      }
                    </strong>
                  </div>
                </div>

                <div className="crm-lead-source-track">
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
      </section>

      {/* ========================================
          OPPORTUNITY PERFORMANCE
          ======================================== */}

      <section className="crm-customer-analytics-panel">
        <div className="crm-customer-analytics-panel-header">
          <div>
            <h2>
              Opportunity Performance
            </h2>

            <p>
              Monitor value, probability,
              stage, follow-ups and age
              of active opportunities.
            </p>
          </div>

          <span>
            {
              filteredOpportunities.length
            }{" "}
            Opportunities
          </span>
        </div>

        <div className="crm-customer-analytics-toolbar">
          <div className="crm-customer-analytics-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search company, contact, stage, source or owner..."
            />
          </div>

          <select
            value={stageFilter}
            onChange={(event) =>
              setStageFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Stages
            </option>

            <option value="Initial Discussion">
              Initial Discussion
            </option>

            <option value="Qualified">
              Qualified
            </option>

            <option value="Quotation Sent">
              Quotation Sent
            </option>

            <option value="Negotiation">
              Negotiation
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

            <option value="Hot">
              Hot
            </option>

            <option value="Warm">
              Warm
            </option>

            <option value="Cold">
              Cold
            </option>
          </select>
        </div>

        <div className="crm-customer-analytics-table-wrapper">
          <table className="crm-customer-analytics-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Contact</th>
                <th>Stage</th>
                <th>Source</th>
                <th>Value</th>
                <th>Probability</th>
                <th>Follow-ups</th>
                <th>Last Activity</th>
                <th>Next Follow-up</th>
                <th>Age</th>
                <th>Owner</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOpportunities.map(
                (item) => (
                  <tr
                    key={item.company}
                  >
                    <td>
                      <strong>
                        {item.company}
                      </strong>
                    </td>

                    <td>
                      {item.contact}
                    </td>

                    <td>
                      {item.stage}
                    </td>

                    <td>
                      {item.source}
                    </td>

                    <td>
                      <strong>
                        {formatCurrency(
                          item.value
                        )}
                      </strong>
                    </td>

                    <td>
                      <ProbabilityValue
                        value={
                          item.probability
                        }
                      />
                    </td>

                    <td>
                      {item.followUps}
                    </td>

                    <td>
                      {
                        item.lastActivity
                      }
                    </td>

                    <td>
                      {
                        item.nextFollowUp
                      }
                    </td>

                    <td>
                      {
                        item.ageDays
                      }{" "}
                      days
                    </td>

                    <td>
                      {item.owner}
                    </td>

                    <td>
                      <OpportunityStatus
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="crm-customer-analytics-view-button"
                        onClick={() =>
                          setSelectedOpportunity(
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
          FOLLOW-UP + LOSS ANALYSIS
          ======================================== */}

      <section className="crm-customer-analytics-double-grid">
        <div className="crm-customer-analytics-panel">
          <div className="crm-customer-analytics-panel-header">
            <div>
              <h2>
                Follow-up Performance
              </h2>

              <p>
                Activity completion and
                overdue follow-ups by
                responsible team.
              </p>
            </div>

            <span>
              {followUpCompletion.toFixed(
                1
              )}
              %
            </span>
          </div>

          <div className="crm-followup-list">
            {followUpPerformance.map(
              (item) => (
                <div
                  key={item.owner}
                  className="crm-followup-item"
                >
                  <div className="crm-followup-top">
                    <div>
                      <strong>
                        {item.owner}
                      </strong>

                      <span>
                        {
                          item.completed
                        }{" "}
                        of{" "}
                        {
                          item.assigned
                        }{" "}
                        completed
                      </span>
                    </div>

                    <div>
                      <strong>
                        {
                          item.completion
                        }
                        %
                      </strong>

                      <span>
                        {
                          item.overdue
                        }{" "}
                        overdue
                      </span>
                    </div>
                  </div>

                  <div className="crm-followup-track">
                    <span
                      style={{
                        width: `${item.completion}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="crm-customer-analytics-panel">
          <div className="crm-customer-analytics-panel-header">
            <div>
              <h2>
                Lost Opportunity Reasons
              </h2>

              <p>
                Understand why qualified
                business opportunities
                were not converted.
              </p>
            </div>

            <span>
              {
                latestMonth.lost
              }{" "}
              Lost
            </span>
          </div>

          <div className="crm-loss-list">
            {lossReasons.map(
              (item) => (
                <div
                  key={item.reason}
                  className="crm-loss-item"
                >
                  <div className="crm-loss-top">
                    <div>
                      <strong>
                        {
                          item.reason
                        }
                      </strong>

                      <span>
                        {
                          item.count
                        }{" "}
                        opportunities
                      </span>
                    </div>

                    <strong>
                      {
                        item.percentage
                      }
                      %
                    </strong>
                  </div>

                  <div className="crm-loss-track">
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
          RELATIONSHIP HEALTH
          ======================================== */}

      <section className="crm-customer-analytics-panel">
        <div className="crm-customer-analytics-panel-header">
          <div>
            <h2>
              Relationship Health
            </h2>

            <p>
              Engagement, relationship
              activity and commercial
              value across important
              external contacts.
            </p>
          </div>

          <span>
            {
              relationshipHealth.length
            }{" "}
            Relationships
          </span>
        </div>

        <div className="crm-relationship-grid">
          {relationshipHealth.map(
            (item) => (
              <div
                key={item.company}
                className="crm-relationship-card"
              >
                <div className="crm-relationship-card-top">
                  <div>
                    <p>
                      {item.type}
                    </p>

                    <h3>
                      {item.company}
                    </h3>
                  </div>

                  <RelationshipStatus
                    value={
                      item.status
                    }
                  />
                </div>

                <div className="crm-relationship-stats">
                  <div>
                    <span>
                      Activities
                    </span>

                    <strong>
                      {
                        item.activities
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Last Contact
                    </span>

                    <strong>
                      {
                        item.lastContact
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Relationship
                    </span>

                    <strong>
                      {
                        item.relationshipAge
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Sales Value
                    </span>

                    <strong>
                      {item.salesValue >
                      0
                        ? formatCurrency(
                            item.salesValue
                          )
                        : "-"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Opportunity
                    </span>

                    <strong>
                      {item.openOpportunity >
                      0
                        ? formatCurrency(
                            item.openOpportunity
                          )
                        : "-"}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Pending Follow-ups
                    </span>

                    <strong>
                      {
                        item.pendingFollowUps
                      }
                    </strong>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* ========================================
          MANAGEMENT INSIGHTS
          ======================================== */}

      <section className="crm-customer-analytics-panel">
        <div className="crm-customer-analytics-panel-header">
          <div>
            <h2>
              CRM Management Insights
            </h2>

            <p>
              Important observations
              from lead, opportunity and
              relationship performance.
            </p>
          </div>

          <span>
            {
              crmInsights.length
            }{" "}
            Insights
          </span>
        </div>

        <div className="crm-insight-grid">
          {crmInsights.map(
            (item) => (
              <div
                key={item.id}
                className={`crm-insight-card ${item.type.toLowerCase()}`}
              >
                <div className="crm-insight-icon">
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
          OPPORTUNITY DETAIL MODAL
          ======================================== */}

      {selectedOpportunity && (
        <div
          className="crm-customer-analytics-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedOpportunity(
                null
              );
            }
          }}
        >
          <div className="crm-customer-analytics-modal">
            <div className="crm-customer-analytics-modal-header">
              <div>
                <p>
                  OPPORTUNITY ANALYTICS
                </p>

                <h2>
                  {
                    selectedOpportunity.company
                  }
                </h2>

                <span>
                  {
                    selectedOpportunity.contact
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedOpportunity(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="crm-customer-analytics-modal-body">
              <div className="crm-opportunity-profile">
                <div className="crm-opportunity-profile-icon">
                  <Users size={22} />
                </div>

                <div>
                  <h3>
                    {
                      selectedOpportunity.company
                    }
                  </h3>

                  <p>
                    {
                      selectedOpportunity.stage
                    }
                    {" • "}
                    {
                      selectedOpportunity.source
                    }
                  </p>

                  <OpportunityStatus
                    value={
                      selectedOpportunity.status
                    }
                  />
                </div>
              </div>

              <div className="crm-opportunity-detail-grid">
                <Detail
                  label="Contact Person"
                  value={
                    selectedOpportunity.contact
                  }
                />

                <Detail
                  label="Opportunity Stage"
                  value={
                    selectedOpportunity.stage
                  }
                />

                <Detail
                  label="Lead Source"
                  value={
                    selectedOpportunity.source
                  }
                />

                <Detail
                  label="Opportunity Value"
                  value={formatCurrency(
                    selectedOpportunity.value
                  )}
                />

                <Detail
                  label="Probability"
                  value={`${selectedOpportunity.probability}%`}
                />

                <Detail
                  label="Follow-ups"
                  value={
                    selectedOpportunity.followUps
                  }
                />

                <Detail
                  label="Last Activity"
                  value={
                    selectedOpportunity.lastActivity
                  }
                />

                <Detail
                  label="Next Follow-up"
                  value={
                    selectedOpportunity.nextFollowUp
                  }
                />

                <Detail
                  label="Opportunity Age"
                  value={`${selectedOpportunity.ageDays} days`}
                />

                <Detail
                  label="Owner"
                  value={
                    selectedOpportunity.owner
                  }
                />
              </div>

              <div className="crm-opportunity-analysis-info">
                <BarChart3 size={18} />

                <div>
                  <strong>
                    CRM Analytics Role
                  </strong>

                  <p>
                    This analytics page
                    should eventually
                    calculate its results
                    directly from CRM
                    contacts, leads,
                    follow-ups,
                    quotations, sales
                    orders and
                    relationship history,
                    without creating
                    duplicate transaction
                    data.
                  </p>
                </div>
              </div>
            </div>

            <div className="crm-customer-analytics-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedOpportunity(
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
      className={`crm-customer-analytics-kpi-card ${type}`}
    >
      <div className="crm-customer-analytics-kpi-icon">
        {icon}
      </div>

      <div className="crm-customer-analytics-kpi-content">
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <div className="crm-customer-analytics-kpi-bottom">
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
      className={`crm-customer-analytics-mini-card ${type}`}
    >
      <div className="crm-customer-analytics-mini-icon">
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
    <div className="crm-customer-analytics-metric-row">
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
      className={`crm-growth-badge ${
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

function ProbabilityValue({
  value,
}) {
  let type = "low";

  if (value >= 50) {
    type = "medium";
  }

  if (value >= 70) {
    type = "high";
  }

  return (
    <span
      className={`crm-probability-value ${type}`}
    >
      {value}%
    </span>
  );
}

function OpportunityStatus({
  value,
}) {
  return (
    <span
      className={`crm-opportunity-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function RelationshipStatus({
  value,
}) {
  return (
    <span
      className={`crm-relationship-status ${value.toLowerCase()}`}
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
    <div className="crm-opportunity-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default CRMCustomerAnalyticsPage;