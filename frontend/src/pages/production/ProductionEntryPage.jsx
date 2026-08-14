import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Factory,
  Gauge,
  PauseCircle,
  PlayCircle,
  RefreshCcw,
  Save,
  Search,
  Settings2,
  UserRound,
  Wrench,
  X,
} from "lucide-react";

import "../../styles/production/productionEntry.css";

const initialAllocatedJobs = [
  {
    id: "ALLOC-1001",
    orderNo: "ORD-2026-186",
    customer: "Sharma Industries",
    product: "PP Rod 50mm",
    material: "Polypropylene",
    machine: "Machine 01",
    operator: "Rakesh",
    shift: "Shift 1",
    plannedQty: "5.2",
    unit: "MT",
    priority: "Critical",
    status: "Running",
    startTime: "08:00",
  },
  {
    id: "ALLOC-1002",
    orderNo: "ORD-2026-177",
    customer: "Prime Polymer",
    product: "HDPE Rod 75mm",
    material: "HDPE",
    machine: "Machine 02",
    operator: "Mahesh",
    shift: "Shift 1",
    plannedQty: "6.4",
    unit: "MT",
    priority: "Urgent",
    status: "Running",
    startTime: "09:15",
  },
  {
    id: "ALLOC-1003",
    orderNo: "ORD-2026-183",
    customer: "ABC Plastics",
    product: "PP Sheet 8mm",
    material: "Polypropylene",
    machine: "Machine 03",
    operator: "Suresh",
    shift: "Shift 2",
    plannedQty: "4.1",
    unit: "MT",
    priority: "High",
    status: "Allocated",
    startTime: "14:00",
  },
  {
    id: "ALLOC-1004",
    orderNo: "ORD-2026-170",
    customer: "Kohinoor Corp.",
    product: "Nylon Rod 40mm",
    material: "Nylon",
    machine: "Machine 05",
    operator: "Vijay",
    shift: "Shift 2",
    plannedQty: "2.5",
    unit: "MT",
    priority: "Normal",
    status: "Paused",
    startTime: "13:20",
  },
];

const initialEntries = [
  {
    id: "ENTRY-1001",
    orderNo: "ORD-2026-186",
    machine: "Machine 01",
    operator: "Rakesh",
    shift: "Shift 1",
    producedQty: 4.1,
    rejectedQty: 0.08,
    reworkQty: 0.05,
    unit: "MT",
    status: "Running",
    updatedAt: "01:15 PM",
  },
  {
    id: "ENTRY-1002",
    orderNo: "ORD-2026-177",
    machine: "Machine 02",
    operator: "Mahesh",
    shift: "Shift 1",
    producedQty: 4.0,
    rejectedQty: 0.04,
    reworkQty: 0.02,
    unit: "MT",
    status: "Running",
    updatedAt: "01:05 PM",
  },
  {
    id: "ENTRY-1003",
    orderNo: "ORD-2026-170",
    machine: "Machine 05",
    operator: "Vijay",
    shift: "Shift 2",
    producedQty: 1.3,
    rejectedQty: 0.03,
    reworkQty: 0.04,
    unit: "MT",
    status: "Paused",
    updatedAt: "12:48 PM",
  },
];

const createEmptyEntry = () => ({
  allocationId: "",
  orderNo: "",
  customer: "",
  product: "",
  material: "",
  machine: "",
  operator: "",
  shift: "",
  plannedQty: "",
  unit: "MT",
  startTime: "",
  producedQty: "",
  rejectedQty: "",
  reworkQty: "",
  status: "Running",
  downtimeMinutes: "",
  downtimeReason: "",
  remarks: "",
});

