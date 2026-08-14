import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Factory,
  Plus,
  RefreshCcw,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";

import "../../styles/production/qualityCheck.css";

const initialQualityRecords = [
  {
    id: "QC-260814-001",
    orderNo: "ORD-2026-186",
    customer: "Sharma Industries",
    product: "PP Rod 50mm",
    machine: "EX-04",
    operator: "Ramesh Patel",
    producedQty: "520 KG",
    inspectedQty: "520 KG",
    acceptedQty: "510 KG",
    rejectedQty: "10 KG",
    reworkQty: "0 KG",
    defect: "Surface Finish",
    status: "Accepted",
    inspector: "Amit Shah",
    inspectionTime: "14 Aug 2026 · 11:20 AM",
    remarks: "Minor surface variation separated.",
  },
  {
    id: "QC-260814-002",
    orderNo: "ORD-2026-183",
    customer: "ABC Plastics",
    product: "PP Sheet 8mm",
    machine: "EX-11",
    operator: "Ketan Parmar",
    producedQty: "410 KG",
    inspectedQty: "410 KG",
    acceptedQty: "380 KG",
    rejectedQty: "5 KG",
    reworkQty: "25 KG",
    defect: "Thickness Variation",
    status: "Rework",
    inspector: "Amit Shah",
    inspectionTime: "14 Aug 2026 · 10:05 AM",
    remarks: "25 KG sent for thickness correction.",
  },
  {
    id: "QC-260813-018",
    orderNo: "ORD-2026-177",
    customer: "Prime Polymer",
    product: "HDPE Rod 75mm",
    machine: "EX-07",
    operator: "Mahesh Solanki",
    producedQty: "640 KG",
    inspectedQty: "640 KG",
    acceptedQty: "640 KG",
    rejectedQty: "0 KG",
    reworkQty: "0 KG",
    defect: "None",
    status: "Accepted",
    inspector: "Nirav Desai",
    inspectionTime: "13 Aug 2026 · 05:40 PM",
    remarks: "Batch cleared for dispatch.",
  },
  {
    id: "QC-260813-017",
    orderNo: "ORD-2026-170",
    customer: "Kohinoor Corp.",
    product: "Nylon Rod 40mm",
    machine: "EX-02",
    operator: "Suresh Chauhan",
    producedQty: "250 KG",
    inspectedQty: "250 KG",
    acceptedQty: "215 KG",
    rejectedQty: "35 KG",
    reworkQty: "0 KG",
    defect: "Diameter Out of Tolerance",
    status: "Rejected",
    inspector: "Nirav Desai",
    inspectionTime: "13 Aug 2026 · 03:15 PM",
    remarks: "Rejected material isolated for review.",
  },
];

const pendingJobs = [
  {
    orderNo: "ORD-2026-191",
    customer: "Galaxy Engineering",
    product: "PP Rod 80mm",
    machine: "EX-06",
    operator: "Vijay Patel",
    producedQty: "480 KG",
    priority: "Critical",
  },
  {
    orderNo: "ORD-2026-189",
    customer: "Narmada Traders",
    product: "HDPE Sheet 10mm",
    machine: "EX-13",
    operator: "Jignesh Shah",
    producedQty: "360 KG",
    priority: "Urgent",
  },
  {
    orderNo: "ORD-2026-187",
    customer: "Metro Polymers",
    product: "Nylon Rod 60mm",
    machine: "EX-09",
    operator: "Paresh Parmar",
    producedQty: "290 KG",
    priority: "Normal",
  },
];

const emptyForm = {
  orderNo: "",
  customer: "",
  product: "",
  machine: "",
  operator: "",
  producedQty: "",
  inspectedQty: "",
  acceptedQty: "",
  rejectedQty: "",
  reworkQty: "",
  defect: "None",
  status: "Accepted",
  inspector: "",
  remarks: "",
};

