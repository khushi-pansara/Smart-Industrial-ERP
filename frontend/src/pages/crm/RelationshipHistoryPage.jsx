import {
  useMemo,
  useState,
} from "react";

import {
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Eye,
  FileText,
  MessageCircle,
  PackageCheck,
  Phone,
  RefreshCcw,
  Search,
  ShoppingCart,
  Truck,
  UserRound,
  X,
} from "lucide-react";

import "../../styles/crm/RelationshipHistoryPage.css";

const initialHistory = [
  {
    id: "RH-2026-001",
    company: "Apex Engineering",
    contactPerson: "Rahul Shah",
    relationshipType: "Customer",
    eventType: "Payment",
    date: "20 Aug 2026",
    time: "02:30 PM",
    reference: "INV-2026-1028",
    title: "Payment confirmation received",
    description:
      "Customer confirmed that invoice payment has been initiated.",
    amount: 185000,
    createdBy: "Accounts Team",
    status: "Completed",
    sourceModule: "Sales",
  },
  {
    id: "RH-2026-002",
    company: "Nova Plastics",
    contactPerson: "Rakesh Mehta",
    relationshipType: "Prospect",
    eventType: "Follow-up",
    date: "20 Aug 2026",
    time: "11:30 AM",
    reference: "QT-2026-105",
    title: "Quotation follow-up call",
    description:
      "Discussed revised dispatch timeline and customer requirement.",
    amount: 450000,
    createdBy: "Sales Team",
    status: "Open",
    sourceModule: "CRM",
  },
  {
    id: "RH-2026-003",
    company: "Kaveri Engineering",
    contactPerson: "Nirav Shah",
    relationshipType: "Prospect",
    eventType: "Quotation",
    date: "18 Aug 2026",
    time: "04:15 PM",
    reference: "QT-2026-101",
    title: "Quotation submitted",
    description:
      "Commercial quotation submitted for HDPE Sheet 20 mm.",
    amount: 680000,
    createdBy: "Sales Team",
    status: "Open",
    sourceModule: "Sales",
  },
  {
    id: "RH-2026-004",
    company: "Reliance Polymers",
    contactPerson: "Mehul Desai",
    relationshipType: "Supplier",
    eventType: "Purchase Order",
    date: "17 Aug 2026",
    time: "10:20 AM",
    reference: "PO-2026-041",
    title: "Purchase order issued",
    description:
      "Purchase order issued for PP raw material supply.",
    amount: 725000,
    createdBy: "Purchase Team",
    status: "Completed",
    sourceModule: "Purchase",
  },
  {
    id: "RH-2026-005",
    company: "Shree Logistics",
    contactPerson: "Kunal Patel",
    relationshipType: "Transporter",
    eventType: "Transport",
    date: "16 Aug 2026",
    time: "06:00 PM",
    reference: "DISP-2026-088",
    title: "Dispatch vehicle arranged",
    description:
      "Vehicle arranged for customer delivery within Gujarat.",
    amount: 18500,
    createdBy: "Dispatch Team",
    status: "Completed",
    sourceModule: "Orders",
  },
  {
    id: "RH-2026-006",
    company: "Apex Engineering",
    contactPerson: "Rahul Shah",
    relationshipType: "Customer",
    eventType: "Invoice",
    date: "15 Aug 2026",
    time: "01:30 PM",
    reference: "INV-2026-1028",
    title: "Invoice generated",
    description:
      "Invoice generated against completed customer order.",
    amount: 185000,
    createdBy: "Accounts Team",
    status: "Completed",
    sourceModule: "Sales",
  },
  {
    id: "RH-2026-007",
    company: "Apex Engineering",
    contactPerson: "Rahul Shah",
    relationshipType: "Customer",
    eventType: "Sales Order",
    date: "10 Aug 2026",
    time: "12:10 PM",
    reference: "SO-2026-0148",
    title: "Sales order confirmed",
    description:
      "Order confirmed for PP Rod 50 mm.",
    amount: 185000,
    createdBy: "Sales Team",
    status: "Completed",
    sourceModule: "Sales",
  },
  {
    id: "RH-2026-008",
    company: "Nova Plastics",
    contactPerson: "Rakesh Mehta",
    relationshipType: "Prospect",
    eventType: "Enquiry",
    date: "08 Aug 2026",
    time: "03:45 PM",
    reference: "LEAD-2026-001",
    title: "New enquiry received",
    description:
      "Customer enquired for PP Rod 80 mm with estimated requirement of 2,000 KG.",
    amount: 450000,
    createdBy: "Sales Team",
    status: "Open",
    sourceModule: "CRM",
  },
  {
    id: "RH-2026-009",
    company: "Prime Industrial Services",
    contactPerson: "Ankit Joshi",
    relationshipType: "Service Provider",
    eventType: "Meeting",
    date: "05 Aug 2026",
    time: "11:00 AM",
    reference: "",
    title: "Maintenance proposal discussion",
    description:
      "Discussed annual preventive maintenance requirements.",
    amount: 0,
    createdBy: "Operations Team",
    status: "Completed",
    sourceModule: "CRM",
  },
  {
    id: "RH-2026-010",
    company: "Apex Engineering",
    contactPerson: "Rahul Shah",
    relationshipType: "Customer",
    eventType: "Return",
    date: "02 Aug 2026",
    time: "05:10 PM",
    reference: "SR-2026-001",
    title: "Sales return registered",
    description:
      "Returned material registered due to surface finish concern.",
    amount: 0,
    createdBy: "Sales Team",
    status: "Completed",
    sourceModule: "Sales",
  },
];