function ProductionEntryPage() {
  const [allocatedJobs] = useState(
    initialAllocatedJobs
  );

  const [entries, setEntries] =
    useState(initialEntries);

  const [entryForm, setEntryForm] =
    useState(createEmptyEntry());

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showEntryModal, setShowEntryModal] =
    useState(false);

  const [message, setMessage] =
    useState(null);

  const runningCount = useMemo(
    () =>
      allocatedJobs.filter(
        (job) => job.status === "Running"
      ).length,
    [allocatedJobs]
  );

  const pausedCount = useMemo(
    () =>
      allocatedJobs.filter(
        (job) => job.status === "Paused"
      ).length,
    [allocatedJobs]
  );

  const allocatedCount = useMemo(
    () =>
      allocatedJobs.filter(
        (job) => job.status === "Allocated"
      ).length,
    [allocatedJobs]
  );

  const totalProduced = useMemo(
    () =>
      entries.reduce(
        (total, entry) =>
          total +
          Number(entry.producedQty || 0),
        0
      ),
    [entries]
  );

  const filteredJobs = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return allocatedJobs.filter(
      (job) => {
        const matchesSearch =
          !query ||
          job.orderNo
            .toLowerCase()
            .includes(query) ||
          job.customer
            .toLowerCase()
            .includes(query) ||
          job.product
            .toLowerCase()
            .includes(query) ||
          job.machine
            .toLowerCase()
            .includes(query) ||
          job.operator
            .toLowerCase()
            .includes(query);

        const matchesStatus =
          statusFilter === "All" ||
          job.status === statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );
      }
    );
  }, [
    allocatedJobs,
    search,
    statusFilter,
  ]);

  const handleEntryChange = (
    field,
    value
  ) => {
    setEntryForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleJobSelection = (
    allocationId
  ) => {
    const selected =
      allocatedJobs.find(
        (job) =>
          job.id === allocationId
      );

    setEntryForm((current) => ({
      ...current,
      allocationId,
      orderNo:
        selected?.orderNo || "",
      customer:
        selected?.customer || "",
      product:
        selected?.product || "",
      material:
        selected?.material || "",
      machine:
        selected?.machine || "",
      operator:
        selected?.operator || "",
      shift:
        selected?.shift || "",
      plannedQty:
        selected?.plannedQty || "",
      unit:
        selected?.unit || "MT",
      startTime:
        selected?.startTime || "",
      status:
        selected?.status ===
        "Allocated"
          ? "Running"
          : selected?.status ||
            "Running",
    }));
  };

  const handleOpenEntry = (
    job = null
  ) => {
    setMessage(null);

    if (job) {
      setEntryForm({
        ...createEmptyEntry(),
        allocationId: job.id,
        orderNo: job.orderNo,
        customer: job.customer,
        product: job.product,
        material: job.material,
        machine: job.machine,
        operator: job.operator,
        shift: job.shift,
        plannedQty: job.plannedQty,
        unit: job.unit,
        startTime: job.startTime,
        status:
          job.status === "Allocated"
            ? "Running"
            : job.status,
      });
    } else {
      setEntryForm(
        createEmptyEntry()
      );
    }

    setShowEntryModal(true);
  };

  const handleCloseEntry = () => {
    setShowEntryModal(false);
  };

  const handleSaveEntry = () => {
    if (!entryForm.allocationId) {
      setMessage({
        type: "error",
        text:
          "Please select an allocated production job.",
      });

      return;
    }

    if (
      entryForm.producedQty === "" ||
      Number(entryForm.producedQty) < 0
    ) {
      setMessage({
        type: "error",
        text:
          "Please enter a valid produced quantity.",
      });

      return;
    }

    const newEntry = {
      id: `ENTRY-${Date.now()}`,
      orderNo: entryForm.orderNo,
      machine: entryForm.machine,
      operator: entryForm.operator,
      shift: entryForm.shift,
      producedQty:
        Number(
          entryForm.producedQty
        ) || 0,
      rejectedQty:
        Number(
          entryForm.rejectedQty
        ) || 0,
      reworkQty:
        Number(
          entryForm.reworkQty
        ) || 0,
      unit: entryForm.unit,
      status: entryForm.status,
      updatedAt:
        new Date().toLocaleTimeString(
          "en-IN",
          {
            hour: "2-digit",
            minute: "2-digit",
          }
        ),
    };

    setEntries((current) => [
      newEntry,
      ...current,
    ]);

    setEntryForm(
      createEmptyEntry()
    );

    setShowEntryModal(false);

    setMessage({
      type: "success",
      text:
        "Production entry saved successfully.",
    });
  };

  return (
    <div className="production-entry-page">
      <section className="production-entry-header">
        <div>
          <p className="production-entry-eyebrow">
            Production
          </p>

          <h1>
            Production Entry
          </h1>

          <p>
            Record actual production output,
            rejection, rework, downtime and
            running status against allocated
            machine jobs.
          </p>
        </div>

        <div className="production-entry-header-actions">
          <button
            type="button"
            className="production-entry-secondary-button"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="production-entry-primary-button"
            onClick={() =>
              handleOpenEntry()
            }
          >
            <Save size={16} />
            Add Production Entry
          </button>
        </div>
      </section>

      {message && (
        <div
          className={`production-entry-message ${message.type}`}
        >
          {message.type ===
          "success" ? (
            <CheckCircle2
              size={18}
            />
          ) : (
            <AlertTriangle
              size={18}
            />
          )}

          <span>
            {message.text}
          </span>

          <button
            type="button"
            onClick={() =>
              setMessage(null)
            }
          >
            <X size={15} />
          </button>
        </div>
      )}

      <section className="production-entry-summary-grid">
        <EntrySummaryCard
          icon={<PlayCircle size={20} />}
          title="Running Jobs"
          value={runningCount}
          detail="Currently producing"
          type="running"
        />

        <EntrySummaryCard
          icon={<PauseCircle size={20} />}
          title="Paused Jobs"
          value={pausedCount}
          detail="Production temporarily stopped"
          type="paused"
        />

        <EntrySummaryCard
          icon={<Factory size={20} />}
          title="Awaiting Start"
          value={allocatedCount}
          detail="Allocated but not started"
          type="allocated"
        />

        <EntrySummaryCard
          icon={<Gauge size={20} />}
          title="Recorded Output"
          value={`${totalProduced.toFixed(
            2
          )} MT`}
          detail="From current entries"
          type="output"
        />
      </section>

      <section className="production-entry-card">
        <div className="production-entry-card-header">
          <div className="production-entry-card-icon">
            <Factory size={19} />
          </div>

          <div>
            <h2>
              Allocated Production Jobs
            </h2>

            <p>
              Select an active allocation
              and record actual production.
            </p>
          </div>
        </div>

        <div className="production-entry-toolbar">
          <div className="production-entry-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search order, customer, product, machine or operator..."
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
            <option value="Allocated">
              Allocated
            </option>
            <option value="Running">
              Running
            </option>
            <option value="Paused">
              Paused
            </option>
          </select>
        </div>

        <div className="production-entry-job-grid">
          {filteredJobs.map(
            (job) => (
              <ProductionJobCard
                key={job.id}
                job={job}
                onEntry={() =>
                  handleOpenEntry(job)
                }
              />
            )
          )}
        </div>
      </section>

      <section className="production-entry-card">
        <div className="production-entry-card-header">
          <div className="production-entry-card-icon">
            <Gauge size={19} />
          </div>

          <div>
            <h2>
              Recent Production Entries
            </h2>

            <p>
              Latest recorded output and
              machine production updates.
            </p>
          </div>
        </div>

        <div className="production-entry-table-wrapper">
          <table className="production-entry-table">
            <thead>
              <tr>
                <th>Entry ID</th>
                <th>Order No.</th>
                <th>Machine</th>
                <th>Operator</th>
                <th>Shift</th>
                <th>Produced</th>
                <th>Rejected</th>
                <th>Rework</th>
                <th>Status</th>
                <th>Updated</th>
              </tr>
            </thead>

            <tbody>
              {entries.map(
                (entry) => (
                  <EntryRow
                    key={entry.id}
                    entry={entry}
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showEntryModal && (
        <div
          className="production-entry-modal-backdrop"
          onClick={
            handleCloseEntry
          }
        >
          <div
            className="production-entry-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="production-entry-modal-header">
              <div>
                <p>
                  PRODUCTION ENTRY
                </p>

                <h2>
                  Record Production
                </h2>

                <span>
                  Enter actual machine output,
                  rejection, rework and
                  production status.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  handleCloseEntry
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="production-entry-modal-body">
              <EntrySection
                icon={
                  <Factory size={18} />
                }
                title="Allocated Job"
                description="Select the machine allocation to update."
              >
                <div className="production-entry-form-grid">
                  <EntryField
                    label="Allocated Job"
                    required
                    full
                  >
                    <select
                      value={
                        entryForm.allocationId
                      }
                      onChange={(event) =>
                        handleJobSelection(
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        Select allocated job
                      </option>

                      {allocatedJobs.map(
                        (job) => (
                          <option
                            key={
                              job.id
                            }
                            value={
                              job.id
                            }
                          >
                            {job.orderNo} —{" "}
                            {job.machine} —{" "}
                            {job.product}
                          </option>
                        )
                      )}
                    </select>
                  </EntryField>

                  <EntryField label="Order Number">
                    <input
                      type="text"
                      value={
                        entryForm.orderNo
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </EntryField>

                  <EntryField label="Customer">
                    <input
                      type="text"
                      value={
                        entryForm.customer
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </EntryField>

                  <EntryField
                    label="Product"
                    full
                  >
                    <input
                      type="text"
                      value={
                        entryForm.product
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </EntryField>

                  <EntryField label="Material">
                    <input
                      type="text"
                      value={
                        entryForm.material
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </EntryField>

                  <EntryField label="Planned Quantity">
                    <input
                      type="text"
                      value={
                        entryForm.plannedQty
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </EntryField>
                </div>
              </EntrySection>

              <EntrySection
                icon={
                  <Settings2 size={18} />
                }
                title="Machine & Responsibility"
                description="Allocated machine, operator and shift."
              >
                <div className="production-entry-form-grid">
                  <EntryField label="Machine">
                    <input
                      type="text"
                      value={
                        entryForm.machine
                      }
                      readOnly
                      placeholder="Auto-filled"
                    />
                  </EntryField>

                  <EntryField label="Operator">
                    <input
                      type="text"
                      value={
                        entryForm.operator
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "operator",
                          event.target.value
                        )
                      }
                      placeholder="Operator"
                    />
                  </EntryField>

                  <EntryField label="Shift">
                    <select
                      value={
                        entryForm.shift
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "shift",
                          event.target.value
                        )
                      }
                    >
                      <option>
                        Shift 1
                      </option>
                      <option>
                        Shift 2
                      </option>
                      <option>
                        Shift 3
                      </option>
                      <option>
                        General
                      </option>
                    </select>
                  </EntryField>

                  <EntryField label="Start Time">
                    <input
                      type="time"
                      value={
                        entryForm.startTime
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "startTime",
                          event.target.value
                        )
                      }
                    />
                  </EntryField>
                </div>
              </EntrySection>

              <EntrySection
                icon={
                  <Gauge size={18} />
                }
                title="Actual Production"
                description="Record produced, rejected and rework quantities."
              >
                <div className="production-entry-form-grid production-entry-quantity-grid">
                  <EntryField
                    label="Produced Quantity"
                    required
                  >
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={
                        entryForm.producedQty
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "producedQty",
                          event.target.value
                        )
                      }
                      placeholder="0.00"
                    />
                  </EntryField>

                  <EntryField label="Rejected Quantity">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={
                        entryForm.rejectedQty
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "rejectedQty",
                          event.target.value
                        )
                      }
                      placeholder="0.00"
                    />
                  </EntryField>

                  <EntryField label="Rework Quantity">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={
                        entryForm.reworkQty
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "reworkQty",
                          event.target.value
                        )
                      }
                      placeholder="0.00"
                    />
                  </EntryField>

                  <EntryField label="Unit">
                    <select
                      value={
                        entryForm.unit
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "unit",
                          event.target.value
                        )
                      }
                    >
                      <option value="MT">
                        MT
                      </option>
                      <option value="KG">
                        KG
                      </option>
                      <option value="Nos">
                        Nos
                      </option>
                    </select>
                  </EntryField>
                </div>
              </EntrySection>

              <EntrySection
                icon={
                  <Clock3 size={18} />
                }
                title="Status & Downtime"
                description="Update machine production status and downtime if applicable."
              >
                <div className="production-entry-form-grid">
                  <EntryField label="Production Status">
                    <select
                      value={
                        entryForm.status
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "status",
                          event.target.value
                        )
                      }
                    >
                      <option>
                        Running
                      </option>
                      <option>
                        Paused
                      </option>
                      <option>
                        Completed
                      </option>
                    </select>
                  </EntryField>

                  <EntryField label="Downtime Minutes">
                    <input
                      type="number"
                      min="0"
                      value={
                        entryForm.downtimeMinutes
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "downtimeMinutes",
                          event.target.value
                        )
                      }
                      placeholder="0"
                    />
                  </EntryField>

                  <EntryField
                    label="Downtime Reason"
                    full
                  >
                    <select
                      value={
                        entryForm.downtimeReason
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "downtimeReason",
                          event.target.value
                        )
                      }
                    >
                      <option value="">
                        No downtime / Select reason
                      </option>
                      <option>
                        Material Shortage
                      </option>
                      <option>
                        Machine Breakdown
                      </option>
                      <option>
                        Die / Tool Change
                      </option>
                      <option>
                        Power Issue
                      </option>
                      <option>
                        Quality Adjustment
                      </option>
                      <option>
                        Operator Unavailable
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </EntryField>

                  <EntryField
                    label="Production Remarks"
                    full
                  >
                    <textarea
                      value={
                        entryForm.remarks
                      }
                      onChange={(event) =>
                        handleEntryChange(
                          "remarks",
                          event.target.value
                        )
                      }
                      placeholder="Production observations, quality notes, machine settings, downtime details..."
                    />
                  </EntryField>
                </div>
              </EntrySection>
            </div>

            <div className="production-entry-modal-footer">
              <button
                type="button"
                className="production-entry-cancel-button"
                onClick={
                  handleCloseEntry
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="production-entry-save-button"
                onClick={
                  handleSaveEntry
                }
              >
                <Save size={16} />
                Save Production Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EntrySummaryCard({
  icon,
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`production-entry-summary-card ${type}`}
    >
      <div className="production-entry-summary-icon">
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h3>{value}</h3>
        <span>{detail}</span>
      </div>
    </div>
  );
}

function ProductionJobCard({
  job,
  onEntry,
}) {
  return (
    <div className="production-entry-job-card">
      <div className="production-entry-job-top">
        <div>
          <span>{job.id}</span>
          <strong>{job.orderNo}</strong>
        </div>

        <span
          className={`production-entry-job-status ${job.status.toLowerCase()}`}
        >
          {job.status}
        </span>
      </div>

      <h4>{job.customer}</h4>

      <p>{job.product}</p>

      <div className="production-entry-job-details">
        <JobDetail
          label="Machine"
          value={job.machine}
        />

        <JobDetail
          label="Operator"
          value={job.operator}
        />

        <JobDetail
          label="Shift"
          value={job.shift}
        />

        <JobDetail
          label="Planned"
          value={`${job.plannedQty} ${job.unit}`}
        />
      </div>

      <button
        type="button"
        onClick={onEntry}
      >
        <Gauge size={15} />
        Record Production
      </button>
    </div>
  );
}

function JobDetail({
  label,
  value,
}) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function EntryRow({
  entry,
}) {
  return (
    <tr>
      <td>
        <strong>{entry.id}</strong>
      </td>

      <td>{entry.orderNo}</td>
      <td>{entry.machine}</td>
      <td>{entry.operator}</td>
      <td>{entry.shift}</td>

      <td>
        {entry.producedQty}{" "}
        {entry.unit}
      </td>

      <td>
        {entry.rejectedQty}{" "}
        {entry.unit}
      </td>

      <td>
        {entry.reworkQty}{" "}
        {entry.unit}
      </td>

      <td>
        <span
          className={`production-entry-status ${entry.status.toLowerCase()}`}
        >
          {entry.status}
        </span>
      </td>

      <td>{entry.updatedAt}</td>
    </tr>
  );
}

function EntrySection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="production-entry-section">
      <div className="production-entry-section-heading">
        <div>{icon}</div>

        <section>
          <h3>{title}</h3>
          <p>{description}</p>
        </section>
      </div>

      {children}
    </section>
  );
}

function EntryField({
  label,
  required,
  full,
  children,
}) {
  return (
    <label
      className={`production-entry-field ${
        full ? "full" : ""
      }`}
    >
      <span>
        {label}

        {required && (
          <strong>*</strong>
        )}
      </span>

      {children}
    </label>
  );
}

export default ProductionEntryPage;