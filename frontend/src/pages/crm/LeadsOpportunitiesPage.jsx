import {
  useMemo,
  useState,
} from "react";

import {
  BadgeIndianRupee,
  CalendarClock,
  CheckCircle2,
  CircleAlert,
  Eye,
  Plus,
  Search,
  Target,
  TrendingUp,
  UserRound,
  X,
} from "lucide-react";

import "../../styles/crm/LeadsOpportunitiesPage.css";

const initialLeads = [
  {
    id: "LEAD-2026-001",
    company: "Nova Plastics",
    contactPerson: "Rakesh Mehta",
    phone: "+91 98250 44004",
    email: "rakesh@novaplastics.com",
    requirement: "PP Rod 80 mm",
    expectedQty: 2000,
    unit: "KG",
    estimatedValue: 450000,
    stage: "Quotation",
    probability: 65,
    priority: "High",
    source: "Direct Enquiry",
    assignedTo: "Sales Team",
    createdDate: "18 Aug 2026",
    expectedClose: "30 Aug 2026",
    nextFollowUp: "21 Aug 2026",
    quotationRef: "QT-2026-105",
    lostReason: "",
    notes:
      "Customer requested revised delivery timeline.",
  },
  {
    id: "LEAD-2026-002",
    company: "Kaveri Engineering",
    contactPerson: "Nirav Shah",
    phone: "+91 98250 66006",
    email: "nirav@kaveriengineering.com",
    requirement: "HDPE Sheet 20 mm",
    expectedQty: 3200,
    unit: "KG",
    estimatedValue: 680000,
    stage: "Negotiation",
    probability: 75,
    priority: "High",
    source: "Existing Contact",
    assignedTo: "Sales Team",
    createdDate: "15 Aug 2026",
    expectedClose: "27 Aug 2026",
    nextFollowUp: "22 Aug 2026",
    quotationRef: "QT-2026-101",
    lostReason: "",
    notes:
      "Commercial negotiation in progress.",
  },
  {
    id: "LEAD-2026-003",
    company: "Zenith Process Systems",
    contactPerson: "Amit Trivedi",
    phone: "+91 98250 77007",
    email: "amit@zenithprocess.com",
    requirement: "Nylon Rod 50 mm",
    expectedQty: 1200,
    unit: "KG",
    estimatedValue: 285000,
    stage: "Requirement Received",
    probability: 40,
    priority: "Medium",
    source: "Referral",
    assignedTo: "Sales Team",
    createdDate: "20 Aug 2026",
    expectedClose: "10 Sep 2026",
    nextFollowUp: "23 Aug 2026",
    quotationRef: "",
    lostReason: "",
    notes:
      "Technical requirement received. Price yet to be discussed.",
  },
  {
    id: "LEAD-2026-004",
    company: "Orbit Engineering",
    contactPerson: "Harsh Patel",
    phone: "+91 98250 88008",
    email: "harsh@orbitengineering.com",
    requirement: "PP Sheet 15 mm",
    expectedQty: 1500,
    unit: "KG",
    estimatedValue: 325000,
    stage: "Contacted",
    probability: 25,
    priority: "Medium",
    source: "Website",
    assignedTo: "Sales Team",
    createdDate: "19 Aug 2026",
    expectedClose: "12 Sep 2026",
    nextFollowUp: "25 Aug 2026",
    quotationRef: "",
    lostReason: "",
    notes:
      "Initial discussion completed.",
  },
  {
    id: "LEAD-2026-005",
    company: "Prime Flow Industries",
    contactPerson: "Dhruv Shah",
    phone: "+91 98250 99009",
    email: "dhruv@primeflow.com",
    requirement: "Teflon Rod 40 mm",
    expectedQty: 600,
    unit: "KG",
    estimatedValue: 390000,
    stage: "Won",
    probability: 100,
    priority: "High",
    source: "Existing Customer Referral",
    assignedTo: "Sales Team",
    createdDate: "05 Aug 2026",
    expectedClose: "17 Aug 2026",
    nextFollowUp: "-",
    quotationRef: "QT-2026-091",
    lostReason: "",
    notes:
      "Converted successfully to sales order.",
  },
  {
    id: "LEAD-2026-006",
    company: "Metro Industrial Works",
    contactPerson: "Jatin Desai",
    phone: "+91 98250 11110",
    email: "jatin@metroworks.com",
    requirement: "UHMW Rod 60 mm",
    expectedQty: 900,
    unit: "KG",
    estimatedValue: 310000,
    stage: "Lost",
    probability: 0,
    priority: "Low",
    source: "Cold Outreach",
    assignedTo: "Sales Team",
    createdDate: "01 Aug 2026",
    expectedClose: "16 Aug 2026",
    nextFollowUp: "-",
    quotationRef: "QT-2026-083",
    lostReason: "Price not accepted",
    notes:
      "Customer selected another supplier due to lower commercial offer.",
  },
];

