import {
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertTriangle,
  Building2,
  CalendarClock,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  ContactRound,
  Plus,
  Search,
  Target,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";

import "../../styles/crm/CRMOverviewPage.css";

const contactsData = [
  {
    id: "CRM-C-001",
    company: "Apex Engineering",
    category: "Customer",
    contactPerson: "Rahul Shah",
    phone: "+91 98250 11001",
    email: "rahul@apexengineering.com",
    city: "Vadodara",
    relationshipStatus: "Active",
    lastInteraction: "20 Aug 2026",
  },
  {
    id: "CRM-C-002",
    company: "Reliance Polymers",
    category: "Raw Material Supplier",
    contactPerson: "Mehul Desai",
    phone: "+91 98250 22002",
    email: "mehul@reliancepolymers.com",
    city: "Ahmedabad",
    relationshipStatus: "Active",
    lastInteraction: "20 Aug 2026",
  },
  {
    id: "CRM-C-003",
    company: "Shree Logistics",
    category: "Transporter",
    contactPerson: "Kunal Patel",
    phone: "+91 98250 33003",
    email: "kunal@shreelogistics.com",
    city: "Vadodara",
    relationshipStatus: "Active",
    lastInteraction: "19 Aug 2026",
  },
  {
    id: "CRM-C-004",
    company: "Nova Plastics",
    category: "Prospect",
    contactPerson: "Rakesh Mehta",
    phone: "+91 98250 44004",
    email: "rakesh@novaplastics.com",
    city: "Surat",
    relationshipStatus: "Potential",
    lastInteraction: "18 Aug 2026",
  },
  {
    id: "CRM-C-005",
    company: "Prime Industrial Services",
    category: "Service Provider",
    contactPerson: "Ankit Joshi",
    phone: "+91 98250 55005",
    email: "ankit@primeindustrial.com",
    city: "Anand",
    relationshipStatus: "Active",
    lastInteraction: "16 Aug 2026",
  },
  {
    id: "CRM-C-006",
    company: "Kaveri Engineering",
    category: "Prospect",
    contactPerson: "Nirav Shah",
    phone: "+91 98250 66006",
    email: "nirav@kaveriengineering.com",
    city: "Rajkot",
    relationshipStatus: "Inactive",
    lastInteraction: "28 Jul 2026",
  },
];

const opportunitiesData = [
  {
    id: "OPP-2026-001",
    company: "Nova Plastics",
    requirement: "PP Rod 80 mm",
    value: 450000,
    stage: "Quotation",
    probability: 65,
    priority: "High",
    nextFollowUp: "21 Aug 2026",
    owner: "Sales Team",
  },
  {
    id: "OPP-2026-002",
    company: "Kaveri Engineering",
    requirement: "HDPE Sheet 20 mm",
    value: 680000,
    stage: "Negotiation",
    probability: 75,
    priority: "High",
    nextFollowUp: "22 Aug 2026",
    owner: "Sales Team",
  },
  {
    id: "OPP-2026-003",
    company: "Zenith Process Systems",
    requirement: "Nylon Rod 50 mm",
    value: 285000,
    stage: "Requirement Received",
    probability: 40,
    priority: "Medium",
    nextFollowUp: "23 Aug 2026",
    owner: "Sales Team",
  },
  {
    id: "OPP-2026-004",
    company: "Orbit Engineering",
    requirement: "PP Sheet 15 mm",
    value: 325000,
    stage: "Contacted",
    probability: 25,
    priority: "Medium",
    nextFollowUp: "25 Aug 2026",
    owner: "Sales Team",
  },
];

const followUpsData = [
  {
    id: "FU-2026-001",
    company: "Nova Plastics",
    activity: "Quotation Follow-up",
    due: "20 Aug 2026",
    time: "11:30 AM",
    status: "Due Today",
    priority: "High",
  },
  {
    id: "FU-2026-002",
    company: "Kaveri Engineering",
    activity: "Negotiation Call",
    due: "19 Aug 2026",
    time: "04:00 PM",
    status: "Overdue",
    priority: "High",
  },
  {
    id: "FU-2026-003",
    company: "Shree Logistics",
    activity: "Transport Rate Review",
    due: "20 Aug 2026",
    time: "03:15 PM",
    status: "Due Today",
    priority: "Medium",
  },
  {
    id: "FU-2026-004",
    company: "Prime Industrial Services",
    activity: "Maintenance Contract Discussion",
    due: "22 Aug 2026",
    time: "12:00 PM",
    status: "Upcoming",
    priority: "Low",
  },
];

const recentActivityData = [
  {
    id: "ACT-001",
    type: "Lead",
    title: "New enquiry received",
    company: "Zenith Process Systems",
    detail: "Requirement for Nylon Rod 50 mm",
    time: "25 min ago",
  },
  {
    id: "ACT-002",
    type: "Follow-up",
    title: "Quotation discussed",
    company: "Nova Plastics",
    detail: "Customer requested revised delivery timeline",
    time: "1 hr ago",
  },
  {
    id: "ACT-003",
    type: "Contact",
    title: "New business contact added",
    company: "Shree Logistics",
    detail: "Transport coordinator contact updated",
    time: "2 hrs ago",
  },
  {
    id: "ACT-004",
    type: "Opportunity",
    title: "Opportunity moved to negotiation",
    company: "Kaveri Engineering",
    detail: "HDPE Sheet 20 mm opportunity",
    time: "3 hrs ago",
  },
];

const emptyContactForm = {
  company: "",
  category: "Prospect",
  contactPerson: "",
  phone: "",
  email: "",
  city: "",
};

const emptyLeadForm = {
  company: "",
  contactPerson: "",
  requirement: "",
  estimatedValue: "",
  priority: "Medium",
  stage: "New Lead",
  nextFollowUp: "",
};

const emptyFollowUpForm = {
  company: "",
  activity: "",
  dueDate: "",
  time: "",
  priority: "Medium",
  remarks: "",
};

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

function CRMOverviewPage() {
  const [contacts, setContacts] =
    useState(contactsData);

  const [
    opportunities,
    setOpportunities,
  ] = useState(
    opportunitiesData
  );

  const [
    followUps,
    setFollowUps,
  ] = useState(
    followUpsData
  );

  const [search, setSearch] =
    useState("");

  const [
    activeModal,
    setActiveModal,
  ] = useState(null);

  const [
    contactForm,
    setContactForm,
  ] = useState(
    emptyContactForm
  );

  const [
    leadForm,
    setLeadForm,
  ] = useState(
    emptyLeadForm
  );

  const [
    followUpForm,
    setFollowUpForm,
  ] = useState(
    emptyFollowUpForm
  );

  const summary =
    useMemo(() => {
      const activeLeads =
        opportunities.filter(
          (item) =>
            item.stage !== "Won" &&
            item.stage !== "Lost"
        ).length;

      const pipelineValue =
        opportunities.reduce(
          (total, item) =>
            total + item.value,
          0
        );

      const dueToday =
        followUps.filter(
          (item) =>
            item.status ===
            "Due Today"
        ).length;

      const overdue =
        followUps.filter(
          (item) =>
            item.status ===
            "Overdue"
        ).length;

      return {
        totalContacts:
          contacts.length,
        activeLeads,
        pipelineValue,
        dueToday,
        overdue,
      };
    }, [
      contacts,
      opportunities,
      followUps,
    ]);

  const categoryBreakdown =
    useMemo(() => {
      const map = {};

      contacts.forEach(
        (contact) => {
          map[contact.category] =
            (map[
              contact.category
            ] || 0) + 1;
        }
      );

      return Object.entries(
        map
      )
        .map(
          ([
            category,
            count,
          ]) => ({
            category,
            count,
          })
        )
        .sort(
          (a, b) =>
            b.count -
            a.count
        );
    }, [contacts]);

  const filteredOpportunities =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      if (!query) {
        return opportunities;
      }

      return opportunities.filter(
        (item) =>
          [
            item.company,
            item.requirement,
            item.stage,
            item.priority,
            item.owner,
          ].some((value) =>
            String(value)
              .toLowerCase()
              .includes(query)
          )
      );
    }, [
      opportunities,
      search,
    ]);

  const updateContactForm = (
    field,
    value
  ) => {
    setContactForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const updateLeadForm = (
    field,
    value
  ) => {
    setLeadForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const updateFollowUpForm = (
    field,
    value
  ) => {
    setFollowUpForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const closeModal = () => {
    setActiveModal(null);

    setContactForm(
      emptyContactForm
    );

    setLeadForm(
      emptyLeadForm
    );

    setFollowUpForm(
      emptyFollowUpForm
    );
  };

  const handleAddContact = () => {
    if (
      !contactForm.company.trim()
    ) {
      alert(
        "Please enter company or contact name."
      );
      return;
    }

    const newContact = {
      id: `CRM-C-${Date.now()}`,
      company:
        contactForm.company.trim(),
      category:
        contactForm.category,
      contactPerson:
        contactForm.contactPerson.trim() ||
        "-",
      phone:
        contactForm.phone.trim() ||
        "-",
      email:
        contactForm.email.trim() ||
        "-",
      city:
        contactForm.city.trim() ||
        "-",
      relationshipStatus:
        "Active",
      lastInteraction:
        "Just now",
    };

    setContacts(
      (current) => [
        newContact,
        ...current,
      ]
    );

    closeModal();
  };

  const handleAddLead = () => {
    if (
      !leadForm.company.trim()
    ) {
      alert(
        "Please enter company name."
      );
      return;
    }

    if (
      !leadForm.requirement.trim()
    ) {
      alert(
        "Please enter requirement."
      );
      return;
    }

    const estimatedValue =
      Number(
        leadForm.estimatedValue
      ) || 0;

    if (
      estimatedValue <= 0
    ) {
      alert(
        "Please enter valid estimated opportunity value."
      );
      return;
    }

    const newOpportunity = {
      id: `OPP-${Date.now()}`,
      company:
        leadForm.company.trim(),
      requirement:
        leadForm.requirement.trim(),
      value:
        estimatedValue,
      stage:
        leadForm.stage,
      probability: 20,
      priority:
        leadForm.priority,
      nextFollowUp:
        leadForm.nextFollowUp ||
        "-",
      owner:
        "Sales Team",
      contactPerson:
        leadForm.contactPerson.trim() ||
        "-",
    };

    setOpportunities(
      (current) => [
        newOpportunity,
        ...current,
      ]
    );

    closeModal();
  };

  const handleAddFollowUp =
    () => {
      if (
        !followUpForm.company.trim()
      ) {
        alert(
          "Please enter company."
        );
        return;
      }

      if (
        !followUpForm.activity.trim()
      ) {
        alert(
          "Please enter follow-up activity."
        );
        return;
      }

      const newFollowUp = {
        id: `FU-${Date.now()}`,
        company:
          followUpForm.company.trim(),
        activity:
          followUpForm.activity.trim(),
        due:
          followUpForm.dueDate ||
          "-",
        time:
          followUpForm.time ||
          "-",
        status:
          "Upcoming",
        priority:
          followUpForm.priority,
        remarks:
          followUpForm.remarks.trim(),
      };

      setFollowUps(
        (current) => [
          newFollowUp,
          ...current,
        ]
      );

      closeModal();
    };

  return (
    <div className="crm-overview-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="crm-overview-header">
        <div>
          <p className="crm-overview-eyebrow">
            External Relationship Management
          </p>

          <h1>
            CRM Overview
          </h1>

          <p>
            Monitor external business
            relationships, prospects,
            customers, suppliers,
            transporters, service
            providers, opportunities and
            follow-up activity from one
            place.
          </p>
        </div>

        <div className="crm-overview-header-actions">
          <button
            type="button"
            className="crm-overview-secondary-button"
            onClick={() =>
              setActiveModal(
                "contact"
              )
            }
          >
            <ContactRound
              size={16}
            />
            Add Contact
          </button>

          <button
            type="button"
            className="crm-overview-primary-button"
            onClick={() =>
              setActiveModal(
                "lead"
              )
            }
          >
            <UserPlus
              size={16}
            />
            Add Lead
          </button>
        </div>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="crm-overview-summary-grid">
        <SummaryCard
          icon={
            <Users size={20} />
          }
          label="Business Contacts"
          value={
            summary.totalContacts
          }
          detail="External relationships"
          type="contacts"
        />

        <SummaryCard
          icon={
            <Target size={20} />
          }
          label="Active Leads"
          value={
            summary.activeLeads
          }
          detail="Open opportunities"
          type="leads"
        />

        <SummaryCard
          icon={
            <CircleDollarSign
              size={20}
            />
          }
          label="Pipeline Value"
          value={formatCurrency(
            summary.pipelineValue
          )}
          detail="Estimated future business"
          type="pipeline"
        />

        <SummaryCard
          icon={
            <CalendarClock
              size={20}
            />
          }
          label="Due Today"
          value={
            summary.dueToday
          }
          detail="Follow-ups scheduled"
          type="today"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Overdue"
          value={
            summary.overdue
          }
          detail="Follow-ups requiring attention"
          type="overdue"
        />
      </section>

      {/* ========================================
          MAIN GRID
          ======================================== */}

      <section className="crm-overview-main-grid">
        {/* OPPORTUNITIES */}

        <div className="crm-overview-panel crm-overview-opportunities-panel">
          <div className="crm-overview-panel-header">
            <div>
              <h2>
                Opportunities
              </h2>

              <p>
                Potential business
                currently in progress.
              </p>
            </div>

            <span>
              {
                opportunities.length
              }{" "}
              Open
            </span>
          </div>

          <div className="crm-overview-opportunity-toolbar">
            <div className="crm-overview-search">
              <Search size={15} />

              <input
                type="text"
                value={search}
                onChange={(
                  event
                ) =>
                  setSearch(
                    event.target
                      .value
                  )
                }
                placeholder="Search opportunities..."
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveModal(
                  "lead"
                )
              }
            >
              <Plus size={14} />
              Add Opportunity
            </button>
          </div>

          <div className="crm-overview-opportunity-list">
            {filteredOpportunities.map(
              (item) => (
                <div
                  key={item.id}
                  className="crm-overview-opportunity-card"
                >
                  <div className="crm-overview-opportunity-top">
                    <div>
                      <span className="crm-overview-opportunity-id">
                        {item.id}
                      </span>

                      <h3>
                        {
                          item.company
                        }
                      </h3>

                      <p>
                        {
                          item.requirement
                        }
                      </p>
                    </div>

                    <PriorityBadge
                      value={
                        item.priority
                      }
                    />
                  </div>

                  <div className="crm-overview-opportunity-details">
                    <DetailItem
                      label="Value"
                      value={formatCurrency(
                        item.value
                      )}
                    />

                    <DetailItem
                      label="Stage"
                      value={
                        item.stage
                      }
                    />

                    <DetailItem
                      label="Probability"
                      value={`${item.probability}%`}
                    />

                    <DetailItem
                      label="Next Follow-up"
                      value={
                        item.nextFollowUp
                      }
                    />
                  </div>

                  <div className="crm-overview-probability-bar">
                    <span
                      style={{
                        width: `${item.probability}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="crm-overview-side-column">
          {/* FOLLOW UPS */}

          <div className="crm-overview-panel">
            <div className="crm-overview-panel-header">
              <div>
                <h2>
                  Follow-ups
                </h2>

                <p>
                  Immediate external
                  relationship tasks.
                </p>
              </div>

              <button
                type="button"
                className="crm-overview-panel-action"
                onClick={() =>
                  setActiveModal(
                    "followup"
                  )
                }
              >
                <Plus size={14} />
              </button>
            </div>

            <div className="crm-overview-followup-list">
              {followUps
                .slice(0, 4)
                .map((item) => (
                  <div
                    key={item.id}
                    className="crm-overview-followup-item"
                  >
                    <div className="crm-overview-followup-icon">
                      <Clock3
                        size={16}
                      />
                    </div>

                    <div className="crm-overview-followup-content">
                      <div>
                        <strong>
                          {
                            item.company
                          }
                        </strong>

                        <StatusBadge
                          value={
                            item.status
                          }
                        />
                      </div>

                      <p>
                        {
                          item.activity
                        }
                      </p>

                      <span>
                        {item.due} •{" "}
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* RELATIONSHIP TYPES */}

          <div className="crm-overview-panel">
            <div className="crm-overview-panel-header">
              <div>
                <h2>
                  Relationship Mix
                </h2>

                <p>
                  External party
                  categories.
                </p>
              </div>

              <Building2
                size={18}
              />
            </div>

            <div className="crm-overview-category-list">
              {categoryBreakdown.map(
                (item) => (
                  <div
                    key={
                      item.category
                    }
                    className="crm-overview-category-item"
                  >
                    <div>
                      <span className="crm-overview-category-dot" />

                      <strong>
                        {
                          item.category
                        }
                      </strong>
                    </div>

                    <span>
                      {item.count}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          RECENT ACTIVITY + ATTENTION
          ======================================== */}

      <section className="crm-overview-bottom-grid">
        <div className="crm-overview-panel">
          <div className="crm-overview-panel-header">
            <div>
              <h2>
                Recent CRM Activity
              </h2>

              <p>
                Latest external
                relationship updates.
              </p>
            </div>

            <Activity
              size={18}
            />
          </div>

          <div className="crm-overview-activity-list">
            {recentActivityData.map(
              (item) => (
                <div
                  key={item.id}
                  className="crm-overview-activity-item"
                >
                  <div className="crm-overview-activity-icon">
                    <TrendingUp
                      size={15}
                    />
                  </div>

                  <div>
                    <div className="crm-overview-activity-heading">
                      <strong>
                        {
                          item.title
                        }
                      </strong>

                      <span>
                        {item.time}
                      </span>
                    </div>

                    <p>
                      {
                        item.company
                      }
                    </p>

                    <small>
                      {
                        item.detail
                      }
                    </small>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="crm-overview-panel">
          <div className="crm-overview-panel-header">
            <div>
              <h2>
                Needs Attention
              </h2>

              <p>
                Relationships requiring
                management review.
              </p>
            </div>

            <AlertTriangle
              size={18}
            />
          </div>

          <div className="crm-overview-attention-list">
            <AttentionItem
              title="Overdue Follow-ups"
              value={
                summary.overdue
              }
              detail="External contacts require follow-up."
              type="danger"
            />

            <AttentionItem
              title="High Priority Opportunities"
              value={
                opportunities.filter(
                  (item) =>
                    item.priority ===
                    "High"
                ).length
              }
              detail="Potential business needs close monitoring."
              type="warning"
            />

            <AttentionItem
              title="Inactive Relationships"
              value={
                contacts.filter(
                  (item) =>
                    item.relationshipStatus ===
                    "Inactive"
                ).length
              }
              detail="Relationships may need reactivation."
              type="neutral"
            />
          </div>
        </div>
      </section>

      {/* ========================================
          CONTACT MODAL
          ======================================== */}

      {activeModal ===
        "contact" && (
        <Modal
          eyebrow="BUSINESS CONTACT"
          title="Add Business Contact"
          subtitle="Add an external company, person or business relationship."
          onClose={
            closeModal
          }
        >
          <div className="crm-overview-form-grid">
            <FormField label="Company / Organization *">
              <input
                type="text"
                value={
                  contactForm.company
                }
                onChange={(
                  event
                ) =>
                  updateContactForm(
                    "company",
                    event.target.value
                  )
                }
                placeholder="Company or organization name"
              />
            </FormField>

            <FormField label="Relationship Type">
              <select
                value={
                  contactForm.category
                }
                onChange={(
                  event
                ) =>
                  updateContactForm(
                    "category",
                    event.target.value
                  )
                }
              >
                <option value="Prospect">
                  Prospect
                </option>

                <option value="Customer">
                  Customer
                </option>

                <option value="Buyer">
                  Buyer
                </option>

                <option value="Supplier">
                  Supplier
                </option>

                <option value="Raw Material Supplier">
                  Raw Material Supplier
                </option>

                <option value="Transporter">
                  Transporter
                </option>

                <option value="Logistics Partner">
                  Logistics Partner
                </option>

                <option value="Contractor">
                  Contractor
                </option>

                <option value="Service Provider">
                  Service Provider
                </option>

                <option value="Consultant">
                  Consultant
                </option>

                <option value="Agent / Broker">
                  Agent / Broker
                </option>

                <option value="Distributor / Dealer">
                  Distributor / Dealer
                </option>

                <option value="Bank / Financial Contact">
                  Bank / Financial Contact
                </option>

                <option value="Government / Regulatory">
                  Government / Regulatory
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </FormField>

            <FormField label="Contact Person">
              <input
                type="text"
                value={
                  contactForm.contactPerson
                }
                onChange={(
                  event
                ) =>
                  updateContactForm(
                    "contactPerson",
                    event.target.value
                  )
                }
                placeholder="Primary contact person"
              />
            </FormField>

            <FormField label="Phone">
              <input
                type="text"
                value={
                  contactForm.phone
                }
                onChange={(
                  event
                ) =>
                  updateContactForm(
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
                  contactForm.email
                }
                onChange={(
                  event
                ) =>
                  updateContactForm(
                    "email",
                    event.target.value
                  )
                }
                placeholder="contact@company.com"
              />
            </FormField>

            <FormField label="City">
              <input
                type="text"
                value={
                  contactForm.city
                }
                onChange={(
                  event
                ) =>
                  updateContactForm(
                    "city",
                    event.target.value
                  )
                }
                placeholder="City"
              />
            </FormField>
          </div>

          <ModalFooter
            onCancel={
              closeModal
            }
            onSave={
              handleAddContact
            }
            saveLabel="Add Contact"
          />
        </Modal>
      )}

      {/* ========================================
          LEAD MODAL
          ======================================== */}

      {activeModal ===
        "lead" && (
        <Modal
          eyebrow="LEAD / OPPORTUNITY"
          title="Add Lead"
          subtitle="Register a new external business opportunity."
          onClose={
            closeModal
          }
        >
          <div className="crm-overview-form-grid">
            <FormField label="Company *">
              <input
                type="text"
                value={
                  leadForm.company
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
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
                  leadForm.contactPerson
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
                    "contactPerson",
                    event.target.value
                  )
                }
                placeholder="Contact person"
              />
            </FormField>

            <FormField
              label="Requirement *"
              full
            >
              <input
                type="text"
                value={
                  leadForm.requirement
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
                    "requirement",
                    event.target.value
                  )
                }
                placeholder="Product, material, size, specification..."
              />
            </FormField>

            <FormField label="Estimated Opportunity Value *">
              <input
                type="number"
                min="0"
                value={
                  leadForm.estimatedValue
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
                    "estimatedValue",
                    event.target.value
                  )
                }
                placeholder="0"
              />
            </FormField>

            <FormField label="Priority">
              <select
                value={
                  leadForm.priority
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
                    "priority",
                    event.target.value
                  )
                }
              >
                <option value="Low">
                  Low
                </option>

                <option value="Medium">
                  Medium
                </option>

                <option value="High">
                  High
                </option>
              </select>
            </FormField>

            <FormField label="Stage">
              <select
                value={
                  leadForm.stage
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
                    "stage",
                    event.target.value
                  )
                }
              >
                <option value="New Lead">
                  New Lead
                </option>

                <option value="Contacted">
                  Contacted
                </option>

                <option value="Requirement Received">
                  Requirement Received
                </option>

                <option value="Quotation">
                  Quotation
                </option>

                <option value="Negotiation">
                  Negotiation
                </option>
              </select>
            </FormField>

            <FormField label="Next Follow-up">
              <input
                type="date"
                value={
                  leadForm.nextFollowUp
                }
                onChange={(
                  event
                ) =>
                  updateLeadForm(
                    "nextFollowUp",
                    event.target.value
                  )
                }
              />
            </FormField>
          </div>

          <ModalFooter
            onCancel={
              closeModal
            }
            onSave={
              handleAddLead
            }
            saveLabel="Add Lead"
          />
        </Modal>
      )}

      {/* ========================================
          FOLLOW-UP MODAL
          ======================================== */}

      {activeModal ===
        "followup" && (
        <Modal
          eyebrow="FOLLOW-UP ACTIVITY"
          title="Add Follow-up"
          subtitle="Schedule an external relationship activity or reminder."
          onClose={
            closeModal
          }
        >
          <div className="crm-overview-form-grid">
            <FormField label="Company / Contact *">
              <input
                type="text"
                value={
                  followUpForm.company
                }
                onChange={(
                  event
                ) =>
                  updateFollowUpForm(
                    "company",
                    event.target.value
                  )
                }
                placeholder="Company or contact"
              />
            </FormField>

            <FormField label="Priority">
              <select
                value={
                  followUpForm.priority
                }
                onChange={(
                  event
                ) =>
                  updateFollowUpForm(
                    "priority",
                    event.target.value
                  )
                }
              >
                <option value="Low">
                  Low
                </option>

                <option value="Medium">
                  Medium
                </option>

                <option value="High">
                  High
                </option>
              </select>
            </FormField>

            <FormField
              label="Activity *"
              full
            >
              <input
                type="text"
                value={
                  followUpForm.activity
                }
                onChange={(
                  event
                ) =>
                  updateFollowUpForm(
                    "activity",
                    event.target.value
                  )
                }
                placeholder="Call, meeting, quotation follow-up, visit..."
              />
            </FormField>

            <FormField label="Due Date">
              <input
                type="date"
                value={
                  followUpForm.dueDate
                }
                onChange={(
                  event
                ) =>
                  updateFollowUpForm(
                    "dueDate",
                    event.target.value
                  )
                }
              />
            </FormField>

            <FormField label="Time">
              <input
                type="time"
                value={
                  followUpForm.time
                }
                onChange={(
                  event
                ) =>
                  updateFollowUpForm(
                    "time",
                    event.target.value
                  )
                }
              />
            </FormField>

            <FormField
              label="Remarks"
              full
            >
              <textarea
                value={
                  followUpForm.remarks
                }
                onChange={(
                  event
                ) =>
                  updateFollowUpForm(
                    "remarks",
                    event.target.value
                  )
                }
                placeholder="Follow-up notes..."
              />
            </FormField>
          </div>

          <ModalFooter
            onCancel={
              closeModal
            }
            onSave={
              handleAddFollowUp
            }
            saveLabel="Add Follow-up"
          />
        </Modal>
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
      className={`crm-overview-summary-card ${type}`}
    >
      <div className="crm-overview-summary-icon">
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

function DetailItem({
  label,
  value,
}) {
  return (
    <div className="crm-overview-detail-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function PriorityBadge({
  value,
}) {
  return (
    <span
      className={`crm-overview-priority ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function StatusBadge({
  value,
}) {
  const className = value
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`crm-overview-status ${className}`}
    >
      {value}
    </span>
  );
}

function AttentionItem({
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`crm-overview-attention-item ${type}`}
    >
      <div>
        <strong>{title}</strong>
        <p>{detail}</p>
      </div>

      <span>{value}</span>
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
      className={`crm-overview-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

function Modal({
  eyebrow,
  title,
  subtitle,
  onClose,
  children,
}) {
  return (
    <div
      className="crm-overview-modal-backdrop"
      onClick={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="crm-overview-modal">
        <div className="crm-overview-modal-header">
          <div>
            <p>{eyebrow}</p>
            <h2>{title}</h2>
            <span>{subtitle}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="crm-overview-modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

function ModalFooter({
  onCancel,
  onSave,
  saveLabel,
}) {
  return (
    <div className="crm-overview-modal-footer">
      <button
        type="button"
        className="crm-overview-cancel-button"
        onClick={onCancel}
      >
        Cancel
      </button>

      <button
        type="button"
        className="crm-overview-save-button"
        onClick={onSave}
      >
        <ChevronRight
          size={15}
        />
        {saveLabel}
      </button>
    </div>
  );
}

export default CRMOverviewPage;