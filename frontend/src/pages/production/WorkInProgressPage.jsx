import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Eye,
  Factory,
  Gauge,
  PauseCircle,
  RefreshCcw,
  Search,
  Settings2,
  TimerReset,
  X,
} from "lucide-react";

import "../../styles/production/workInProgress.css";

const initialWipJobs = [
  {
    id: "WIP-1001",
    orderNo: "ORD-2026-186",
    customer: "Sharma Industries",
    product: "PP Rod 50mm",
    material: "Polypropylene",
    machine: "Machine 01",
    operator: "Rakesh",
    shift: "Shift 1",
    plannedQty: 5.2,
    producedQty: 4.1,
    rejectedQty: 0.08,
    reworkQty: 0.05,
    unit: "MT",
    progress: 79,
    priority: "Critical",
    status: "Running",
    downtime: 18,
    expectedCompletion: "Today 4:30 PM",
    lastUpdated: "10 min ago",
    remarks: "Production running normally.",
  },
  {
    id: "WIP-1002",
    orderNo: "ORD-2026-177",
    customer: "Prime Polymer",
    product: "HDPE Rod 75mm",
    material: "HDPE",
    machine: "Machine 02",
    operator: "Mahesh",
    shift: "Shift 1",
    plannedQty: 6.4,
    producedQty: 4.0,
    rejectedQty: 0.04,
    reworkQty: 0.02,
    unit: "MT",
    progress: 63,
    priority: "Urgent",
    status: "Running",
    downtime: 7,
    expectedCompletion: "Today 6:15 PM",
    lastUpdated: "18 min ago",
    remarks: "Stable output.",
  },
  {
    id: "WIP-1003",
    orderNo: "ORD-2026-170",
    customer: "Kohinoor Corp.",
    product: "Nylon Rod 40mm",
    material: "Nylon",
    machine: "Machine 05",
    operator: "Vijay",
    shift: "Shift 2",
    plannedQty: 2.5,
    producedQty: 1.3,
    rejectedQty: 0.03,
    reworkQty: 0.04,
    unit: "MT",
    progress: 52,
    priority: "Normal",
    status: "Paused",
    downtime: 42,
    expectedCompletion: "Tomorrow 10:00 AM",
    lastUpdated: "26 min ago",
    remarks: "Paused for die adjustment.",
  },
  {
    id: "WIP-1004",
    orderNo: "ORD-2026-183",
    customer: "ABC Plastics",
    product: "PP Sheet 8mm",
    material: "Polypropylene",
    machine: "Machine 03",
    operator: "Suresh",
    shift: "Shift 2",
    plannedQty: 4.1,
    producedQty: 3.85,
    rejectedQty: 0.06,
    reworkQty: 0.03,
    unit: "MT",
    progress: 94,
    priority: "High",
    status: "Ready for Quality",
    downtime: 12,
    expectedCompletion: "Today 3:15 PM",
    lastUpdated: "5 min ago",
    remarks: "Production almost complete.",
  },
  {
    id: "WIP-1005",
    orderNo: "ORD-2026-205",
    customer: "Apex Engineering",
    product: "PP Rod 90mm",
    material: "Polypropylene",
    machine: "Machine 04",
    operator: "Kiran",
    shift: "Shift 1",
    plannedQty: 3.6,
    producedQty: 1.1,
    rejectedQty: 0.02,
    reworkQty: 0,
    unit: "MT",
    progress: 31,
    priority: "High",
    status: "On Hold",
    downtime: 55,
    expectedCompletion: "Tomorrow 2:00 PM",
    lastUpdated: "35 min ago",
    remarks: "Waiting for material confirmation.",
  },
];