const eventTypeOptions = [
  "Enquiry",
  "Follow-up",
  "Call",
  "Meeting",
  "Quotation",
  "Sales Order",
  "Purchase Order",
  "Invoice",
  "Payment",
  "Return",
  "Transport",
  "Complaint",
  "Note",
];

const moduleOptions = [
  "CRM",
  "Sales",
  "Purchase",
  "Orders",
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

function RelationshipHistoryPage() {
  const [history] =
    useState(initialHistory);

  const [search, setSearch] =
    useState("");

  const [
    eventFilter,
    setEventFilter,
  ] = useState("All");

  const [
    moduleFilter,
    setModuleFilter,
  ] = useState("All");

  const [
    companyFilter,
    setCompanyFilter,
  ] = useState("All");

  const [
    selectedRecord,
    setSelectedRecord,
  ] = useState(null);

  const companies = useMemo(
    () => [
      ...new Set(
        history.map(
          (item) => item.company
        )
      ),
    ],
    [history]
  );

  const summary = useMemo(() => {
    const crmEvents =
      history.filter(
        (item) =>
          item.sourceModule === "CRM"
      ).length;

    const salesEvents =
      history.filter(
        (item) =>
          item.sourceModule === "Sales"
      ).length;

    const purchaseEvents =
      history.filter(
        (item) =>
          item.sourceModule ===
          "Purchase"
      ).length;

    const totalValue =
      history.reduce(
        (total, item) =>
          total +
          Number(item.amount || 0),
        0
      );

    return {
      total: history.length,
      crmEvents,
      salesEvents,
      purchaseEvents,
      totalValue,
    };
  }, [history]);

  const filteredHistory =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return history.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.company,
              item.contactPerson,
              item.relationshipType,
              item.eventType,
              item.reference,
              item.title,
              item.description,
              item.createdBy,
              item.sourceModule,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesEvent =
            eventFilter === "All" ||
            item.eventType ===
              eventFilter;

          const matchesModule =
            moduleFilter === "All" ||
            item.sourceModule ===
              moduleFilter;

          const matchesCompany =
            companyFilter === "All" ||
            item.company ===
              companyFilter;

          return (
            matchesSearch &&
            matchesEvent &&
            matchesModule &&
            matchesCompany
          );
        }
      );
    }, [
      history,
      search,
      eventFilter,
      moduleFilter,
      companyFilter,
    ]);

  return (
    <div className="relationship-history-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="relationship-history-header">
        <div>
          <p className="relationship-history-eyebrow">
            CRM
          </p>

          <h1>
            Relationship History
          </h1>

          <p>
            View the complete history of
            enquiries, conversations,
            quotations, orders,
            purchases, payments, returns,
            transport interactions and
            other business activities for
            every external relationship.
          </p>
        </div>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="relationship-history-summary-grid">
        <SummaryCard
          icon={
            <RefreshCcw
              size={20}
            />
          }
          label="Total Events"
          value={summary.total}
          detail="Recorded interactions"
          type="total"
        />

        <SummaryCard
          icon={
            <MessageCircle
              size={20}
            />
          }
          label="CRM Events"
          value={
            summary.crmEvents
          }
          detail="Relationship activities"
          type="crm"
        />

        <SummaryCard
          icon={
            <ShoppingCart
              size={20}
            />
          }
          label="Sales Events"
          value={
            summary.salesEvents
          }
          detail="Sales-linked records"
          type="sales"
        />

        <SummaryCard
          icon={
            <ClipboardList
              size={20}
            />
          }
          label="Purchase Events"
          value={
            summary.purchaseEvents
          }
          detail="Purchase-linked records"
          type="purchase"
        />

        <SummaryCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Linked Value"
          value={formatCurrency(
            summary.totalValue
          )}
          detail="Value across records"
          type="value"
        />
      </section>

      {/* ========================================
          PANEL
          ======================================== */}

      <section className="relationship-history-panel">
        <div className="relationship-history-panel-header">
          <div>
            <h2>
              Relationship Timeline
            </h2>

            <p>
              Consolidated external
              relationship activity
              across CRM and ERP
              modules.
            </p>
          </div>

          <span>
            {filteredHistory.length}{" "}
            Events
          </span>
        </div>

        {/* ========================================
            FILTERS
            ======================================== */}

        <div className="relationship-history-toolbar">
          <div className="relationship-history-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search company, contact, reference, activity or description..."
            />
          </div>

          <select
            value={companyFilter}
            onChange={(event) =>
              setCompanyFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Companies
            </option>

            {companies.map(
              (company) => (
                <option
                  key={company}
                  value={company}
                >
                  {company}
                </option>
              )
            )}
          </select>

          <select
            value={eventFilter}
            onChange={(event) =>
              setEventFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Events
            </option>

            {eventTypeOptions.map(
              (eventType) => (
                <option
                  key={eventType}
                  value={eventType}
                >
                  {eventType}
                </option>
              )
            )}
          </select>

          <select
            value={moduleFilter}
            onChange={(event) =>
              setModuleFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Modules
            </option>

            {moduleOptions.map(
              (module) => (
                <option
                  key={module}
                  value={module}
                >
                  {module}
                </option>
              )
            )}
          </select>
        </div>

        {/* ========================================
            TIMELINE
            ======================================== */}

        <div className="relationship-history-timeline">
          {filteredHistory.map(
            (item) => (
              <div
                key={item.id}
                className="relationship-history-item"
              >
                <div className="relationship-history-line-column">
                  <div
                    className={`relationship-history-event-icon ${item.eventType
                      .toLowerCase()
                      .replaceAll(
                        " ",
                        "-"
                      )}`}
                  >
                    {getEventIcon(
                      item.eventType
                    )}
                  </div>

                  <div className="relationship-history-line" />
                </div>

                <div className="relationship-history-card">
                  <div className="relationship-history-card-top">
                    <div>
                      <div className="relationship-history-meta">
                        <span>
                          {item.date}
                        </span>

                        <span>
                          {item.time}
                        </span>

                        <ModuleBadge
                          value={
                            item.sourceModule
                          }
                        />
                      </div>

                      <h3>
                        {item.title}
                      </h3>

                      <p className="relationship-history-company">
                        {
                          item.company
                        }
                        {" • "}
                        {
                          item.contactPerson
                        }
                      </p>
                    </div>

                    <button
                      type="button"
                      className="relationship-history-view-button"
                      onClick={() =>
                        setSelectedRecord(
                          item
                        )
                      }
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </div>

                  <p className="relationship-history-description">
                    {
                      item.description
                    }
                  </p>

                  <div className="relationship-history-card-footer">
                    <div>
                      <span>
                        Event
                      </span>

                      <strong>
                        {
                          item.eventType
                        }
                      </strong>
                    </div>

                    <div>
                      <span>
                        Reference
                      </span>

                      <strong>
                        {item.reference ||
                          "-"}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Value
                      </span>

                      <strong>
                        {item.amount > 0
                          ? formatCurrency(
                              item.amount
                            )
                          : "-"}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Recorded By
                      </span>

                      <strong>
                        {
                          item.createdBy
                        }
                      </strong>
                    </div>

                    <div>
                      <span>
                        Status
                      </span>

                      <HistoryStatus
                        value={
                          item.status
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          )}

          {filteredHistory.length ===
            0 && (
              <div className="relationship-history-empty">
                No relationship history
                matches your current
                search or filters.
              </div>
            )}
        </div>
      </section>

      {/* ========================================
          VIEW MODAL
          ======================================== */}

      {selectedRecord && (
        <div
          className="relationship-history-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedRecord(
                null
              );
            }
          }}
        >
          <div className="relationship-history-modal">
            <div className="relationship-history-modal-header">
              <div>
                <p>
                  RELATIONSHIP EVENT
                </p>

                <h2>
                  {
                    selectedRecord.title
                  }
                </h2>

                <span>
                  {
                    selectedRecord.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedRecord(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="relationship-history-modal-body">
              <div className="relationship-history-profile">
                <div className="relationship-history-profile-icon">
                  <Building2
                    size={23}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedRecord.company
                    }
                  </h3>

                  <p>
                    {
                      selectedRecord.contactPerson
                    }
                    {" • "}
                    {
                      selectedRecord.relationshipType
                    }
                  </p>

                  <div className="relationship-history-profile-badges">
                    <ModuleBadge
                      value={
                        selectedRecord.sourceModule
                      }
                    />

                    <HistoryStatus
                      value={
                        selectedRecord.status
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="relationship-history-detail-grid">
                <Detail
                  icon={
                    <CalendarDays
                      size={15}
                    />
                  }
                  label="Date"
                  value={
                    selectedRecord.date
                  }
                />

                <Detail
                  label="Time"
                  value={
                    selectedRecord.time
                  }
                />

                <Detail
                  label="Event Type"
                  value={
                    selectedRecord.eventType
                  }
                />

                <Detail
                  label="Source Module"
                  value={
                    selectedRecord.sourceModule
                  }
                />

                <Detail
                  icon={
                    <UserRound
                      size={15}
                    />
                  }
                  label="Contact Person"
                  value={
                    selectedRecord.contactPerson
                  }
                />

                <Detail
                  label="Relationship Type"
                  value={
                    selectedRecord.relationshipType
                  }
                />

                <Detail
                  icon={
                    <FileText
                      size={15}
                    />
                  }
                  label="Reference"
                  value={
                    selectedRecord.reference ||
                    "-"
                  }
                />

                <Detail
                  icon={
                    <BadgeIndianRupee
                      size={15}
                    />
                  }
                  label="Linked Value"
                  value={
                    selectedRecord.amount >
                    0
                      ? formatCurrency(
                          selectedRecord.amount
                        )
                      : "-"
                  }
                />

                <Detail
                  label="Recorded By"
                  value={
                    selectedRecord.createdBy
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedRecord.status
                  }
                />

                <Detail
                  label="Description"
                  value={
                    selectedRecord.description
                  }
                  full
                />
              </div>

              <div className="relationship-history-info-box">
                <RefreshCcw
                  size={18}
                />

                <div>
                  <strong>
                    Consolidated History
                  </strong>

                  <p>
                    This page does not
                    replace transaction
                    modules. It provides
                    one combined timeline
                    of CRM, Sales,
                    Purchase and related
                    relationship events.
                  </p>
                </div>
              </div>
            </div>

            <div className="relationship-history-modal-footer">
              <button
                type="button"
                className="relationship-history-close-button"
                onClick={() =>
                  setSelectedRecord(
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

function getEventIcon(type) {
  if (type === "Call") {
    return <Phone size={16} />;
  }

  if (
    type === "Follow-up" ||
    type === "Enquiry"
  ) {
    return (
      <MessageCircle
        size={16}
      />
    );
  }

  if (type === "Meeting") {
    return (
      <UserRound size={16} />
    );
  }

  if (type === "Quotation") {
    return (
      <FileText size={16} />
    );
  }

  if (
    type === "Sales Order" ||
    type === "Purchase Order"
  ) {
    return (
      <ClipboardList
        size={16}
      />
    );
  }

  if (type === "Invoice") {
    return (
      <FileText size={16} />
    );
  }

  if (type === "Payment") {
    return (
      <BadgeIndianRupee
        size={16}
      />
    );
  }

  if (type === "Transport") {
    return <Truck size={16} />;
  }

  if (type === "Return") {
    return (
      <RefreshCcw
        size={16}
      />
    );
  }

  return (
    <PackageCheck size={16} />
  );
}

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`relationship-history-summary-card ${type}`}
    >
      <div className="relationship-history-summary-icon">
        {icon}
      </div>

      <div>
        <p>{label}</p>
        <h3>{value}</h3>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function ModuleBadge({
  value,
}) {
  return (
    <span
      className={`relationship-history-module ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function HistoryStatus({
  value,
}) {
  return (
    <span
      className={`relationship-history-status ${value
        .toLowerCase()
        .replaceAll(
          " ",
          "-"
        )}`}
    >
      {value}
    </span>
  );
}

function Detail({
  icon,
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={`relationship-history-detail ${
        full ? "full" : ""
      }`}
    >
      <div className="relationship-history-detail-label">
        {icon}
        <span>{label}</span>
      </div>

      <strong>{value}</strong>
    </div>
  );
}

export default RelationshipHistoryPage;