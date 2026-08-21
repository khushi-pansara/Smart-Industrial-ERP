import {
  useMemo,
  useState,
} from "react";

import {
  CalendarClock,
  CheckCircle2,
  Clock3,
  Eye,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Search,
  UserRound,
  Users,
  X,
} from "lucide-react";

import "../../styles/crm/FollowUpsActivitiesPage.css";

const initialActivities = [
  {
    id: "ACT-2026-001",
    company: "Nova Plastics",
    contactPerson: "Rakesh Mehta",
    activityType: "Quotation Follow-up",
    mode: "Call",
    assignedTo: "Sales Team",
    dueDate: "20 Aug 2026",
    dueTime: "11:30 AM",
    priority: "High",
    status: "Due Today",
    outcome: "",
    nextAction: "Discuss revised delivery timeline",
    nextFollowUp: "22 Aug 2026",
    reference: "QT-2026-105",
    notes:
      "Customer asked for faster dispatch commitment.",
  },
  {
    id: "ACT-2026-002",
    company: "Kaveri Engineering",
    contactPerson: "Nirav Shah",
    activityType: "Negotiation",
    mode: "Meeting",
    assignedTo: "Sales Team",
    dueDate: "19 Aug 2026",
    dueTime: "04:00 PM",
    priority: "High",
    status: "Overdue",
    outcome: "",
    nextAction: "Finalize rate and payment terms",
    nextFollowUp: "21 Aug 2026",
    reference: "QT-2026-101",
    notes:
      "Commercial negotiation still pending.",
  },
  {
    id: "ACT-2026-003",
    company: "Shree Logistics",
    contactPerson: "Kunal Patel",
    activityType: "Transport Rate Review",
    mode: "Call",
    assignedTo: "Purchase Team",
    dueDate: "20 Aug 2026",
    dueTime: "03:15 PM",
    priority: "Medium",
    status: "Due Today",
    outcome: "",
    nextAction: "Confirm revised freight rates",
    nextFollowUp: "24 Aug 2026",
    reference: "",
    notes:
      "Review transport rates for Gujarat routes.",
  },
  {
    id: "ACT-2026-004",
    company: "Prime Industrial Services",
    contactPerson: "Ankit Joshi",
    activityType: "Maintenance Contract Discussion",
    mode: "Meeting",
    assignedTo: "Operations Team",
    dueDate: "22 Aug 2026",
    dueTime: "12:00 PM",
    priority: "Medium",
    status: "Upcoming",
    outcome: "",
    nextAction: "Review annual maintenance proposal",
    nextFollowUp: "25 Aug 2026",
    reference: "",
    notes:
      "Discuss preventive maintenance scope.",
  },
  {
    id: "ACT-2026-005",
    company: "Apex Engineering",
    contactPerson: "Rahul Shah",
    activityType: "Payment Follow-up",
    mode: "WhatsApp",
    assignedTo: "Accounts Team",
    dueDate: "18 Aug 2026",
    dueTime: "10:00 AM",
    priority: "Medium",
    status: "Completed",
    outcome:
      "Customer confirmed payment processing.",
    nextAction: "Check bank receipt",
    nextFollowUp: "21 Aug 2026",
    reference: "INV-2026-1028",
    notes:
      "Payment expected within two working days.",
  },
];

const activityTypes = [
  "General Follow-up",
  "Quotation Follow-up",
  "Payment Follow-up",
  "Negotiation",
  "Customer Visit",
  "Supplier Follow-up",
  "Transport Follow-up",
  "Sample Follow-up",
  "Technical Discussion",
  "Complaint Follow-up",
  "Service Follow-up",
  "Meeting",
  "Other",
];

const modeOptions = [
  "Call",
  "Meeting",
  "Email",
  "WhatsApp",
  "Visit",
  "Video Call",
  "Other",
];

const priorityOptions = [
  "Low",
  "Medium",
  "High",
];

const statusOptions = [
  "Upcoming",
  "Due Today",
  "Overdue",
  "Completed",
  "Cancelled",
];

const emptyActivityForm = {
  company: "",
  contactPerson: "",
  activityType: "General Follow-up",
  mode: "Call",
  assignedTo: "",
  dueDate: "",
  dueTime: "",
  priority: "Medium",
  status: "Upcoming",
  reference: "",
  nextAction: "",
  nextFollowUp: "",
  notes: "",
};

