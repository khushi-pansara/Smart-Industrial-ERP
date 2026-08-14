import { useMemo, useState } from "react";

import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Clock3,
  FileWarning,
  PackageCheck,
  Plus,
  RefreshCcw,
  RotateCcw,
  Search,
  ShieldAlert,
  Truck,
  X,
} from "lucide-react";

import "../../styles/orders/exceptionsAfterSales.css";

const initialCases = [
  {
    id: "EXC-1001",
    orderId: "ORD-1028",
    poNumber: "PO-4587",
    customer: "Apex Engineering",
    issueType: "Quality Issue",
    product: "PP Rod",
    material: "Polypropylene",
    specification: "50 mm",
    quantity: 120,
    unit: "KG",
    reportedDate: "2026-08-12",
    priority: "High",
    status: "Under Review",
    action: "Inspection Required",
    department: "Quality",
    description:
      "Customer reported dimensional variation in part of the supplied material.",
  },
  {
    id: "EXC-1002",
    orderId: "ORD-1021",
    poNumber: "PO-4472",
    customer: "Shree Industries",
    issueType: "Short Quantity",
    product: "HDPE Sheet",
    material: "HDPE",
    specification: "10 mm",
    quantity: 8,
    unit: "Nos",
    reportedDate: "2026-08-11",
    priority: "Medium",
    status: "Action Required",
    action: "Replacement",
    department: "Dispatch",
    description:
      "Customer reported shortage against dispatched quantity.",
  },
  {
    id: "EXC-1003",
    orderId: "ORD-1014",
    poNumber: "PO-4390",
    customer: "Metro Plastics",
    issueType: "Delivery Issue",
    product: "Nylon Rod",
    material: "Nylon",
    specification: "40 mm",
    quantity: 75,
    unit: "KG",
    reportedDate: "2026-08-09",
    priority: "Normal",
    status: "Resolved",
    action: "No Further Action",
    department: "Dispatch",
    description:
      "Delivery confirmation was delayed due to transporter documentation.",
  },
  {
    id: "EXC-1004",
    orderId: "ORD-1009",
    poNumber: "PO-4315",
    customer: "Prime Components",
    issueType: "Replacement",
    product: "Teflon Rod",
    material: "PTFE",
    specification: "25 mm",
    quantity: 20,
    unit: "KG",
    reportedDate: "2026-08-08",
    priority: "Urgent",
    status: "Open",
    action: "Replacement",
    department: "Sales",
    description:
      "Replacement requested against material received with transit damage.",
  },
];

const emptyCase = {
  orderId: "",
  poNumber: "",
  customer: "",
  issueType: "Quality Issue",
  product: "",
  material: "",
  specification: "",
  quantity: "",
  unit: "KG",
  priority: "Normal",
  department: "Quality",
  action: "Inspection Required",
  description: "",
};

