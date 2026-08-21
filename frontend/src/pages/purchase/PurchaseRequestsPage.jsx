import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Eye,
  FilePlus2,
  PackageSearch,
  Plus,
  Search,
  X,
} from "lucide-react";

import "../../styles/purchase/PurchaseRequestsPage.css";

const initialRequests = [
  {
    id: "PR-2026-001",
    requestedBy: "Production Team",
    department: "Production",
    material: "PP Granules",
    requiredQty: 2200,
    unit: "KG",
    currentStock: 850,
    requestDate: "20 Aug 2026",
    requiredDate: "24 Aug 2026",
    priority: "High",
    reason:
      "Required for pending PP Rod production orders.",
    approvalStatus: "Approved",
    approvedBy: "Management",
    poStatus: "Converted to PO",
  },
  {
    id: "PR-2026-002",
    requestedBy: "Inventory Team",
    department: "Inventory",
    material: "HDPE Granules",
    requiredQty: 1500,
    unit: "KG",
    currentStock: 320,
    requestDate: "20 Aug 2026",
    requiredDate: "25 Aug 2026",
    priority: "High",
    reason:
      "Stock below minimum level.",
    approvalStatus: "Pending Approval",
    approvedBy: "-",
    poStatus: "Not Converted",
  },
  {
    id: "PR-2026-003",
    requestedBy: "Production Team",
    department: "Production",
    material: "Black Masterbatch",
    requiredQty: 250,
    unit: "KG",
    currentStock: 90,
    requestDate: "19 Aug 2026",
    requiredDate: "28 Aug 2026",
    priority: "Medium",
    reason:
      "Upcoming black PP production schedule.",
    approvalStatus: "Approved",
    approvedBy: "Management",
    poStatus: "Ready for PO",
  },
  {
    id: "PR-2026-004",
    requestedBy: "Stores",
    department: "Inventory",
    material: "Packaging Material",
    requiredQty: 500,
    unit: "PCS",
    currentStock: 210,
    requestDate: "18 Aug 2026",
    requiredDate: "30 Aug 2026",
    priority: "Low",
    reason:
      "Replenishment for finished goods dispatch.",
    approvalStatus: "Rejected",
    approvedBy: "Management",
    poStatus: "Not Converted",
  },
];

const emptyForm = {
  requestedBy: "",
  department: "Production",
  material: "",
  requiredQty: "",
  unit: "KG",
  currentStock: "",
  requestDate: new Date()
    .toISOString()
    .split("T")[0],
  requiredDate: "",
  priority: "Medium",
  reason: "",
};