function QualityCheckPage() {
  const [qualityRecords, setQualityRecords] =
    useState(initialQualityRecords);

  const [modalOpen, setModalOpen] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [qualityForm, setQualityForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    return {
      pending: pendingJobs.length,
      accepted: qualityRecords.filter(
        (record) => record.status === "Accepted"
      ).length,
      rework: qualityRecords.filter(
        (record) => record.status === "Rework"
      ).length,
      rejected: qualityRecords.filter(
        (record) => record.status === "Rejected"
      ).length,
    };
  }, [qualityRecords]);

  const filteredRecords = useMemo(() => {
    const query = searchTerm
      .trim()
      .toLowerCase();

    return qualityRecords.filter((record) => {
      const matchesSearch =
        !query ||
        record.orderNo
          .toLowerCase()
          .includes(query) ||
        record.customer
          .toLowerCase()
          .includes(query) ||
        record.product
          .toLowerCase()
          .includes(query) ||
        record.machine
          .toLowerCase()
          .includes(query) ||
        record.inspector
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        record.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [
    qualityRecords,
    searchTerm,
    statusFilter,
  ]);

  const handleRefresh = () => {
    window.location.reload();
  };

  const handleOpenModal = () => {
    setQualityForm(emptyForm);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleFormChange = (
    field,
    value
  ) => {
    setQualityForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSelectOrder = (orderNo) => {
    const selectedJob =
      pendingJobs.find(
        (job) => job.orderNo === orderNo
      );

    setQualityForm((current) => ({
      ...current,
      orderNo,
      customer:
        selectedJob?.customer || "",
      product:
        selectedJob?.product || "",
      machine:
        selectedJob?.machine || "",
      operator:
        selectedJob?.operator || "",
      producedQty:
        selectedJob?.producedQty || "",
      inspectedQty:
        selectedJob?.producedQty || "",
    }));
  };

  const openJobInspection = (job) => {
    setQualityForm({
      ...emptyForm,
      orderNo: job.orderNo,
      customer: job.customer,
      product: job.product,
      machine: job.machine,
      operator: job.operator,
      producedQty: job.producedQty,
      inspectedQty: job.producedQty,
    });

    setModalOpen(true);
  };

  const handleSaveQuality = () => {
    if (!qualityForm.orderNo) {
      alert("Please select an order.");
      return;
    }

    if (!qualityForm.inspector.trim()) {
      alert(
        "Please enter inspector name."
      );
      return;
    }

    if (!qualityForm.inspectedQty.trim()) {
      alert(
        "Please enter inspected quantity."
      );
      return;
    }

    const newRecord = {
      id: `QC-${Date.now()}`,
      ...qualityForm,
      acceptedQty:
        qualityForm.acceptedQty ||
        "0 KG",
      rejectedQty:
        qualityForm.rejectedQty ||
        "0 KG",
      reworkQty:
        qualityForm.reworkQty ||
        "0 KG",
      inspectionTime:
        new Date().toLocaleString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }
        ),
    };

    setQualityRecords((current) => [
      newRecord,
      ...current,
    ]);

    setQualityForm(emptyForm);
    setModalOpen(false);

    alert(
      "Quality inspection recorded successfully."
    );
  };

  return (
    <div className="quality-page">
      {/* HEADER */}

      <section className="quality-header">
        <div>
          <p className="quality-eyebrow">
            Production
          </p>

          <h1>Quality Check</h1>

          <p>
            Inspect completed production,
            record quality results and approve
            material before dispatch.
          </p>
        </div>

        <div className="quality-header-actions">
          <button
            type="button"
            className="quality-secondary-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="quality-primary-button"
            onClick={handleOpenModal}
          >
            <Plus size={16} />
            Record Quality Check
          </button>
        </div>
      </section>

      {/* SUMMARY */}

      <section className="quality-summary-grid">
        <QualitySummaryCard
          title="Pending Inspection"
          value={summary.pending}
          description="Waiting for QC"
          type="pending"
          icon={<Clock3 size={20} />}
        />

        <QualitySummaryCard
          title="Accepted"
          value={summary.accepted}
          description="Quality cleared"
          type="accepted"
          icon={
            <CheckCircle2 size={20} />
          }
        />

        <QualitySummaryCard
          title="Rework"
          value={summary.rework}
          description="Correction required"
          type="rework"
          icon={<RotateCcw size={20} />}
        />

        <QualitySummaryCard
          title="Rejected"
          value={summary.rejected}
          description="Material rejected"
          type="rejected"
          icon={<XCircle size={20} />}
        />
      </section>

      {/* MAIN AREA */}

      <section className="quality-main-grid">
        {/* WAITING JOBS */}

        <div className="quality-panel quality-pending-panel">
          <div className="quality-panel-header">
            <div>
              <h2>
                Waiting for Quality Check
              </h2>

              <p>
                Production batches requiring
                inspection.
              </p>
            </div>

            <span className="quality-count-badge">
              {pendingJobs.length} Jobs
            </span>
          </div>

          <div className="quality-job-list">
            {pendingJobs.map((job) => (
              <QualityJobCard
                key={job.orderNo}
                job={job}
                onInspect={() =>
                  openJobInspection(job)
                }
              />
            ))}
          </div>
        </div>

        {/* QUALITY OVERVIEW */}

        <div className="quality-panel quality-overview-panel">
          <div className="quality-panel-header">
            <div>
              <h2>
                Quality Performance
              </h2>

              <p>
                Current inspection outcome.
              </p>
            </div>
          </div>

          <div className="quality-performance">
            <div className="quality-donut">
              <div className="quality-donut-center">
                <ShieldCheck size={22} />

                <strong>94.8%</strong>

                <span>
                  Acceptance Rate
                </span>
              </div>
            </div>

            <div className="quality-performance-list">
              <PerformanceRow
                label="Accepted"
                value="94.8%"
                type="accepted"
              />

              <PerformanceRow
                label="Rework"
                value="3.4%"
                type="rework"
              />

              <PerformanceRow
                label="Rejected"
                value="1.8%"
                type="rejected"
              />
            </div>
          </div>

          <div className="quality-inspection-stats">
            <div>
              <span>
                Inspected Today
              </span>
              <strong>1,820 KG</strong>
            </div>

            <div>
              <span>
                Accepted Today
              </span>
              <strong>1,725 KG</strong>
            </div>
          </div>
        </div>
      </section>

      {/* RECORDS */}

      <section className="quality-panel quality-records-panel">
        <div className="quality-records-header">
          <div>
            <h2>
              Recent Quality Records
            </h2>

            <p>
              Complete inspection history for
              production batches.
            </p>
          </div>

          <div className="quality-table-tools">
            <div className="quality-search">
              <Search size={16} />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value
                  )
                }
                placeholder="Search order, customer, product..."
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

              <option value="Accepted">
                Accepted
              </option>

              <option value="Rework">
                Rework
              </option>

              <option value="Rejected">
                Rejected
              </option>
            </select>
          </div>
        </div>

        <div className="quality-table-wrapper">
          <table className="quality-table">
            <thead>
              <tr>
                <th>QC No.</th>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Machine</th>
                <th>Operator</th>
                <th>Produced</th>
                <th>Inspected</th>
                <th>Accepted</th>
                <th>Rejected</th>
                <th>Rework</th>
                <th>Defect</th>
                <th>Status</th>
                <th>Inspector</th>
                <th>Inspection Time</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map(
                (record) => (
                  <QualityRecordRow
                    key={record.id}
                    record={record}
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ALERTS */}

      <section className="quality-bottom-grid">
        <div className="quality-panel">
          <div className="quality-panel-header">
            <div>
              <h2>
                Quality Attention
              </h2>

              <p>
                Items requiring management
                attention.
              </p>
            </div>
          </div>

          <QualityAlert
            type="danger"
            icon={
              <AlertTriangle size={17} />
            }
            title="Diameter variation detected"
            detail="ORD-2026-170 · Nylon Rod 40mm · 35 KG rejected."
          />

          <QualityAlert
            type="warning"
            icon={<RotateCcw size={17} />}
            title="Rework currently pending"
            detail="ORD-2026-183 · 25 KG requires thickness correction."
          />

          <QualityAlert
            type="info"
            icon={
              <ClipboardCheck size={17} />
            }
            title="3 batches waiting for inspection"
            detail="Quality approval is required before these batches can move forward."
          />
        </div>

        <div className="quality-panel">
          <div className="quality-panel-header">
            <div>
              <h2>
                Inspection Snapshot
              </h2>

              <p>
                Today's production quality
                summary.
              </p>
            </div>
          </div>

          <SnapshotRow
            label="Total Produced"
            value="1,920 KG"
          />

          <SnapshotRow
            label="Total Inspected"
            value="1,820 KG"
          />

          <SnapshotRow
            label="Accepted Material"
            value="1,725 KG"
            type="accepted"
          />

          <SnapshotRow
            label="Rework Material"
            value="60 KG"
            type="rework"
          />

          <SnapshotRow
            label="Rejected Material"
            value="35 KG"
            type="rejected"
          />
        </div>
      </section>

      {/* MODAL */}

      {modalOpen && (
        <div
          className="quality-modal-backdrop"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              handleCloseModal();
            }
          }}
        >
          <div className="quality-modal">
            <div className="quality-modal-header">
              <div>
                <p>Production Quality</p>

                <h2>
                  Record Quality Check
                </h2>

                <span>
                  Enter inspection results for
                  the completed production batch.
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close quality modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="quality-modal-body">
              <div className="quality-form-section">
                <div className="quality-section-title">
                  <Factory size={17} />

                  <div>
                    <h3>
                      Production Batch
                    </h3>

                    <p>
                      Select the production job
                      being inspected.
                    </p>
                  </div>
                </div>

                <label className="quality-form-field">
                  <span>
                    Order Number *
                  </span>

                  <select
                    value={
                      qualityForm.orderNo
                    }
                    onChange={(event) =>
                      handleSelectOrder(
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Select production order
                    </option>

                    {pendingJobs.map(
                      (job) => (
                        <option
                          key={job.orderNo}
                          value={job.orderNo}
                        >
                          {job.orderNo} —{" "}
                          {job.customer}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <div className="quality-form-grid">
                  <QualityReadOnlyField
                    label="Customer"
                    value={
                      qualityForm.customer
                    }
                  />

                  <QualityReadOnlyField
                    label="Product"
                    value={
                      qualityForm.product
                    }
                  />

                  <QualityReadOnlyField
                    label="Machine"
                    value={
                      qualityForm.machine
                    }
                  />

                  <QualityReadOnlyField
                    label="Operator"
                    value={
                      qualityForm.operator
                    }
                  />

                  <QualityReadOnlyField
                    label="Produced Quantity"
                    value={
                      qualityForm.producedQty
                    }
                  />
                </div>
              </div>

              <div className="quality-form-section">
                <div className="quality-section-title">
                  <ClipboardCheck size={17} />

                  <div>
                    <h3>
                      Inspection Result
                    </h3>

                    <p>
                      Record inspected,
                      accepted and rejected
                      quantities.
                    </p>
                  </div>
                </div>

                <div className="quality-form-grid">
                  <QualityInput
                    label="Inspected Quantity *"
                    value={
                      qualityForm.inspectedQty
                    }
                    placeholder="e.g. 480 KG"
                    onChange={(value) =>
                      handleFormChange(
                        "inspectedQty",
                        value
                      )
                    }
                  />

                  <QualityInput
                    label="Accepted Quantity"
                    value={
                      qualityForm.acceptedQty
                    }
                    placeholder="e.g. 470 KG"
                    onChange={(value) =>
                      handleFormChange(
                        "acceptedQty",
                        value
                      )
                    }
                  />

                  <QualityInput
                    label="Rejected Quantity"
                    value={
                      qualityForm.rejectedQty
                    }
                    placeholder="e.g. 5 KG"
                    onChange={(value) =>
                      handleFormChange(
                        "rejectedQty",
                        value
                      )
                    }
                  />

                  <QualityInput
                    label="Rework Quantity"
                    value={
                      qualityForm.reworkQty
                    }
                    placeholder="e.g. 5 KG"
                    onChange={(value) =>
                      handleFormChange(
                        "reworkQty",
                        value
                      )
                    }
                  />
                </div>
              </div>

              <div className="quality-form-section">
                <div className="quality-section-title">
                  <ShieldCheck size={17} />

                  <div>
                    <h3>
                      Quality Decision
                    </h3>

                    <p>
                      Record defect details and
                      final QC status.
                    </p>
                  </div>
                </div>

                <div className="quality-form-grid">
                  <label className="quality-form-field">
                    <span>
                      Defect Type
                    </span>

                    <select
                      value={
                        qualityForm.defect
                      }
                      onChange={(event) =>
                        handleFormChange(
                          "defect",
                          event.target.value
                        )
                      }
                    >
                      <option>
                        None
                      </option>

                      <option>
                        Diameter Out of Tolerance
                      </option>

                      <option>
                        Thickness Variation
                      </option>

                      <option>
                        Surface Finish
                      </option>

                      <option>
                        Colour Variation
                      </option>

                      <option>
                        Length Variation
                      </option>

                      <option>
                        Bubble / Void
                      </option>

                      <option>
                        Bend / Warpage
                      </option>

                      <option>
                        Material Contamination
                      </option>

                      <option>
                        Other
                      </option>
                    </select>
                  </label>

                  <label className="quality-form-field">
                    <span>
                      Quality Status *
                    </span>

                    <select
                      value={
                        qualityForm.status
                      }
                      onChange={(event) =>
                        handleFormChange(
                          "status",
                          event.target.value
                        )
                      }
                    >
                      <option value="Accepted">
                        Accepted
                      </option>

                      <option value="Rework">
                        Rework
                      </option>

                      <option value="Rejected">
                        Rejected
                      </option>
                    </select>
                  </label>

                  <QualityInput
                    label="Inspector *"
                    value={
                      qualityForm.inspector
                    }
                    placeholder="Inspector name"
                    onChange={(value) =>
                      handleFormChange(
                        "inspector",
                        value
                      )
                    }
                  />
                </div>

                <label className="quality-form-field">
                  <span>
                    Quality Remarks
                  </span>

                  <textarea
                    value={
                      qualityForm.remarks
                    }
                    onChange={(event) =>
                      handleFormChange(
                        "remarks",
                        event.target.value
                      )
                    }
                    placeholder="Enter observations, defect details, rework instructions or approval notes..."
                  />
                </label>
              </div>
            </div>

            <div className="quality-modal-footer">
              <button
                type="button"
                className="quality-cancel-button"
                onClick={handleCloseModal}
              >
                Cancel
              </button>

              <button
                type="button"
                className="quality-save-button"
                onClick={
                  handleSaveQuality
                }
              >
                <CheckCircle2 size={16} />
                Save Quality Check
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function QualitySummaryCard({
  title,
  value,
  description,
  type,
  icon,
}) {
  return (
    <div
      className={`quality-summary-card ${type}`}
    >
      <div
        className={`quality-summary-icon ${type}`}
      >
        {icon}
      </div>

      <div>
        <p>{title}</p>

        <h3>{value}</h3>

        <span>{description}</span>
      </div>
    </div>
  );
}

function QualityJobCard({
  job,
  onInspect,
}) {
  return (
    <div className="quality-job-card">
      <div className="quality-job-top">
        <div>
          <strong>
            {job.orderNo}
          </strong>

          <h3>{job.customer}</h3>
        </div>

        <span
          className={`quality-priority ${job.priority.toLowerCase()}`}
        >
          {job.priority}
        </span>
      </div>

      <div className="quality-job-product">
        {job.product}
      </div>

      <div className="quality-job-details">
        <div>
          <span>Machine</span>
          <strong>
            {job.machine}
          </strong>
        </div>

        <div>
          <span>Operator</span>
          <strong>
            {job.operator}
          </strong>
        </div>

        <div>
          <span>Produced</span>
          <strong>
            {job.producedQty}
          </strong>
        </div>
      </div>

      <button
        type="button"
        onClick={onInspect}
      >
        <ClipboardCheck size={15} />
        Inspect Batch
      </button>
    </div>
  );
}

function PerformanceRow({
  label,
  value,
  type,
}) {
  return (
    <div className="quality-performance-row">
      <div>
        <span
          className={`quality-performance-dot ${type}`}
        />

        {label}
      </div>

      <strong>{value}</strong>
    </div>
  );
}

function QualityRecordRow({
  record,
}) {
  return (
    <tr>
      <td>
        <strong>{record.id}</strong>
      </td>

      <td>
        <strong>
          {record.orderNo}
        </strong>
      </td>

      <td>{record.customer}</td>
      <td>{record.product}</td>
      <td>{record.machine}</td>
      <td>{record.operator}</td>
      <td>{record.producedQty}</td>
      <td>{record.inspectedQty}</td>
      <td>{record.acceptedQty}</td>
      <td>{record.rejectedQty}</td>
      <td>{record.reworkQty}</td>
      <td>{record.defect}</td>

      <td>
        <span
          className={`quality-status ${record.status
            .toLowerCase()
            .replaceAll(" ", "-")}`}
        >
          {record.status}
        </span>
      </td>

      <td>{record.inspector}</td>

      <td>
        {record.inspectionTime}
      </td>
    </tr>
  );
}

function QualityAlert({
  icon,
  title,
  detail,
  type,
}) {
  return (
    <div className="quality-alert-row">
      <div
        className={`quality-alert-icon ${type}`}
      >
        {icon}
      </div>

      <div>
        <h4>{title}</h4>
        <p>{detail}</p>
      </div>
    </div>
  );
}

function SnapshotRow({
  label,
  value,
  type = "",
}) {
  return (
    <div className="quality-snapshot-row">
      <span>{label}</span>

      <strong className={type}>
        {value}
      </strong>
    </div>
  );
}

function QualityReadOnlyField({
  label,
  value,
}) {
  return (
    <label className="quality-form-field">
      <span>{label}</span>

      <input
        type="text"
        value={value}
        readOnly
        placeholder="Auto-filled"
      />
    </label>
  );
}

function QualityInput({
  label,
  value,
  placeholder,
  onChange,
}) {
  return (
    <label className="quality-form-field">
      <span>{label}</span>

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) =>
          onChange(event.target.value)
        }
      />
    </label>
  );
}

export default QualityCheckPage;