function ExceptionsAfterSalesPage() {
  const [cases, setCases] = useState(initialCases);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");
  const [priorityFilter, setPriorityFilter] =
    useState("All");
  const [typeFilter, setTypeFilter] =
    useState("All");

  const [showCreateCase, setShowCreateCase] =
    useState(false);

  const [newCase, setNewCase] =
    useState(emptyCase);

  const [selectedCase, setSelectedCase] =
    useState(null);

  const [message, setMessage] =
    useState(null);

  const summary = useMemo(() => {
    return {
      total: cases.filter(
        (item) =>
          item.status !== "Resolved" &&
          item.status !== "Closed"
      ).length,

      urgent: cases.filter(
        (item) =>
          item.priority === "Urgent" ||
          item.priority === "Critical"
      ).length,

      actionRequired: cases.filter(
        (item) =>
          item.status === "Action Required"
      ).length,

      resolved: cases.filter(
        (item) =>
          item.status === "Resolved" ||
          item.status === "Closed"
      ).length,
    };
  }, [cases]);

  const filteredCases = useMemo(() => {
    const searchValue =
      search.trim().toLowerCase();

    return cases.filter((item) => {
      const matchesSearch =
        !searchValue ||
        [
          item.id,
          item.orderId,
          item.poNumber,
          item.customer,
          item.product,
          item.material,
          item.issueType,
        ].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(searchValue)
        );

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        item.priority === priorityFilter;

      const matchesType =
        typeFilter === "All" ||
        item.issueType === typeFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesType
      );
    });
  }, [
    cases,
    search,
    statusFilter,
    priorityFilter,
    typeFilter,
  ]);

  const updateNewCase = (field, value) => {
    setNewCase((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const createCase = () => {
    if (
      !newCase.orderId.trim() ||
      !newCase.customer.trim() ||
      !newCase.product.trim() ||
      !newCase.description.trim()
    ) {
      setMessage({
        type: "error",
        text:
          "Order ID, customer, product and issue description are required.",
      });

      return;
    }

    const caseRecord = {
      ...newCase,

      id: `EXC-${Date.now()
        .toString()
        .slice(-6)}`,

      quantity:
        Number(newCase.quantity) || 0,

      status: "Open",

      reportedDate: new Date()
        .toISOString()
        .split("T")[0],
    };

    setCases((current) => [
      caseRecord,
      ...current,
    ]);

    setNewCase(emptyCase);
    setShowCreateCase(false);

    setMessage({
      type: "success",
      text:
        "Exception case created successfully.",
    });
  };

  const updateCaseStatus = (
    caseId,
    status
  ) => {
    setCases((current) =>
      current.map((item) =>
        item.id === caseId
          ? {
              ...item,
              status,
            }
          : item
      )
    );

    setSelectedCase((current) =>
      current?.id === caseId
        ? {
            ...current,
            status,
          }
        : current
    );
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
    setTypeFilter("All");
  };

  return (
    <div className="exceptions-page">
      {/* HEADER */}

      <section className="exceptions-header">
        <div>
          <p className="exceptions-eyebrow">
            Orders
          </p>

          <h1>
            Exceptions & After-Sales
          </h1>

          <p>
            Track order exceptions, customer
            issues, returns, replacements and
            resolution activity.
          </p>
        </div>

        <div className="exceptions-header-actions">
          <button
            type="button"
            className="exceptions-secondary-button"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="exceptions-primary-button"
            onClick={() =>
              setShowCreateCase(true)
            }
          >
            <Plus size={16} />
            Create Case
          </button>
        </div>
      </section>

      {/* MESSAGE */}

      {message && (
        <div
          className={`exceptions-message ${message.type}`}
        >
          {message.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertTriangle size={18} />
          )}

          <span>{message.text}</span>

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

      <section className="exceptions-summary-grid">
        <SummaryCard
          icon={<FileWarning size={20} />}
          title="Open Issues"
          value={summary.total}
          description="Active exception cases"
          type="open"
        />

        <SummaryCard
          icon={<ShieldAlert size={20} />}
          title="Urgent Cases"
          value={summary.urgent}
          description="High attention required"
          type="urgent"
        />

        <SummaryCard
          icon={<Clock3 size={20} />}
          title="Action Required"
          value={summary.actionRequired}
          description="Waiting for resolution"
          type="action"
        />

        <SummaryCard
          icon={<PackageCheck size={20} />}
          title="Resolved"
          value={summary.resolved}
          description="Completed cases"
          type="resolved"
        />
      </section>

      {/* MAIN */}

      <section className="exceptions-main-card">
        <div className="exceptions-section-heading">
          <div>
            <h2>
              Exception & After-Sales Cases
            </h2>

            <p>
              Monitor issues connected to
              customer orders and fulfilment.
            </p>
          </div>

          <span className="exceptions-result-count">
            {filteredCases.length} cases
          </span>
        </div>

        {/* FILTERS */}

        <div className="exceptions-filters">
          <div className="exceptions-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search case, order, PO, customer or product..."
            />
          </div>

          <FilterSelect
            value={statusFilter}
            onChange={setStatusFilter}
          >
            <option value="All">
              All Statuses
            </option>
            <option value="Open">
              Open
            </option>
            <option value="Under Review">
              Under Review
            </option>
            <option value="Action Required">
              Action Required
            </option>
            <option value="Resolved">
              Resolved
            </option>
            <option value="Closed">
              Closed
            </option>
          </FilterSelect>

          <FilterSelect
            value={priorityFilter}
            onChange={setPriorityFilter}
          >
            <option value="All">
              All Priorities
            </option>
            <option value="Normal">
              Normal
            </option>
            <option value="Medium">
              Medium
            </option>
            <option value="High">
              High
            </option>
            <option value="Urgent">
              Urgent
            </option>
            <option value="Critical">
              Critical
            </option>
          </FilterSelect>

          <FilterSelect
            value={typeFilter}
            onChange={setTypeFilter}
          >
            <option value="All">
              All Issue Types
            </option>
            <option value="Quality Issue">
              Quality Issue
            </option>
            <option value="Damaged Product">
              Damaged Product
            </option>
            <option value="Wrong Product">
              Wrong Product
            </option>
            <option value="Short Quantity">
              Short Quantity
            </option>
            <option value="Delivery Issue">
              Delivery Issue
            </option>
            <option value="Return">
              Return
            </option>
            <option value="Replacement">
              Replacement
            </option>
            <option value="Customer Complaint">
              Customer Complaint
            </option>
            <option value="Other">
              Other
            </option>
          </FilterSelect>

          <button
            type="button"
            className="exceptions-reset-filter"
            onClick={resetFilters}
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>

        {/* TABLE */}

        <div className="exceptions-table-wrapper">
          <table className="exceptions-table">
            <thead>
              <tr>
                <th>Case</th>
                <th>Order / PO</th>
                <th>Customer</th>
                <th>Issue</th>
                <th>Product</th>
                <th>Reported</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCases.length > 0 ? (
                filteredCases.map(
                  (item) => (
                    <tr key={item.id}>
                      <td>
                        <strong className="exceptions-case-id">
                          {item.id}
                        </strong>
                      </td>

                      <td>
                        <div className="exceptions-order-reference">
                          <strong>
                            {item.orderId}
                          </strong>

                          <span>
                            {item.poNumber ||
                              "No PO"}
                          </span>
                        </div>
                      </td>

                      <td>
                        <span className="exceptions-customer">
                          {item.customer}
                        </span>
                      </td>

                      <td>
                        <span>
                          {item.issueType}
                        </span>
                      </td>

                      <td>
                        <div className="exceptions-product">
                          <strong>
                            {item.product}
                          </strong>

                          <span>
                            {item.specification}
                          </span>
                        </div>
                      </td>

                      <td>
                        {item.reportedDate}
                      </td>

                      <td>
                        <PriorityBadge
                          priority={
                            item.priority
                          }
                        />
                      </td>

                      <td>
                        <StatusBadge
                          status={
                            item.status
                          }
                        />
                      </td>

                      <td>
                        <button
                          type="button"
                          className="exceptions-view-button"
                          onClick={() =>
                            setSelectedCase(
                              item
                            )
                          }
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="exceptions-empty"
                  >
                    <CircleAlert
                      size={25}
                    />

                    <strong>
                      No cases found
                    </strong>

                    <span>
                      Try changing the
                      current filters.
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CREATE CASE MODAL */}

      {showCreateCase && (
        <div className="exceptions-modal-backdrop">
          <div className="exceptions-modal">
            <div className="exceptions-modal-header">
              <div>
                <p>
                  AFTER-SALES CASE
                </p>

                <h2>
                  Create New Case
                </h2>

                <span>
                  Link the issue to the
                  original customer order.
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowCreateCase(
                    false
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="exceptions-modal-body">
              <div className="exceptions-form-grid">
                <CaseField label="Order ID" required>
                  <input
                    value={
                      newCase.orderId
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "orderId",
                        event.target.value
                      )
                    }
                    placeholder="ORD-XXXX"
                  />
                </CaseField>

                <CaseField label="Customer PO">
                  <input
                    value={
                      newCase.poNumber
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "poNumber",
                        event.target.value
                      )
                    }
                    placeholder="Customer PO reference"
                  />
                </CaseField>

                <CaseField label="Customer" required>
                  <input
                    value={
                      newCase.customer
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "customer",
                        event.target.value
                      )
                    }
                    placeholder="Customer name"
                  />
                </CaseField>

                <CaseField label="Issue Type">
                  <select
                    value={
                      newCase.issueType
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "issueType",
                        event.target.value
                      )
                    }
                  >
                    <option>
                      Quality Issue
                    </option>
                    <option>
                      Damaged Product
                    </option>
                    <option>
                      Wrong Product
                    </option>
                    <option>
                      Short Quantity
                    </option>
                    <option>
                      Delivery Issue
                    </option>
                    <option>
                      Return
                    </option>
                    <option>
                      Replacement
                    </option>
                    <option>
                      Customer Complaint
                    </option>
                    <option>
                      Other
                    </option>
                  </select>
                </CaseField>

                <CaseField label="Product" required>
                  <input
                    value={
                      newCase.product
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "product",
                        event.target.value
                      )
                    }
                    placeholder="Affected product"
                  />
                </CaseField>

                <CaseField label="Material">
                  <input
                    value={
                      newCase.material
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "material",
                        event.target.value
                      )
                    }
                    placeholder="Product material"
                  />
                </CaseField>

                <CaseField label="Specification">
                  <input
                    value={
                      newCase.specification
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "specification",
                        event.target.value
                      )
                    }
                    placeholder="Size / specification"
                  />
                </CaseField>

                <div className="exceptions-quantity-group">
                  <CaseField label="Affected Quantity">
                    <input
                      type="number"
                      min="0"
                      value={
                        newCase.quantity
                      }
                      onChange={(event) =>
                        updateNewCase(
                          "quantity",
                          event.target.value
                        )
                      }
                      placeholder="0"
                    />
                  </CaseField>

                  <CaseField label="Unit">
                    <select
                      value={
                        newCase.unit
                      }
                      onChange={(event) =>
                        updateNewCase(
                          "unit",
                          event.target.value
                        )
                      }
                    >
                      <option>KG</option>
                      <option>Nos</option>
                    </select>
                  </CaseField>
                </div>

                <CaseField label="Priority">
                  <select
                    value={
                      newCase.priority
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "priority",
                        event.target.value
                      )
                    }
                  >
                    <option>
                      Normal
                    </option>
                    <option>
                      Medium
                    </option>
                    <option>
                      High
                    </option>
                    <option>
                      Urgent
                    </option>
                    <option>
                      Critical
                    </option>
                  </select>
                </CaseField>

                <CaseField label="Responsible Department">
                  <select
                    value={
                      newCase.department
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "department",
                        event.target.value
                      )
                    }
                  >
                    <option>
                      Quality
                    </option>
                    <option>
                      Production
                    </option>
                    <option>
                      Dispatch
                    </option>
                    <option>
                      Sales
                    </option>
                    <option>
                      Accounts
                    </option>
                    <option>
                      Management
                    </option>
                  </select>
                </CaseField>

                <CaseField label="Required Action">
                  <select
                    value={
                      newCase.action
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "action",
                        event.target.value
                      )
                    }
                  >
                    <option>
                      Inspection Required
                    </option>
                    <option>
                      Replacement
                    </option>
                    <option>
                      Return
                    </option>
                    <option>
                      Rework
                    </option>
                    <option>
                      Credit / Adjustment
                    </option>
                    <option>
                      Customer Follow-up
                    </option>
                    <option>
                      No Further Action
                    </option>
                    <option>
                      Other
                    </option>
                  </select>
                </CaseField>

                <CaseField
                  label="Issue Description"
                  required
                  full
                >
                  <textarea
                    value={
                      newCase.description
                    }
                    onChange={(event) =>
                      updateNewCase(
                        "description",
                        event.target.value
                      )
                    }
                    placeholder="Describe the issue, customer complaint, damage, shortage or other exception..."
                  />
                </CaseField>
              </div>
            </div>

            <div className="exceptions-modal-footer">
              <button
                type="button"
                className="exceptions-cancel-button"
                onClick={() =>
                  setShowCreateCase(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="exceptions-primary-button"
                onClick={createCase}
              >
                <Plus size={16} />
                Create Case
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CASE DETAILS */}

      {selectedCase && (
        <div className="exceptions-modal-backdrop">
          <div className="exceptions-detail-modal">
            <div className="exceptions-modal-header">
              <div>
                <p>
                  {selectedCase.id}
                </p>

                <h2>
                  Case Details
                </h2>

                <span>
                  {selectedCase.customer}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedCase(null)
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="exceptions-detail-body">
              <div className="exceptions-detail-top">
                <PriorityBadge
                  priority={
                    selectedCase.priority
                  }
                />

                <StatusBadge
                  status={
                    selectedCase.status
                  }
                />
              </div>

              <div className="exceptions-detail-grid">
                <Detail
                  label="Order ID"
                  value={
                    selectedCase.orderId
                  }
                />

                <Detail
                  label="Customer PO"
                  value={
                    selectedCase.poNumber ||
                    "—"
                  }
                />

                <Detail
                  label="Issue Type"
                  value={
                    selectedCase.issueType
                  }
                />

                <Detail
                  label="Reported Date"
                  value={
                    selectedCase.reportedDate
                  }
                />

                <Detail
                  label="Product"
                  value={
                    selectedCase.product
                  }
                />

                <Detail
                  label="Material"
                  value={
                    selectedCase.material ||
                    "—"
                  }
                />

                <Detail
                  label="Specification"
                  value={
                    selectedCase.specification ||
                    "—"
                  }
                />

                <Detail
                  label="Affected Quantity"
                  value={`${selectedCase.quantity} ${selectedCase.unit}`}
                />

                <Detail
                  label="Department"
                  value={
                    selectedCase.department
                  }
                />

                <Detail
                  label="Required Action"
                  value={
                    selectedCase.action
                  }
                />
              </div>

              <div className="exceptions-description-box">
                <span>
                  Issue Description
                </span>

                <p>
                  {selectedCase.description}
                </p>
              </div>

              <div className="exceptions-resolution">
                <div>
                  <h3>
                    Resolution Status
                  </h3>

                  <p>
                    Update the case as the
                    responsible team progresses.
                  </p>
                </div>

                <div className="exceptions-status-select">
                  <ChevronDown
                    size={15}
                  />

                  <select
                    value={
                      selectedCase.status
                    }
                    onChange={(event) =>
                      updateCaseStatus(
                        selectedCase.id,
                        event.target.value
                      )
                    }
                  >
                    <option>
                      Open
                    </option>
                    <option>
                      Under Review
                    </option>
                    <option>
                      Action Required
                    </option>
                    <option>
                      Resolved
                    </option>
                    <option>
                      Closed
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  icon,
  title,
  value,
  description,
  type,
}) {
  return (
    <div
      className={`exceptions-summary-card ${type}`}
    >
      <div className="exceptions-summary-icon">
        {icon}
      </div>

      <div>
        <span>{title}</span>
        <strong>{value}</strong>
        <p>{description}</p>
      </div>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  children,
}) {
  return (
    <div className="exceptions-filter-select">
      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
      >
        {children}
      </select>

      <ChevronDown size={14} />
    </div>
  );
}

function PriorityBadge({ priority }) {
  const className = String(priority)
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`exceptions-priority ${className}`}
    >
      {priority}
    </span>
  );
}

function StatusBadge({ status }) {
  const className = String(status)
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`exceptions-status ${className}`}
    >
      {status}
    </span>
  );
}

function CaseField({
  label,
  required,
  full,
  children,
}) {
  return (
    <label
      className={`exceptions-field ${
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

function Detail({ label, value }) {
  return (
    <div className="exceptions-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default ExceptionsAfterSalesPage;