function formatDate(value) {
  if (!value) {
    return "-";
  }

  return new Date(
    `${value}T00:00:00`
  ).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

function PurchaseRequestsPage() {
  const [requests, setRequests] =
    useState(initialRequests);

  const [search, setSearch] =
    useState("");

  const [
    approvalFilter,
    setApprovalFilter,
  ] = useState("All");

  const [
    priorityFilter,
    setPriorityFilter,
  ] = useState("All");

  const [
    createModalOpen,
    setCreateModalOpen,
  ] = useState(false);

  const [
    selectedRequest,
    setSelectedRequest,
  ] = useState(null);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalRequests =
      requests.length;

    const pending =
      requests.filter(
        (request) =>
          request.approvalStatus ===
          "Pending Approval"
      ).length;

    const approved =
      requests.filter(
        (request) =>
          request.approvalStatus ===
          "Approved"
      ).length;

    const urgent =
      requests.filter(
        (request) =>
          request.priority === "High"
      ).length;

    return {
      totalRequests,
      pending,
      approved,
      urgent,
    };
  }, [requests]);

  const filteredRequests =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return requests.filter(
        (request) => {
          const matchesSearch =
            !query ||
            [
              request.id,
              request.requestedBy,
              request.department,
              request.material,
              request.reason,
              request.approvalStatus,
              request.poStatus,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesApproval =
            approvalFilter === "All" ||
            request.approvalStatus ===
              approvalFilter;

          const matchesPriority =
            priorityFilter === "All" ||
            request.priority ===
              priorityFilter;

          return (
            matchesSearch &&
            matchesApproval &&
            matchesPriority
          );
        }
      );
    }, [
      requests,
      search,
      approvalFilter,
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

  const closeCreateModal = () => {
    setCreateModalOpen(false);
    setForm(emptyForm);
  };

  const handleCreateRequest = () => {
    if (!form.requestedBy.trim()) {
      alert(
        "Please enter requested by."
      );
      return;
    }

    if (!form.material.trim()) {
      alert(
        "Please enter material."
      );
      return;
    }

    const requiredQty =
      Number(form.requiredQty);

    const currentStock =
      Number(form.currentStock) || 0;

    if (
      !requiredQty ||
      requiredQty <= 0
    ) {
      alert(
        "Please enter a valid required quantity."
      );
      return;
    }

    if (!form.requiredDate) {
      alert(
        "Please select required date."
      );
      return;
    }

    if (!form.reason.trim()) {
      alert(
        "Please enter requirement reason."
      );
      return;
    }

    const nextNumber =
      requests.length + 1;

    const newRequest = {
      id: `PR-2026-${String(
        nextNumber
      ).padStart(3, "0")}`,
      requestedBy:
        form.requestedBy.trim(),
      department:
        form.department,
      material:
        form.material.trim(),
      requiredQty,
      unit: form.unit,
      currentStock,
      requestDate:
        formatDate(
          form.requestDate
        ),
      requiredDate:
        formatDate(
          form.requiredDate
        ),
      priority:
        form.priority,
      reason:
        form.reason.trim(),
      approvalStatus:
        "Pending Approval",
      approvedBy: "-",
      poStatus:
        "Not Converted",
    };

    setRequests((current) => [
      newRequest,
      ...current,
    ]);

    closeCreateModal();
  };

  return (
    <div className="purchase-requests-page">
      <section className="purchase-requests-header">
        <div>
          <p className="purchase-requests-eyebrow">
            Purchase Management
          </p>

          <h1>
            Purchase Requests
          </h1>

          <p>
            Raise and track internal
            material requirements before
            creating supplier purchase
            orders.
          </p>
        </div>

        <button
          type="button"
          className="purchase-requests-primary-button"
          onClick={() =>
            setCreateModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Purchase Request
        </button>
      </section>

      <section className="purchase-requests-summary-grid">
        <SummaryCard
          icon={
            <PackageSearch
              size={20}
            />
          }
          label="Total Requests"
          value={
            summary.totalRequests
          }
          detail="Purchase requirements"
          type="total"
        />

        <SummaryCard
          icon={
            <Clock3 size={20} />
          }
          label="Pending Approval"
          value={summary.pending}
          detail="Awaiting decision"
          type="pending"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Approved"
          value={summary.approved}
          detail="Ready for purchasing"
          type="approved"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="High Priority"
          value={summary.urgent}
          detail="Urgent requirements"
          type="urgent"
        />
      </section>

      <section className="purchase-requests-panel">
        <div className="purchase-requests-panel-header">
          <div>
            <h2>
              Purchase Request Register
            </h2>

            <p>
              Internal material
              requirements and approval
              status.
            </p>
          </div>

          <span>
            {filteredRequests.length}{" "}
            Requests
          </span>
        </div>

        <div className="purchase-requests-toolbar">
          <div className="purchase-requests-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search request, material, department or reason..."
            />
          </div>

          <select
            value={approvalFilter}
            onChange={(event) =>
              setApprovalFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Approval Status
            </option>

            <option value="Pending Approval">
              Pending Approval
            </option>

            <option value="Approved">
              Approved
            </option>

            <option value="Rejected">
              Rejected
            </option>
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

            <option value="High">
              High
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Low">
              Low
            </option>
          </select>
        </div>

        <div className="purchase-requests-table-wrapper">
          <table className="purchase-requests-table">
            <thead>
              <tr>
                <th>Request No.</th>
                <th>Requested By</th>
                <th>Department</th>
                <th>Material</th>
                <th>Required Qty</th>
                <th>Current Stock</th>
                <th>Request Date</th>
                <th>Required Date</th>
                <th>Priority</th>
                <th>Reason</th>
                <th>Approval</th>
                <th>Approved By</th>
                <th>PO Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map(
                (request) => (
                  <tr key={request.id}>
                    <td>
                      <strong>
                        {request.id}
                      </strong>
                    </td>

                    <td>
                      {
                        request.requestedBy
                      }
                    </td>

                    <td>
                      {
                        request.department
                      }
                    </td>

                    <td>
                      {request.material}
                    </td>

                    <td>
                      <strong>
                        {request.requiredQty.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {request.unit}
                      </strong>
                    </td>

                    <td>
                      {request.currentStock.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {request.unit}
                    </td>

                    <td>
                      {
                        request.requestDate
                      }
                    </td>

                    <td>
                      {
                        request.requiredDate
                      }
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          request.priority
                        }
                        type="priority"
                      />
                    </td>

                    <td className="purchase-request-reason-cell">
                      {request.reason}
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          request.approvalStatus
                        }
                      />
                    </td>

                    <td>
                      {
                        request.approvedBy
                      }
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          request.poStatus
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="purchase-requests-view-button"
                        onClick={() =>
                          setSelectedRequest(
                            request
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

              {filteredRequests.length ===
                0 && (
                <tr>
                  <td
                    colSpan="14"
                    className="purchase-requests-empty"
                  >
                    No purchase requests
                    match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          CREATE REQUEST
          ======================================== */}

      {createModalOpen && (
        <div
          className="purchase-requests-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeCreateModal();
            }
          }}
        >
          <div className="purchase-requests-modal">
            <div className="purchase-requests-modal-header">
              <div>
                <p>
                  MATERIAL REQUIREMENT
                </p>

                <h2>
                  Create Purchase Request
                </h2>

                <span>
                  Raise an internal
                  material requirement
                  for approval.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  closeCreateModal
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-requests-modal-body">
              <div className="purchase-requests-form-grid">
                <FormField label="Requested By *">
                  <input
                    type="text"
                    value={
                      form.requestedBy
                    }
                    onChange={(event) =>
                      updateForm(
                        "requestedBy",
                        event.target.value
                      )
                    }
                    placeholder="Name or team"
                  />
                </FormField>

                <FormField label="Department">
                  <select
                    value={
                      form.department
                    }
                    onChange={(event) =>
                      updateForm(
                        "department",
                        event.target.value
                      )
                    }
                  >
                    <option value="Production">
                      Production
                    </option>

                    <option value="Inventory">
                      Inventory
                    </option>

                    <option value="Maintenance">
                      Maintenance
                    </option>

                    <option value="Dispatch">
                      Dispatch
                    </option>

                    <option value="Administration">
                      Administration
                    </option>
                  </select>
                </FormField>

                <FormField label="Material *">
                  <input
                    type="text"
                    value={
                      form.material
                    }
                    onChange={(event) =>
                      updateForm(
                        "material",
                        event.target.value
                      )
                    }
                    placeholder="Material required"
                  />
                </FormField>

                <FormField label="Unit">
                  <select
                    value={form.unit}
                    onChange={(event) =>
                      updateForm(
                        "unit",
                        event.target.value
                      )
                    }
                  >
                    <option value="KG">
                      KG
                    </option>

                    <option value="MT">
                      MT
                    </option>

                    <option value="PCS">
                      PCS
                    </option>

                    <option value="BAGS">
                      BAGS
                    </option>

                    <option value="BOX">
                      BOX
                    </option>
                  </select>
                </FormField>

                <FormField label="Required Quantity *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.requiredQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "requiredQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Current Stock">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.currentStock
                    }
                    onChange={(event) =>
                      updateForm(
                        "currentStock",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Request Date">
                  <input
                    type="date"
                    value={
                      form.requestDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "requestDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Required Date *">
                  <input
                    type="date"
                    value={
                      form.requiredDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "requiredDate",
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
                    onChange={(event) =>
                      updateForm(
                        "priority",
                        event.target.value
                      )
                    }
                  >
                    <option value="High">
                      High
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="Low">
                      Low
                    </option>
                  </select>
                </FormField>

                <FormField
                  label="Requirement Reason *"
                  full
                >
                  <textarea
                    value={
                      form.reason
                    }
                    onChange={(event) =>
                      updateForm(
                        "reason",
                        event.target.value
                      )
                    }
                    placeholder="Why is this material required?"
                  />
                </FormField>
              </div>
            </div>

            <div className="purchase-requests-modal-footer">
              <button
                type="button"
                className="purchase-requests-cancel-button"
                onClick={
                  closeCreateModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="purchase-requests-save-button"
                onClick={
                  handleCreateRequest
                }
              >
                <FilePlus2
                  size={15}
                />
                Create Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          REQUEST DETAILS
          ======================================== */}

      {selectedRequest && (
        <div
          className="purchase-requests-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedRequest(
                null
              );
            }
          }}
        >
          <div className="purchase-requests-modal">
            <div className="purchase-requests-modal-header">
              <div>
                <p>
                  PURCHASE REQUEST
                </p>

                <h2>
                  {
                    selectedRequest.id
                  }
                </h2>

                <span>
                  {
                    selectedRequest.material
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedRequest(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-requests-modal-body">
              <div className="purchase-requests-detail-grid">
                <Detail
                  label="Requested By"
                  value={
                    selectedRequest.requestedBy
                  }
                />

                <Detail
                  label="Department"
                  value={
                    selectedRequest.department
                  }
                />

                <Detail
                  label="Material"
                  value={
                    selectedRequest.material
                  }
                />

                <Detail
                  label="Required Quantity"
                  value={`${selectedRequest.requiredQty.toLocaleString(
                    "en-IN"
                  )} ${selectedRequest.unit}`}
                />

                <Detail
                  label="Current Stock"
                  value={`${selectedRequest.currentStock.toLocaleString(
                    "en-IN"
                  )} ${selectedRequest.unit}`}
                />

                <Detail
                  label="Request Date"
                  value={
                    selectedRequest.requestDate
                  }
                />

                <Detail
                  label="Required Date"
                  value={
                    selectedRequest.requiredDate
                  }
                />

                <Detail
                  label="Priority"
                  value={
                    selectedRequest.priority
                  }
                />

                <Detail
                  label="Approval Status"
                  value={
                    selectedRequest.approvalStatus
                  }
                />

                <Detail
                  label="Approved By"
                  value={
                    selectedRequest.approvedBy
                  }
                />

                <Detail
                  label="Purchase Order Status"
                  value={
                    selectedRequest.poStatus
                  }
                />

                <Detail
                  label="Requirement Reason"
                  value={
                    selectedRequest.reason
                  }
                  full
                />
              </div>
            </div>

            <div className="purchase-requests-modal-footer">
              <button
                type="button"
                className="purchase-requests-cancel-button"
                onClick={() =>
                  setSelectedRequest(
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

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`purchase-requests-summary-card ${type}`}
    >
      <div className="purchase-requests-summary-icon">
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
  type = "status",
}) {
  const className = value
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`purchase-request-badge ${type} ${className}`}
    >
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
      className={`purchase-requests-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

function Detail({
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={`purchase-request-detail ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default PurchaseRequestsPage;