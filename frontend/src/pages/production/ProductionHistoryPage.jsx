import { useMemo, useState } from "react";

import {
  BarChart3,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  Factory,
  RefreshCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import "../../styles/production/productionHistory.css";

const initialHistory = [
  {
    id: "PH-2026-0814-001",
    orderNo: "ORD-2026-186",
    customer: "Sharma Industries",
    product: "PP Rod 50mm",
    material: "Polypropylene",
    machine: "EX-04",
    operator: "Ramesh Patel",
    plannedQty: 520,
    producedQty: 515,
    acceptedQty: 505,
    rejectedQty: 10,
    reworkQty: 0,
    unit: "KG",
    rawMaterialUsed: "535 KG",
    startTime: "14 Aug 2026 · 08:00 AM",
    endTime: "14 Aug 2026 · 04:20 PM",
    duration: "8h 20m",
    efficiency: 97,
    qualityStatus: "Accepted",
    status: "Completed",
    remarks:
      "Production completed within planned schedule.",
  },
  {
    id: "PH-2026-0814-002",
    orderNo: "ORD-2026-183",
    customer: "ABC Plastics",
    product: "PP Sheet 8mm",
    material: "Polypropylene",
    machine: "EX-11",
    operator: "Ketan Parmar",
    plannedQty: 410,
    producedQty: 405,
    acceptedQty: 380,
    rejectedQty: 5,
    reworkQty: 20,
    unit: "KG",
    rawMaterialUsed: "424 KG",
    startTime: "14 Aug 2026 · 07:15 AM",
    endTime: "14 Aug 2026 · 03:45 PM",
    duration: "8h 30m",
    efficiency: 93,
    qualityStatus: "Rework",
    status: "Completed",
    remarks:
      "Minor thickness variation sent for rework.",
  },
  {
    id: "PH-2026-0813-011",
    orderNo: "ORD-2026-177",
    customer: "Prime Polymer",
    product: "HDPE Rod 75mm",
    material: "HDPE",
    machine: "EX-07",
    operator: "Mahesh Solanki",
    plannedQty: 640,
    producedQty: 642,
    acceptedQty: 640,
    rejectedQty: 2,
    reworkQty: 0,
    unit: "KG",
    rawMaterialUsed: "660 KG",
    startTime: "13 Aug 2026 · 08:25 AM",
    endTime: "13 Aug 2026 · 06:10 PM",
    duration: "9h 45m",
    efficiency: 99,
    qualityStatus: "Accepted",
    status: "Completed",
    remarks:
      "Batch completed with strong output efficiency.",
  },
  {
    id: "PH-2026-0813-010",
    orderNo: "ORD-2026-170",
    customer: "Kohinoor Corp.",
    product: "Nylon Rod 40mm",
    material: "Nylon",
    machine: "EX-02",
    operator: "Suresh Chauhan",
    plannedQty: 250,
    producedQty: 247,
    acceptedQty: 212,
    rejectedQty: 35,
    reworkQty: 0,
    unit: "KG",
    rawMaterialUsed: "263 KG",
    startTime: "13 Aug 2026 · 09:00 AM",
    endTime: "13 Aug 2026 · 03:05 PM",
    duration: "6h 05m",
    efficiency: 84,
    qualityStatus: "Rejected",
    status: "Completed",
    remarks:
      "Diameter variation caused higher rejection.",
  },
  {
    id: "PH-2026-0812-008",
    orderNo: "ORD-2026-165",
    customer: "Galaxy Engineering",
    product: "HDPE Sheet 10mm",
    material: "HDPE",
    machine: "EX-13",
    operator: "Jignesh Shah",
    plannedQty: 380,
    producedQty: 378,
    acceptedQty: 374,
    rejectedQty: 4,
    reworkQty: 0,
    unit: "KG",
    rawMaterialUsed: "392 KG",
    startTime: "12 Aug 2026 · 08:10 AM",
    endTime: "12 Aug 2026 · 05:20 PM",
    duration: "9h 10m",
    efficiency: 98,
    qualityStatus: "Accepted",
    status: "Completed",
    remarks:
      "Production completed with normal wastage.",
  },
];

function ProductionHistoryPage() {
  const [records] = useState(
    initialHistory
  );

  const [search, setSearch] =
    useState("");

  const [machineFilter, setMachineFilter] =
    useState("All");

  const [qualityFilter, setQualityFilter] =
    useState("All");

  const [selectedRecord, setSelectedRecord] =
    useState(null);

  const summary = useMemo(() => {
    const totalProduced =
      records.reduce(
        (total, record) =>
          total + record.producedQty,
        0
      );

    const totalRejected =
      records.reduce(
        (total, record) =>
          total + record.rejectedQty,
        0
      );

    const averageEfficiency =
      records.length > 0
        ? Math.round(
            records.reduce(
              (total, record) =>
                total +
                record.efficiency,
              0
            ) / records.length
          )
        : 0;

    return {
      completed: records.length,
      produced: totalProduced,
      rejected: totalRejected,
      efficiency: averageEfficiency,
    };
  }, [records]);

  const machines = useMemo(
    () => [
      "All",
      ...new Set(
        records.map(
          (record) => record.machine
        )
      ),
    ],
    [records]
  );

  const filteredRecords = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return records.filter(
      (record) => {
        const matchesSearch =
          !query ||
          [
            record.orderNo,
            record.customer,
            record.product,
            record.material,
            record.machine,
            record.operator,
          ].some((value) =>
            value
              .toLowerCase()
              .includes(query)
          );

        const matchesMachine =
          machineFilter === "All" ||
          record.machine === machineFilter;

        const matchesQuality =
          qualityFilter === "All" ||
          record.qualityStatus ===
            qualityFilter;

        return (
          matchesSearch &&
          matchesMachine &&
          matchesQuality
        );
      }
    );
  }, [
    records,
    search,
    machineFilter,
    qualityFilter,
  ]);

  const handleResetFilters = () => {
    setSearch("");
    setMachineFilter("All");
    setQualityFilter("All");
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="production-history-page">
      <section className="production-history-header">
        <div>
          <p className="production-history-eyebrow">
            Production
          </p>

          <h1>
            Production History
          </h1>

          <p>
            Review completed production
            records, output, machine
            performance, quality results and
            historical manufacturing data.
          </p>
        </div>

        <div className="production-history-header-actions">
          <button
            type="button"
            className="production-history-secondary-button"
            onClick={handleRefresh}
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="production-history-export-button"
          >
            <Download size={16} />
            Export History
          </button>
        </div>
      </section>

      <section className="production-history-summary-grid">
        <HistorySummaryCard
          icon={<CheckCircle2 size={20} />}
          title="Completed Jobs"
          value={summary.completed}
          detail="Production records"
          type="completed"
        />

        <HistorySummaryCard
          icon={<Factory size={20} />}
          title="Total Produced"
          value={`${summary.produced.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Recorded output"
          type="produced"
        />

        <HistorySummaryCard
          icon={<BarChart3 size={20} />}
          title="Average Efficiency"
          value={`${summary.efficiency}%`}
          detail="Across recorded jobs"
          type="efficiency"
        />

        <HistorySummaryCard
          icon={<Clock3 size={20} />}
          title="Rejected Output"
          value={`${summary.rejected} KG`}
          detail="Across completed production"
          type="rejected"
        />
      </section>

      <section className="production-history-card">
        <div className="production-history-card-header">
          <div className="production-history-card-icon">
            <SlidersHorizontal size={19} />
          </div>

          <div>
            <h2>
              Production Records
            </h2>

            <p>
              Search and filter historical
              manufacturing activity.
            </p>
          </div>
        </div>

        <div className="production-history-toolbar">
          <div className="production-history-search">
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
            value={machineFilter}
            onChange={(event) =>
              setMachineFilter(
                event.target.value
              )
            }
          >
            {machines.map(
              (machine) => (
                <option
                  key={machine}
                  value={machine}
                >
                  {machine === "All"
                    ? "All Machines"
                    : machine}
                </option>
              )
            )}
          </select>

          <select
            value={qualityFilter}
            onChange={(event) =>
              setQualityFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Quality Results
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

          <button
            type="button"
            className="production-history-reset-button"
            onClick={handleResetFilters}
          >
            Reset
          </button>
        </div>

        <div className="production-history-table-wrapper">
          <table className="production-history-table">
            <thead>
              <tr>
                <th>Record ID</th>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Machine</th>
                <th>Operator</th>
                <th>Planned</th>
                <th>Produced</th>
                <th>Accepted</th>
                <th>Rejected</th>
                <th>Rework</th>
                <th>Raw Material</th>
                <th>Duration</th>
                <th>Efficiency</th>
                <th>Quality</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map(
                (record) => (
                  <HistoryRow
                    key={record.id}
                    record={record}
                    onView={() =>
                      setSelectedRecord(
                        record
                      )
                    }
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedRecord && (
        <div
          className="production-history-modal-backdrop"
          onClick={() =>
            setSelectedRecord(null)
          }
        >
          <div
            className="production-history-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="production-history-modal-header">
              <div>
                <p>
                  PRODUCTION HISTORY
                </p>

                <h2>
                  {selectedRecord.orderNo}
                </h2>

                <span>
                  Complete manufacturing
                  record and production result.
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedRecord(null)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="production-history-modal-body">
              <HistorySection
                title="Order & Product"
                icon={<Factory size={18} />}
              >
                <div className="production-history-detail-grid">
                  <HistoryDetail
                    label="Record ID"
                    value={
                      selectedRecord.id
                    }
                  />

                  <HistoryDetail
                    label="Customer"
                    value={
                      selectedRecord.customer
                    }
                  />

                  <HistoryDetail
                    label="Product"
                    value={
                      selectedRecord.product
                    }
                  />

                  <HistoryDetail
                    label="Material"
                    value={
                      selectedRecord.material
                    }
                  />
                </div>
              </HistorySection>

              <HistorySection
                title="Production Details"
                icon={<BarChart3 size={18} />}
              >
                <div className="production-history-detail-grid">
                  <HistoryDetail
                    label="Machine"
                    value={
                      selectedRecord.machine
                    }
                  />

                  <HistoryDetail
                    label="Operator"
                    value={
                      selectedRecord.operator
                    }
                  />

                  <HistoryDetail
                    label="Planned Quantity"
                    value={`${selectedRecord.plannedQty} ${selectedRecord.unit}`}
                  />

                  <HistoryDetail
                    label="Produced Quantity"
                    value={`${selectedRecord.producedQty} ${selectedRecord.unit}`}
                  />

                  <HistoryDetail
                    label="Accepted Quantity"
                    value={`${selectedRecord.acceptedQty} ${selectedRecord.unit}`}
                  />

                  <HistoryDetail
                    label="Rejected Quantity"
                    value={`${selectedRecord.rejectedQty} ${selectedRecord.unit}`}
                  />

                  <HistoryDetail
                    label="Rework Quantity"
                    value={`${selectedRecord.reworkQty} ${selectedRecord.unit}`}
                  />

                  <HistoryDetail
                    label="Raw Material Used"
                    value={
                      selectedRecord.rawMaterialUsed
                    }
                  />
                </div>
              </HistorySection>

              <HistorySection
                title="Time & Performance"
                icon={<Clock3 size={18} />}
              >
                <div className="production-history-detail-grid">
                  <HistoryDetail
                    label="Production Start"
                    value={
                      selectedRecord.startTime
                    }
                  />

                  <HistoryDetail
                    label="Production Completion"
                    value={
                      selectedRecord.endTime
                    }
                  />

                  <HistoryDetail
                    label="Duration"
                    value={
                      selectedRecord.duration
                    }
                  />

                  <HistoryDetail
                    label="Efficiency"
                    value={`${selectedRecord.efficiency}%`}
                  />
                </div>
              </HistorySection>

              <HistorySection
                title="Quality & Completion"
                icon={
                  <CheckCircle2 size={18} />
                }
              >
                <div className="production-history-detail-grid">
                  <HistoryDetail
                    label="Quality Result"
                    value={
                      selectedRecord.qualityStatus
                    }
                  />

                  <HistoryDetail
                    label="Production Status"
                    value={
                      selectedRecord.status
                    }
                  />
                </div>

                <div className="production-history-remarks">
                  <span>
                    Production Remarks
                  </span>

                  <p>
                    {selectedRecord.remarks}
                  </p>
                </div>
              </HistorySection>
            </div>

            <div className="production-history-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedRecord(null)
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

function HistorySummaryCard({
  icon,
  title,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`production-history-summary-card ${type}`}
    >
      <div className="production-history-summary-icon">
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

function HistoryRow({
  record,
  onView,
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

      <td>
        {record.plannedQty}{" "}
        {record.unit}
      </td>

      <td>
        {record.producedQty}{" "}
        {record.unit}
      </td>

      <td>
        {record.acceptedQty}{" "}
        {record.unit}
      </td>

      <td>
        {record.rejectedQty}{" "}
        {record.unit}
      </td>

      <td>
        {record.reworkQty}{" "}
        {record.unit}
      </td>

      <td>
        {record.rawMaterialUsed}
      </td>

      <td>{record.duration}</td>

      <td>
        <div className="production-history-efficiency">
          <div>
            <span
              style={{
                width: `${record.efficiency}%`,
              }}
            />
          </div>

          <strong>
            {record.efficiency}%
          </strong>
        </div>
      </td>

      <td>
        <QualityBadge
          status={
            record.qualityStatus
          }
        />
      </td>

      <td>
        <span className="production-history-status">
          {record.status}
        </span>
      </td>

      <td>
        <button
          type="button"
          className="production-history-view-button"
          onClick={onView}
        >
          <Eye size={14} />
          View
        </button>
      </td>
    </tr>
  );
}

function QualityBadge({
  status,
}) {
  return (
    <span
      className={`production-history-quality ${status.toLowerCase()}`}
    >
      {status}
    </span>
  );
}

function HistorySection({
  title,
  icon,
  children,
}) {
  return (
    <section className="production-history-section">
      <div className="production-history-section-header">
        <div>{icon}</div>

        <h3>{title}</h3>
      </div>

      {children}
    </section>
  );
}

function HistoryDetail({
  label,
  value,
}) {
  return (
    <div className="production-history-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default ProductionHistoryPage;