const stageOptions = [
  "New Lead",
  "Contacted",
  "Requirement Received",
  "Quotation",
  "Negotiation",
  "Won",
  "Lost",
];

const priorityOptions = [
  "Low",
  "Medium",
  "High",
];

const sourceOptions = [
  "Direct Enquiry",
  "Website",
  "Referral",
  "Existing Contact",
  "Existing Customer Referral",
  "Cold Outreach",
  "Exhibition",
  "Social Media",
  "Marketplace",
  "Other",
];

const emptyLeadForm = {
  company: "",
  contactPerson: "",
  phone: "",
  email: "",
  requirement: "",
  expectedQty: "",
  unit: "KG",
  estimatedValue: "",
  stage: "New Lead",
  probability: "10",
  priority: "Medium",
  source: "Direct Enquiry",
  assignedTo: "Sales Team",
  expectedClose: "",
  nextFollowUp: "",
  quotationRef: "",
  notes: "",
};

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function LeadsOpportunitiesPage() {
  const [leads, setLeads] =
    useState(initialLeads);

  const [search, setSearch] =
    useState("");

  const [stageFilter, setStageFilter] =
    useState("All");

  const [priorityFilter, setPriorityFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedLead, setSelectedLead] =
    useState(null);

  const [form, setForm] =
    useState(emptyLeadForm);

  const summary = useMemo(() => {
    const total = leads.length;

    const open = leads.filter(
      (item) =>
        item.stage !== "Won" &&
        item.stage !== "Lost"
    );

    const won = leads.filter(
      (item) => item.stage === "Won"
    );

    const lost = leads.filter(
      (item) => item.stage === "Lost"
    );

    const pipelineValue =
      open.reduce(
        (totalValue, item) =>
          totalValue + item.estimatedValue,
        0
      );

    const weightedPipeline =
      open.reduce(
        (totalValue, item) =>
          totalValue +
          (item.estimatedValue *
            item.probability) /
            100,
        0
      );

    return {
      total,
      open: open.length,
      won: won.length,
      lost: lost.length,
      pipelineValue,
      weightedPipeline,
    };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return leads.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.id,
          item.company,
          item.contactPerson,
          item.phone,
          item.email,
          item.requirement,
          item.stage,
          item.priority,
          item.source,
          item.assignedTo,
          item.quotationRef,
          item.notes,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesStage =
        stageFilter === "All" ||
        item.stage === stageFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        item.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStage &&
        matchesPriority
      );
    });
  }, [
    leads,
    search,
    stageFilter,
    priorityFilter,
  ]);

  const updateForm = (
    field,
    value
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleCreateLead = () => {
    if (!form.company.trim()) {
      alert(
        "Please enter company name."
      );
      return;
    }

    if (!form.requirement.trim()) {
      alert(
        "Please enter requirement."
      );
      return;
    }

    const expectedQty =
      Number(form.expectedQty) || 0;

    const estimatedValue =
      Number(form.estimatedValue) || 0;

    const probability =
      Number(form.probability) || 0;

    if (expectedQty <= 0) {
      alert(
        "Please enter valid expected quantity."
      );
      return;
    }

    if (estimatedValue <= 0) {
      alert(
        "Please enter valid estimated value."
      );
      return;
    }

    if (
      probability < 0 ||
      probability > 100
    ) {
      alert(
        "Probability must be between 0 and 100."
      );
      return;
    }

    const newLead = {
      id: `LEAD-${Date.now()}`,
      company:
        form.company.trim(),
      contactPerson:
        form.contactPerson.trim() ||
        "-",
      phone:
        form.phone.trim() ||
        "-",
      email:
        form.email.trim() ||
        "-",
      requirement:
        form.requirement.trim(),
      expectedQty,
      unit: form.unit,
      estimatedValue,
      stage: form.stage,
      probability,
      priority:
        form.priority,
      source:
        form.source,
      assignedTo:
        form.assignedTo.trim() ||
        "Sales Team",
      createdDate:
        new Date().toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        ),
      expectedClose:
        form.expectedClose || "-",
      nextFollowUp:
        form.nextFollowUp || "-",
      quotationRef:
        form.quotationRef.trim(),
      lostReason: "",
      notes:
        form.notes.trim(),
    };

    setLeads((current) => [
      newLead,
      ...current,
    ]);

    setForm(emptyLeadForm);
    setModalOpen(false);
  };

  return (
    <div className="leads-opportunities-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="leads-opportunities-header">
        <div>
          <p className="leads-opportunities-eyebrow">
            CRM
          </p>

          <h1>
            Leads & Opportunities
          </h1>

          <p>
            Track potential business from
            first enquiry through requirement,
            quotation, negotiation and final
            conversion or loss.
          </p>
        </div>

        <button
          type="button"
          className="leads-opportunities-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Add Lead
        </button>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="leads-opportunities-summary-grid">
        <SummaryCard
          icon={<Target size={20} />}
          label="Total Leads"
          value={summary.total}
          detail="All opportunities"
          type="total"
        />

        <SummaryCard
          icon={<TrendingUp size={20} />}
          label="Open Opportunities"
          value={summary.open}
          detail="Currently in pipeline"
          type="open"
        />

        <SummaryCard
          icon={
            <BadgeIndianRupee
              size={20}
            />
          }
          label="Pipeline Value"
          value={formatCurrency(
            summary.pipelineValue
          )}
          detail="Estimated open value"
          type="pipeline"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Won"
          value={summary.won}
          detail="Converted opportunities"
          type="won"
        />

        <SummaryCard
          icon={
            <CircleAlert
              size={20}
            />
          }
          label="Lost"
          value={summary.lost}
          detail="Closed without conversion"
          type="lost"
        />
      </section>

      {/* ========================================
          WEIGHTED PIPELINE
          ======================================== */}

      <section className="leads-opportunities-pipeline-card">
        <div>
          <span>
            Weighted Pipeline Value
          </span>

          <strong>
            {formatCurrency(
              summary.weightedPipeline
            )}
          </strong>

          <p>
            Opportunity value adjusted
            according to current conversion
            probability.
          </p>
        </div>

        <TrendingUp size={27} />
      </section>

      {/* ========================================
          TABLE PANEL
          ======================================== */}

      <section className="leads-opportunities-panel">
        <div className="leads-opportunities-panel-header">
          <div>
            <h2>
              Opportunity Pipeline
            </h2>

            <p>
              Track enquiries, expected
              business and conversion stages.
            </p>
          </div>

          <span>
            {filteredLeads.length}{" "}
            Records
          </span>
        </div>

        <div className="leads-opportunities-toolbar">
          <div className="leads-opportunities-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search lead, company, contact, requirement, quotation..."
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

            {stageOptions.map(
              (stage) => (
                <option
                  key={stage}
                  value={stage}
                >
                  {stage}
                </option>
              )
            )}
          </select>

          <select
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Priority
            </option>

            {priorityOptions.map(
              (priority) => (
                <option
                  key={priority}
                  value={priority}
                >
                  {priority}
                </option>
              )
            )}
          </select>
        </div>

        <div className="leads-opportunities-table-wrapper">
          <table className="leads-opportunities-table">
            <thead>
              <tr>
                <th>Lead ID</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Requirement</th>
                <th>Expected Qty</th>
                <th>Estimated Value</th>
                <th>Stage</th>
                <th>Probability</th>
                <th>Priority</th>
                <th>Source</th>
                <th>Assigned To</th>
                <th>Created</th>
                <th>Expected Close</th>
                <th>Next Follow-up</th>
                <th>Quotation Ref.</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {item.company}
                    </td>

                    <td>
                      {item.contactPerson}
                    </td>

                    <td>
                      {item.requirement}
                    </td>

                    <td>
                      {item.expectedQty}{" "}
                      {item.unit}
                    </td>

                    <td>
                      {formatCurrency(
                        item.estimatedValue
                      )}
                    </td>

                    <td>
                      <StageBadge
                        value={
                          item.stage
                        }
                      />
                    </td>

                    <td>
                      <Probability
                        value={
                          item.probability
                        }
                      />
                    </td>

                    <td>
                      <PriorityBadge
                        value={
                          item.priority
                        }
                      />
                    </td>

                    <td>
                      {item.source}
                    </td>

                    <td>
                      {item.assignedTo}
                    </td>

                    <td>
                      {item.createdDate}
                    </td>

                    <td>
                      {item.expectedClose}
                    </td>

                    <td>
                      {item.nextFollowUp}
                    </td>

                    <td>
                      {item.quotationRef ||
                        "-"}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="leads-opportunities-view-button"
                        onClick={() =>
                          setSelectedLead(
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

              {filteredLeads.length ===
                0 && (
                <tr>
                  <td
                    colSpan="16"
                    className="leads-opportunities-empty"
                  >
                    No leads or
                    opportunities match
                    your current search
                    or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          CREATE MODAL
          ======================================== */}

      {modalOpen && (
        <div
          className="leads-opportunities-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="leads-opportunities-modal">
            <div className="leads-opportunities-modal-header">
              <div>
                <p>
                  CRM OPPORTUNITY
                </p>

                <h2>
                  Add Lead
                </h2>

                <span>
                  Register a potential
                  business requirement.
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="leads-opportunities-modal-body">
              <div className="leads-opportunities-form-grid">
                <FormField label="Company *">
                  <input
                    type="text"
                    value={
                      form.company
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "company",
                        event.target.value
                      )
                    }
                    placeholder="Company name"
                  />
                </FormField>

                <FormField label="Contact Person">
                  <input
                    type="text"
                    value={
                      form.contactPerson
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "contactPerson",
                        event.target.value
                      )
                    }
                    placeholder="Primary contact"
                  />
                </FormField>

                <FormField label="Phone">
                  <input
                    type="text"
                    value={
                      form.phone
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "phone",
                        event.target.value
                      )
                    }
                    placeholder="+91..."
                  />
                </FormField>

                <FormField label="Email">
                  <input
                    type="email"
                    value={
                      form.email
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "email",
                        event.target.value
                      )
                    }
                    placeholder="contact@company.com"
                  />
                </FormField>

                <FormField
                  label="Requirement *"
                  full
                >
                  <input
                    type="text"
                    value={
                      form.requirement
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "requirement",
                        event.target.value
                      )
                    }
                    placeholder="Product, material, size, specification..."
                  />
                </FormField>

                <FormField label="Expected Quantity *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.expectedQty
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "expectedQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Unit">
                  <select
                    value={form.unit}
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "unit",
                        event.target.value
                      )
                    }
                  >
                    <option value="KG">
                      KG
                    </option>

                    <option value="PCS">
                      PCS
                    </option>

                    <option value="MTR">
                      MTR
                    </option>

                    <option value="SQM">
                      SQM
                    </option>

                    <option value="LOT">
                      LOT
                    </option>
                  </select>
                </FormField>

                <FormField label="Estimated Value *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.estimatedValue
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "estimatedValue",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Stage">
                  <select
                    value={
                      form.stage
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "stage",
                        event.target.value
                      )
                    }
                  >
                    {stageOptions.map(
                      (stage) => (
                        <option
                          key={stage}
                          value={stage}
                        >
                          {stage}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Probability %">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={
                      form.probability
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "probability",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Priority">
                  <select
                    value={
                      form.priority
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "priority",
                        event.target.value
                      )
                    }
                  >
                    {priorityOptions.map(
                      (priority) => (
                        <option
                          key={priority}
                          value={priority}
                        >
                          {priority}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Lead Source">
                  <select
                    value={
                      form.source
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "source",
                        event.target.value
                      )
                    }
                  >
                    {sourceOptions.map(
                      (source) => (
                        <option
                          key={source}
                          value={source}
                        >
                          {source}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Assigned To">
                  <input
                    type="text"
                    value={
                      form.assignedTo
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "assignedTo",
                        event.target.value
                      )
                    }
                    placeholder="Sales person or team"
                  />
                </FormField>

                <FormField label="Expected Close">
                  <input
                    type="date"
                    value={
                      form.expectedClose
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "expectedClose",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Next Follow-up">
                  <input
                    type="date"
                    value={
                      form.nextFollowUp
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "nextFollowUp",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Quotation Reference">
                  <input
                    type="text"
                    value={
                      form.quotationRef
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "quotationRef",
                        event.target.value
                      )
                    }
                    placeholder="QT-2026-..."
                  />
                </FormField>

                <FormField
                  label="Notes"
                  full
                >
                  <textarea
                    value={
                      form.notes
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "notes",
                        event.target.value
                      )
                    }
                    placeholder="Requirement details, commercial discussion, technical notes..."
                  />
                </FormField>
              </div>
            </div>

            <div className="leads-opportunities-modal-footer">
              <button
                type="button"
                className="leads-opportunities-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="leads-opportunities-save-button"
                onClick={
                  handleCreateLead
                }
              >
                <Plus size={15} />
                Add Lead
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          VIEW MODAL
          ======================================== */}

      {selectedLead && (
        <div
          className="leads-opportunities-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedLead(null);
            }
          }}
        >
          <div className="leads-opportunities-modal">
            <div className="leads-opportunities-modal-header">
              <div>
                <p>
                  OPPORTUNITY DETAILS
                </p>

                <h2>
                  {selectedLead.id}
                </h2>

                <span>
                  {
                    selectedLead.company
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedLead(null)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="leads-opportunities-modal-body">
              <div className="leads-opportunities-profile">
                <div className="leads-opportunities-profile-icon">
                  <Target size={23} />
                </div>

                <div>
                  <h3>
                    {
                      selectedLead.company
                    }
                  </h3>

                  <p>
                    {
                      selectedLead.requirement
                    }
                  </p>

                  <div className="leads-opportunities-profile-badges">
                    <StageBadge
                      value={
                        selectedLead.stage
                      }
                    />

                    <PriorityBadge
                      value={
                        selectedLead.priority
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="leads-opportunities-detail-grid">
                <Detail
                  icon={
                    <UserRound
                      size={15}
                    />
                  }
                  label="Contact Person"
                  value={
                    selectedLead.contactPerson
                  }
                />

                <Detail
                  label="Phone"
                  value={
                    selectedLead.phone
                  }
                />

                <Detail
                  label="Email"
                  value={
                    selectedLead.email
                  }
                />

                <Detail
                  label="Lead Source"
                  value={
                    selectedLead.source
                  }
                />

                <Detail
                  label="Expected Quantity"
                  value={`${selectedLead.expectedQty} ${selectedLead.unit}`}
                />

                <Detail
                  label="Estimated Value"
                  value={formatCurrency(
                    selectedLead.estimatedValue
                  )}
                />

                <Detail
                  label="Probability"
                  value={`${selectedLead.probability}%`}
                />

                <Detail
                  label="Assigned To"
                  value={
                    selectedLead.assignedTo
                  }
                />

                <Detail
                  label="Created Date"
                  value={
                    selectedLead.createdDate
                  }
                />

                <Detail
                  icon={
                    <CalendarClock
                      size={15}
                    />
                  }
                  label="Expected Close"
                  value={
                    selectedLead.expectedClose
                  }
                />

                <Detail
                  label="Next Follow-up"
                  value={
                    selectedLead.nextFollowUp
                  }
                />

                <Detail
                  label="Quotation Reference"
                  value={
                    selectedLead.quotationRef ||
                    "-"
                  }
                />

                {selectedLead.stage ===
                  "Lost" && (
                  <Detail
                    label="Lost Reason"
                    value={
                      selectedLead.lostReason ||
                      "-"
                    }
                    full
                  />
                )}

                <Detail
                  label="Notes"
                  value={
                    selectedLead.notes ||
                    "-"
                  }
                  full
                />
              </div>

              <div className="leads-opportunities-connection-note">
                <TrendingUp
                  size={18}
                />

                <div>
                  <strong>
                    ERP Connection
                  </strong>

                  <p>
                    CRM tracks the
                    opportunity until
                    conversion. The actual
                    quotation belongs in
                    Sales → Quotations,
                    and the confirmed
                    transaction belongs in
                    Sales Orders.
                  </p>
                </div>
              </div>
            </div>

            <div className="leads-opportunities-modal-footer">
              <button
                type="button"
                className="leads-opportunities-cancel-button"
                onClick={() =>
                  setSelectedLead(null)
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

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`leads-opportunities-summary-card ${type}`}
    >
      <div className="leads-opportunities-summary-icon">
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

function StageBadge({
  value,
}) {
  return (
    <span
      className={`leads-opportunities-stage ${value
        .toLowerCase()
        .replaceAll(" ", "-")}`}
    >
      {value}
    </span>
  );
}

function PriorityBadge({
  value,
}) {
  return (
    <span
      className={`leads-opportunities-priority ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function Probability({
  value,
}) {
  return (
    <div className="leads-opportunities-probability">
      <strong>
        {value}%
      </strong>

      <div>
        <span
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
  full = false,
}) {
  return (
    <label
      className={`leads-opportunities-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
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
      className={`leads-opportunities-detail ${
        full ? "full" : ""
      }`}
    >
      <div className="leads-opportunities-detail-label">
        {icon}
        <span>{label}</span>
      </div>

      <strong>{value}</strong>
    </div>
  );
}

export default LeadsOpportunitiesPage;