function WorkInProgressPage() {
  const [jobs, setJobs] =
    useState(initialWipJobs);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [selectedJob, setSelectedJob] =
    useState(null);

  const [message, setMessage] =
    useState(null);

  const runningCount = useMemo(
    () =>
      jobs.filter(
        (job) => job.status === "Running"
      ).length,
    [jobs]
  );

  const pausedCount = useMemo(
    () =>
      jobs.filter(
        (job) =>
          job.status === "Paused" ||
          job.status === "On Hold"
      ).length,
    [jobs]
  );

  const qualityReadyCount = useMemo(
    () =>
      jobs.filter(
        (job) =>
          job.status ===
          "Ready for Quality"
      ).length,
    [jobs]
  );

  const totalRemaining = useMemo(
    () =>
      jobs.reduce(
        (total, job) =>
          total +
          Math.max(
            Number(job.plannedQty) -
              Number(job.producedQty),
            0
          ),
        0
      ),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        !query ||
        [
          job.orderNo,
          job.customer,
          job.product,
          job.material,
          job.machine,
          job.operator,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesStatus =
        statusFilter === "All" ||
        job.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    jobs,
    search,
    statusFilter,
  ]);

  const updateSelectedJob = (
    field,
    value
  ) => {
    setSelectedJob((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSaveUpdate = () => {
    if (!selectedJob) {
      return;
    }

    const planned =
      Number(
        selectedJob.plannedQty
      ) || 0;

    const produced =
      Number(
        selectedJob.producedQty
      ) || 0;

    const progress =
      planned > 0
        ? Math.min(
            Math.round(
              (produced / planned) * 100
            ),
            100
          )
        : 0;

    const updatedJob = {
      ...selectedJob,
      progress,
      downtime:
        Number(
          selectedJob.downtime
        ) || 0,
      lastUpdated: "Just now",
    };

    setJobs((current) =>
      current.map((job) =>
        job.id === updatedJob.id
          ? updatedJob
          : job
      )
    );

    setSelectedJob(null);

    setMessage({
      type: "success",
      text:
        "Work in progress updated successfully.",
    });
  };

  return (
    <div className="wip-page">
      {/* HEADER */}

      <section className="wip-header">
        <div>
          <p className="wip-eyebrow">
            Production
          </p>

          <h1>Work in Progress</h1>

          <p>
            Monitor active production jobs,
            remaining output, downtime,
            machine progress and readiness
            for quality inspection.
          </p>
        </div>

        <div className="wip-header-actions">
          <button
            type="button"
            className="wip-secondary-button"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCcw size={16} />
            Refresh
          </button>
        </div>
      </section>

      {/* MESSAGE */}

      {message && (
        <div
          className={`wip-message ${message.type}`}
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

      {/* SUMMARY */}

      <section className="wip-summary-grid">
        <WipSummaryCard
          icon={
            <Factory size={20} />
          }
          title="Running Jobs"
          value={runningCount}
          detail="Currently producing"
          type="running"
        />

        <WipSummaryCard
          icon={
            <PauseCircle
              size={20}
            />
          }
          title="Paused / Hold"
          value={pausedCount}
          detail="Require attention"
          type="paused"
        />

        <WipSummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          title="Ready for Quality"
          value={qualityReadyCount}
          detail="Awaiting inspection"
          type="quality"
        />

        <WipSummaryCard
          icon={
            <Gauge size={20} />
          }
          title="Remaining Output"
          value={`${totalRemaining.toFixed(
            2
          )} MT`}
          detail="Across active WIP"
          type="remaining"
        />
      </section>

      {/* ACTIVE WIP */}

      <section className="wip-card">
        <div className="wip-card-header">
          <div className="wip-card-icon">
            <Settings2 size={19} />
          </div>

          <div>
            <h2>
              Active Work in Progress
            </h2>

            <p>
              Current production status
              across machines and orders.
            </p>
          </div>
        </div>

        <div className="wip-toolbar">
          <div className="wip-search">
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

            <option value="Running">
              Running
            </option>

            <option value="Paused">
              Paused
            </option>

            <option value="On Hold">
              On Hold
            </option>

            <option value="Ready for Quality">
              Ready for Quality
            </option>
          </select>
        </div>

        <div className="wip-job-grid">
          {filteredJobs.map(
            (job) => (
              <WipJobCard
                key={job.id}
                job={job}
                onView={() =>
                  setSelectedJob(job)
                }
              />
            )
          )}
        </div>
      </section>

      {/* TABLE */}

      <section className="wip-card">
        <div className="wip-card-header">
          <div className="wip-card-icon">
            <Gauge size={19} />
          </div>

          <div>
            <h2>
              WIP Production Status
            </h2>

            <p>
              Detailed progress and output
              information for active jobs.
            </p>
          </div>
        </div>

        <div className="wip-table-wrapper">
          <table className="wip-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Machine</th>
                <th>Operator</th>
                <th>Planned</th>
                <th>Produced</th>
                <th>Remaining</th>
                <th>Progress</th>
                <th>Downtime</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Expected Completion</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.map(
                (job) => (
                  <WipTableRow
                    key={job.id}
                    job={job}
                    onView={() =>
                      setSelectedJob(job)
                    }
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* UPDATE MODAL */}

      {selectedJob && (
        <div
          className="wip-modal-backdrop"
          onClick={() =>
            setSelectedJob(null)
          }
        >
          <div
            className="wip-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="wip-modal-header">
              <div>
                <p>
                  WORK IN PROGRESS
                </p>

                <h2>
                  {selectedJob.orderNo}
                </h2>

                <span>
                  Update current production
                  progress and status.
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedJob(null)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="wip-modal-body">
              <WipSection
                icon={
                  <Factory size={18} />
                }
                title="Production Job"
                description="Order and machine information."
              >
                <div className="wip-form-grid">
                  <WipField label="Customer">
                    <input
                      value={
                        selectedJob.customer
                      }
                      readOnly
                    />
                  </WipField>

                  <WipField label="Machine">
                    <input
                      value={
                        selectedJob.machine
                      }
                      readOnly
                    />
                  </WipField>

                  <WipField
                    label="Product"
                    full
                  >
                    <input
                      value={
                        selectedJob.product
                      }
                      readOnly
                    />
                  </WipField>

                  <WipField label="Operator">
                    <input
                      value={
                        selectedJob.operator
                      }
                      readOnly
                    />
                  </WipField>

                  <WipField label="Shift">
                    <input
                      value={
                        selectedJob.shift
                      }
                      readOnly
                    />
                  </WipField>
                </div>
              </WipSection>

              <WipSection
                icon={
                  <Gauge size={18} />
                }
                title="Output Progress"
                description="Update actual produced quantity."
              >
                <div className="wip-form-grid">
                  <WipField label="Planned Quantity">
                    <input
                      value={`${selectedJob.plannedQty} ${selectedJob.unit}`}
                      readOnly
                    />
                  </WipField>

                  <WipField label="Produced Quantity">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={
                        selectedJob.producedQty
                      }
                      onChange={(event) =>
                        updateSelectedJob(
                          "producedQty",
                          event.target.value
                        )
                      }
                    />
                  </WipField>

                  <WipField label="Rejected Quantity">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={
                        selectedJob.rejectedQty
                      }
                      onChange={(event) =>
                        updateSelectedJob(
                          "rejectedQty",
                          event.target.value
                        )
                      }
                    />
                  </WipField>

                  <WipField label="Rework Quantity">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={
                        selectedJob.reworkQty
                      }
                      onChange={(event) =>
                        updateSelectedJob(
                          "reworkQty",
                          event.target.value
                        )
                      }
                    />
                  </WipField>
                </div>
              </WipSection>

              <WipSection
                icon={
                  <TimerReset
                    size={18}
                  />
                }
                title="Status & Timing"
                description="Track production status and downtime."
              >
                <div className="wip-form-grid">
                  <WipField label="Status">
                    <select
                      value={
                        selectedJob.status
                      }
                      onChange={(event) =>
                        updateSelectedJob(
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
                        On Hold
                      </option>

                      <option>
                        Ready for Quality
                      </option>
                    </select>
                  </WipField>

                  <WipField label="Downtime Minutes">
                    <input
                      type="number"
                      min="0"
                      value={
                        selectedJob.downtime
                      }
                      onChange={(event) =>
                        updateSelectedJob(
                          "downtime",
                          event.target.value
                        )
                      }
                    />
                  </WipField>

                  <WipField
                    label="Expected Completion"
                    full
                  >
                    <input
                      type="text"
                      value={
                        selectedJob.expectedCompletion
                      }
                      onChange={(event) =>
                        updateSelectedJob(
                          "expectedCompletion",
                          event.target.value
                        )
                      }
                    />
                  </WipField>

                  <WipField
                    label="WIP Remarks"
                    full
                  >
                    <textarea
                      value={
                        selectedJob.remarks
                      }
                      onChange={(event) =>
                        updateSelectedJob(
                          "remarks",
                          event.target.value
                        )
                      }
                      placeholder="Production progress, hold reason, downtime notes..."
                    />
                  </WipField>
                </div>
              </WipSection>
            </div>

            <div className="wip-modal-footer">
              <button
                type="button"
                className="wip-cancel-button"
                onClick={() =>
                  setSelectedJob(null)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="wip-save-button"
                onClick={
                  handleSaveUpdate
                }
              >
                <CheckCircle2
                  size={16}
                />
                Update WIP
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WipSummaryCard({
  icon,
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`wip-summary-card ${type}`}
    >
      <div className="wip-summary-icon">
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

function WipJobCard({
  job,
  onView,
}) {
  const remaining = Math.max(
    job.plannedQty -
      job.producedQty,
    0
  );

  return (
    <div className="wip-job-card">
      <div className="wip-job-top">
        <div>
          <span>{job.id}</span>
          <strong>
            {job.orderNo}
          </strong>
        </div>

        <StatusBadge
          status={job.status}
        />
      </div>

      <h4>{job.customer}</h4>

      <p>{job.product}</p>

      <div className="wip-progress-header">
        <span>Production Progress</span>
        <strong>
          {job.progress}%
        </strong>
      </div>

      <div className="wip-progress-track">
        <div
          className="wip-progress-fill"
          style={{
            width: `${job.progress}%`,
          }}
        />
      </div>

      <div className="wip-job-details">
        <WipDetail
          label="Machine"
          value={job.machine}
        />

        <WipDetail
          label="Produced"
          value={`${job.producedQty} ${job.unit}`}
        />

        <WipDetail
          label="Remaining"
          value={`${remaining.toFixed(
            2
          )} ${job.unit}`}
        />

        <WipDetail
          label="Downtime"
          value={`${job.downtime} min`}
        />
      </div>

      <button
        type="button"
        onClick={onView}
      >
        <Eye size={15} />
        View / Update WIP
      </button>
    </div>
  );
}

function WipTableRow({
  job,
  onView,
}) {
  const remaining = Math.max(
    job.plannedQty -
      job.producedQty,
    0
  );

  return (
    <tr>
      <td>
        <strong>
          {job.orderNo}
        </strong>
      </td>

      <td>{job.customer}</td>
      <td>{job.product}</td>
      <td>{job.machine}</td>
      <td>{job.operator}</td>

      <td>
        {job.plannedQty}{" "}
        {job.unit}
      </td>

      <td>
        {job.producedQty}{" "}
        {job.unit}
      </td>

      <td>
        {remaining.toFixed(2)}{" "}
        {job.unit}
      </td>

      <td>
        <div className="wip-table-progress">
          <div>
            <span
              style={{
                width: `${job.progress}%`,
              }}
            />
          </div>

          <strong>
            {job.progress}%
          </strong>
        </div>
      </td>

      <td>
        {job.downtime} min
      </td>

      <td>
        <PriorityBadge
          priority={job.priority}
        />
      </td>

      <td>
        <StatusBadge
          status={job.status}
        />
      </td>

      <td>
        {job.expectedCompletion}
      </td>

      <td>
        <button
          type="button"
          className="wip-table-view-button"
          onClick={onView}
        >
          <Eye size={14} />
          View
        </button>
      </td>
    </tr>
  );
}

function PriorityBadge({
  priority,
}) {
  return (
    <span
      className={`wip-priority ${priority.toLowerCase()}`}
    >
      {priority}
    </span>
  );
}

function StatusBadge({
  status,
}) {
  const statusClass = status
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`wip-status ${statusClass}`}
    >
      {status}
    </span>
  );
}

function WipDetail({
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

function WipSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="wip-section">
      <div className="wip-section-heading">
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

function WipField({
  label,
  full,
  children,
}) {
  return (
    <label
      className={`wip-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

export default WorkInProgressPage;