function FollowUpsActivitiesPage() {
  const [activities, setActivities] =
    useState(initialActivities);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [modeFilter, setModeFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [
    selectedActivity,
    setSelectedActivity,
  ] = useState(null);

  const [form, setForm] =
    useState(emptyActivityForm);

  const summary = useMemo(() => {
    const dueToday =
      activities.filter(
        (item) =>
          item.status === "Due Today"
      ).length;

    const overdue =
      activities.filter(
        (item) =>
          item.status === "Overdue"
      ).length;

    const upcoming =
      activities.filter(
        (item) =>
          item.status === "Upcoming"
      ).length;

    const completed =
      activities.filter(
        (item) =>
          item.status === "Completed"
      ).length;

    return {
      total: activities.length,
      dueToday,
      overdue,
      upcoming,
      completed,
    };
  }, [activities]);

  const filteredActivities =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return activities.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.company,
              item.contactPerson,
              item.activityType,
              item.mode,
              item.assignedTo,
              item.priority,
              item.status,
              item.reference,
              item.nextAction,
              item.notes,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter === "All" ||
            item.status === statusFilter;

          const matchesMode =
            modeFilter === "All" ||
            item.mode === modeFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesMode
          );
        }
      );
    }, [
      activities,
      search,
      statusFilter,
      modeFilter,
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

  const handleCreateActivity = () => {
    if (!form.company.trim()) {
      alert(
        "Please enter company or contact."
      );
      return;
    }

    if (!form.activityType.trim()) {
      alert(
        "Please select activity type."
      );
      return;
    }

    if (!form.dueDate) {
      alert(
        "Please select due date."
      );
      return;
    }

    const newActivity = {
      id: `ACT-${Date.now()}`,
      company:
        form.company.trim(),
      contactPerson:
        form.contactPerson.trim() ||
        "-",
      activityType:
        form.activityType,
      mode:
        form.mode,
      assignedTo:
        form.assignedTo.trim() ||
        "Unassigned",
      dueDate:
        form.dueDate,
      dueTime:
        form.dueTime || "-",
      priority:
        form.priority,
      status:
        form.status,
      outcome: "",
      nextAction:
        form.nextAction.trim() ||
        "-",
      nextFollowUp:
        form.nextFollowUp || "-",
      reference:
        form.reference.trim(),
      notes:
        form.notes.trim(),
    };

    setActivities(
      (current) => [
        newActivity,
        ...current,
      ]
    );

    setForm(
      emptyActivityForm
    );

    setModalOpen(false);
  };

  const markCompleted = (
    activityId
  ) => {
    setActivities(
      (current) =>
        current.map((item) =>
          item.id === activityId
            ? {
                ...item,
                status:
                  "Completed",
                outcome:
                  item.outcome ||
                  "Activity completed.",
              }
            : item
        )
    );

    setSelectedActivity(
      (current) =>
        current?.id ===
        activityId
          ? {
              ...current,
              status:
                "Completed",
              outcome:
                current.outcome ||
                "Activity completed.",
            }
          : current
    );
  };

  return (
    <div className="followups-activities-page">
      <section className="followups-activities-header">
        <div>
          <p className="followups-activities-eyebrow">
            CRM
          </p>

          <h1>
            Follow-ups & Activities
          </h1>

          <p>
            Manage calls, meetings,
            visits, emails, WhatsApp
            follow-ups, reminders and
            relationship actions across
            all external business
            contacts.
          </p>
        </div>

        <button
          type="button"
          className="followups-activities-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Add Follow-up
        </button>
      </section>

      <section className="followups-activities-summary-grid">
        <SummaryCard
          icon={<Users size={20} />}
          label="Total Activities"
          value={summary.total}
          detail="All CRM activities"
          type="total"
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
          detail="Requires action today"
          type="today"
        />

        <SummaryCard
          icon={<Clock3 size={20} />}
          label="Overdue"
          value={
            summary.overdue
          }
          detail="Needs immediate attention"
          type="overdue"
        />

        <SummaryCard
          icon={
            <CalendarClock
              size={20}
            />
          }
          label="Upcoming"
          value={
            summary.upcoming
          }
          detail="Scheduled activities"
          type="upcoming"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Completed"
          value={
            summary.completed
          }
          detail="Finished activities"
          type="completed"
        />
      </section>

      <section className="followups-activities-panel">
        <div className="followups-activities-panel-header">
          <div>
            <h2>
              Activity Register
            </h2>

            <p>
              External relationship
              follow-ups and communication
              tracking.
            </p>
          </div>

          <span>
            {
              filteredActivities.length
            }{" "}
            Records
          </span>
        </div>

        <div className="followups-activities-toolbar">
          <div className="followups-activities-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search company, contact, activity, reference, notes..."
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

            {statusOptions.map(
              (status) => (
                <option
                  key={status}
                  value={status}
                >
                  {status}
                </option>
              )
            )}
          </select>

          <select
            value={modeFilter}
            onChange={(event) =>
              setModeFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Modes
            </option>

            {modeOptions.map(
              (mode) => (
                <option
                  key={mode}
                  value={mode}
                >
                  {mode}
                </option>
              )
            )}
          </select>
        </div>

        <div className="followups-activities-table-wrapper">
          <table className="followups-activities-table">
            <thead>
              <tr>
                <th>Activity ID</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Activity</th>
                <th>Mode</th>
                <th>Assigned To</th>
                <th>Due Date</th>
                <th>Due Time</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Reference</th>
                <th>Next Action</th>
                <th>Next Follow-up</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredActivities.map(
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
                      {
                        item.contactPerson
                      }
                    </td>

                    <td>
                      {
                        item.activityType
                      }
                    </td>

                    <td>
                      <ModeBadge
                        value={
                          item.mode
                        }
                      />
                    </td>

                    <td>
                      {
                        item.assignedTo
                      }
                    </td>

                    <td>
                      {
                        item.dueDate
                      }
                    </td>

                    <td>
                      {
                        item.dueTime
                      }
                    </td>

                    <td>
                      <PriorityBadge
                        value={
                          item.priority
                        }
                      />
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      {item.reference ||
                        "-"}
                    </td>

                    <td>
                      {
                        item.nextAction
                      }
                    </td>

                    <td>
                      {
                        item.nextFollowUp
                      }
                    </td>

                    <td>
                      <div className="followups-activities-action-group">
                        <button
                          type="button"
                          className="followups-activities-view-button"
                          onClick={() =>
                            setSelectedActivity(
                              item
                            )
                          }
                        >
                          <Eye
                            size={14}
                          />
                          View
                        </button>

                        {item.status !==
                          "Completed" && (
                          <button
                            type="button"
                            className="followups-activities-complete-button"
                            onClick={() =>
                              markCompleted(
                                item.id
                              )
                            }
                          >
                            <CheckCircle2
                              size={14}
                            />
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              )}

              {filteredActivities.length ===
                0 && (
                <tr>
                  <td
                    colSpan="14"
                    className="followups-activities-empty"
                  >
                    No follow-ups or
                    activities match your
                    current search or
                    filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div
          className="followups-activities-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="followups-activities-modal">
            <div className="followups-activities-modal-header">
              <div>
                <p>
                  CRM ACTIVITY
                </p>

                <h2>
                  Add Follow-up
                </h2>

                <span>
                  Schedule a relationship
                  activity or external
                  business follow-up.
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

            <div className="followups-activities-modal-body">
              <div className="followups-activities-form-grid">
                <FormField label="Company / Organization *">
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
                    placeholder="Company or organization"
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
                    placeholder="Contact person"
                  />
                </FormField>

                <FormField label="Activity Type">
                  <select
                    value={
                      form.activityType
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "activityType",
                        event.target.value
                      )
                    }
                  >
                    {activityTypes.map(
                      (type) => (
                        <option
                          key={type}
                          value={type}
                        >
                          {type}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Communication Mode">
                  <select
                    value={
                      form.mode
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "mode",
                        event.target.value
                      )
                    }
                  >
                    {modeOptions.map(
                      (mode) => (
                        <option
                          key={mode}
                          value={mode}
                        >
                          {mode}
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
                    placeholder="Employee or team"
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
                          value={
                            priority
                          }
                        >
                          {priority}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Due Date *">
                  <input
                    type="date"
                    value={
                      form.dueDate
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "dueDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Due Time">
                  <input
                    type="time"
                    value={
                      form.dueTime
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "dueTime",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Status">
                  <select
                    value={
                      form.status
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "status",
                        event.target.value
                      )
                    }
                  >
                    {statusOptions.map(
                      (status) => (
                        <option
                          key={status}
                          value={status}
                        >
                          {status}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Reference">
                  <input
                    type="text"
                    value={
                      form.reference
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "reference",
                        event.target.value
                      )
                    }
                    placeholder="Quotation, invoice, PO, enquiry..."
                  />
                </FormField>

                <FormField
                  label="Next Action"
                  full
                >
                  <input
                    type="text"
                    value={
                      form.nextAction
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "nextAction",
                        event.target.value
                      )
                    }
                    placeholder="What should happen next?"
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
                    placeholder="Discussion notes, reminders, commitments..."
                  />
                </FormField>
              </div>
            </div>

            <div className="followups-activities-modal-footer">
              <button
                type="button"
                className="followups-activities-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="followups-activities-save-button"
                onClick={
                  handleCreateActivity
                }
              >
                <Plus size={15} />
                Add Follow-up
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedActivity && (
        <div
          className="followups-activities-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedActivity(
                null
              );
            }
          }}
        >
          <div className="followups-activities-modal">
            <div className="followups-activities-modal-header">
              <div>
                <p>
                  ACTIVITY DETAILS
                </p>

                <h2>
                  {
                    selectedActivity.id
                  }
                </h2>

                <span>
                  {
                    selectedActivity.company
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedActivity(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="followups-activities-modal-body">
              <div className="followups-activities-profile">
                <div className="followups-activities-profile-icon">
                  {getModeIcon(
                    selectedActivity.mode
                  )}
                </div>

                <div>
                  <h3>
                    {
                      selectedActivity.activityType
                    }
                  </h3>

                  <p>
                    {
                      selectedActivity.company
                    }
                    {" • "}
                    {
                      selectedActivity.contactPerson
                    }
                  </p>

                  <div className="followups-activities-profile-badges">
                    <StatusBadge
                      value={
                        selectedActivity.status
                      }
                    />

                    <PriorityBadge
                      value={
                        selectedActivity.priority
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="followups-activities-detail-grid">
                <Detail
                  icon={
                    <UserRound
                      size={15}
                    />
                  }
                  label="Contact Person"
                  value={
                    selectedActivity.contactPerson
                  }
                />

                <Detail
                  label="Assigned To"
                  value={
                    selectedActivity.assignedTo
                  }
                />

                <Detail
                  label="Communication Mode"
                  value={
                    selectedActivity.mode
                  }
                />

                <Detail
                  label="Priority"
                  value={
                    selectedActivity.priority
                  }
                />

                <Detail
                  icon={
                    <CalendarClock
                      size={15}
                    />
                  }
                  label="Due Date"
                  value={
                    selectedActivity.dueDate
                  }
                />

                <Detail
                  icon={
                    <Clock3
                      size={15}
                    />
                  }
                  label="Due Time"
                  value={
                    selectedActivity.dueTime
                  }
                />

                <Detail
                  label="Reference"
                  value={
                    selectedActivity.reference ||
                    "-"
                  }
                />

                <Detail
                  label="Next Follow-up"
                  value={
                    selectedActivity.nextFollowUp
                  }
                />

                <Detail
                  label="Next Action"
                  value={
                    selectedActivity.nextAction
                  }
                  full
                />

                <Detail
                  label="Outcome"
                  value={
                    selectedActivity.outcome ||
                    "Not recorded yet"
                  }
                  full
                />

                <Detail
                  label="Notes"
                  value={
                    selectedActivity.notes ||
                    "-"
                  }
                  full
                />
              </div>
            </div>

            <div className="followups-activities-modal-footer">
              <button
                type="button"
                className="followups-activities-cancel-button"
                onClick={() =>
                  setSelectedActivity(
                    null
                  )
                }
              >
                Close
              </button>

              {selectedActivity.status !==
                "Completed" && (
                <button
                  type="button"
                  className="followups-activities-save-button"
                  onClick={() =>
                    markCompleted(
                      selectedActivity.id
                    )
                  }
                >
                  <CheckCircle2
                    size={15}
                  />
                  Mark Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getModeIcon(mode) {
  if (mode === "Call") {
    return <Phone size={20} />;
  }

  if (mode === "Email") {
    return <Mail size={20} />;
  }

  if (mode === "WhatsApp") {
    return (
      <MessageCircle size={20} />
    );
  }

  if (
    mode === "Meeting" ||
    mode === "Visit" ||
    mode === "Video Call"
  ) {
    return <Users size={20} />;
  }

  return <CalendarClock size={20} />;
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
      className={`followups-activities-summary-card ${type}`}
    >
      <div className="followups-activities-summary-icon">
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

function StatusBadge({
  value,
}) {
  return (
    <span
      className={`followups-activities-status ${value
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
      className={`followups-activities-priority ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function ModeBadge({
  value,
}) {
  return (
    <span className="followups-activities-mode">
      {value}
    </span>
  );
}

function FormField({
  label,
  children,
  full = false,
}) {
  return (
    <label
      className={`followups-activities-form-field ${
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
      className={`followups-activities-detail ${
        full ? "full" : ""
      }`}
    >
      <div className="followups-activities-detail-label">
        {icon}
        <span>{label}</span>
      </div>

      <strong>{value}</strong>
    </div>
  );
}

export default FollowUpsActivitiesPage;