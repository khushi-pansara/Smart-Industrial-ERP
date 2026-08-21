import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  PackageX,
  Plus,
  Search,
  Undo2,
  X,
} from "lucide-react";

import "../../styles/purchase/PurchaseReturnsPage.css";

const initialPurchaseReturns = [
  {
    id: "PRTN-2026-001",
    grnNumber: "GRN-2026-001",
    poNumber: "PO-2026-001",
    supplier: "Reliance Polymers",
    material: "PP Granules",
    receivedQty: 2500,
    returnQty: 25,
    unit: "KG",
    returnDate: "20 Aug 2026",
    reason: "Damaged bags",
    settlementType: "Replacement",
    debitNoteStatus: "Pending",
    stockAdjustment: "Completed",
    returnStatus: "Under Process",
    remarks: "Return material kept separately for supplier pickup.",
  },
  {
    id: "PRTN-2026-002",
    grnNumber: "GRN-2026-003",
    poNumber: "PO-2026-004",
    supplier: "Industrial Polymer Supply",
    material: "Black Masterbatch",
    receivedQty: 300,
    returnQty: 15,
    unit: "KG",
    returnDate: "19 Aug 2026",
    reason: "Quality not approved",
    settlementType: "Debit Note",
    debitNoteStatus: "Generated",
    stockAdjustment: "Completed",
    returnStatus: "Closed",
    remarks: "Supplier accepted the return.",
  },
  {
    id: "PRTN-2026-003",
    grnNumber: "GRN-2026-002",
    poNumber: "PO-2026-002",
    supplier: "Gujarat Polymer Traders",
    material: "HDPE Granules",
    receivedQty: 1200,
    returnQty: 40,
    unit: "KG",
    returnDate: "20 Aug 2026",
    reason: "Specification mismatch",
    settlementType: "Credit Adjustment",
    debitNoteStatus: "Pending",
    stockAdjustment: "Pending",
    returnStatus: "Under Process",
    remarks: "",
  },
];

const emptyReturnForm = {
  grnNumber: "",
  poNumber: "",
  supplier: "",
  material: "",
  receivedQty: "",
  returnQty: "",
  unit: "KG",
  returnDate: new Date()
    .toISOString()
    .split("T")[0],
  reason: "",
  settlementType: "Replacement",
  remarks: "",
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

function PurchaseReturnsPage() {
  const [
    purchaseReturns,
    setPurchaseReturns,
  ] = useState(
    initialPurchaseReturns
  );

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    modalOpen,
    setModalOpen,
  ] = useState(false);

  const [
    selectedReturn,
    setSelectedReturn,
  ] = useState(null);

  const [form, setForm] =
    useState(emptyReturnForm);

  const summary = useMemo(() => {
    const total =
      purchaseReturns.length;

    const underProcess =
      purchaseReturns.filter(
        (item) =>
          item.returnStatus ===
          "Under Process"
      ).length;

    const closed =
      purchaseReturns.filter(
        (item) =>
          item.returnStatus ===
          "Closed"
      ).length;

    const pendingDebitNotes =
      purchaseReturns.filter(
        (item) =>
          item.debitNoteStatus ===
          "Pending"
      ).length;

    return {
      total,
      underProcess,
      closed,
      pendingDebitNotes,
    };
  }, [purchaseReturns]);

  const filteredReturns =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return purchaseReturns.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.grnNumber,
              item.poNumber,
              item.supplier,
              item.material,
              item.reason,
              item.settlementType,
              item.returnStatus,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter ===
              "All" ||
            item.returnStatus ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      purchaseReturns,
      search,
      statusFilter,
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

  const closeModal = () => {
    setModalOpen(false);
    setForm(emptyReturnForm);
  };

  const handleCreateReturn = () => {
    if (!form.grnNumber.trim()) {
      alert(
        "Please enter GRN number."
      );
      return;
    }

    if (!form.poNumber.trim()) {
      alert(
        "Please enter Purchase Order number."
      );
      return;
    }

    if (!form.supplier.trim()) {
      alert(
        "Please enter supplier."
      );
      return;
    }

    if (!form.material.trim()) {
      alert(
        "Please enter material."
      );
      return;
    }

    const receivedQty =
      Number(form.receivedQty) || 0;

    const returnQty =
      Number(form.returnQty) || 0;

    if (receivedQty <= 0) {
      alert(
        "Please enter valid received quantity."
      );
      return;
    }

    if (returnQty <= 0) {
      alert(
        "Please enter valid return quantity."
      );
      return;
    }

    if (
      returnQty >
      receivedQty
    ) {
      alert(
        "Return quantity cannot be greater than received quantity."
      );
      return;
    }

    if (!form.reason.trim()) {
      alert(
        "Please enter return reason."
      );
      return;
    }

    const nextNumber =
      purchaseReturns.length + 1;

    const newReturn = {
      id: `PRTN-2026-${String(
        nextNumber
      ).padStart(3, "0")}`,
      grnNumber:
        form.grnNumber.trim(),
      poNumber:
        form.poNumber.trim(),
      supplier:
        form.supplier.trim(),
      material:
        form.material.trim(),
      receivedQty,
      returnQty,
      unit: form.unit,
      returnDate:
        formatDate(
          form.returnDate
        ),
      reason:
        form.reason.trim(),
      settlementType:
        form.settlementType,
      debitNoteStatus:
        "Pending",
      stockAdjustment:
        "Pending",
      returnStatus:
        "Under Process",
      remarks:
        form.remarks.trim(),
    };

    setPurchaseReturns(
      (current) => [
        newReturn,
        ...current,
      ]
    );

    closeModal();
  };

  return (
    <div className="purchase-returns-page">
      <section className="purchase-returns-header">
        <div>
          <p className="purchase-returns-eyebrow">
            Purchase Management
          </p>

          <h1>
            Purchase Returns
          </h1>

          <p>
            Manage material returned to
            suppliers after GRN due to
            quality issues, damage,
            specification mismatch,
            shortages or other purchase
            exceptions.
          </p>
        </div>

        <button
          type="button"
          className="purchase-returns-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Purchase Return
        </button>
      </section>

      <section className="purchase-returns-summary-grid">
        <SummaryCard
          icon={
            <Undo2 size={20} />
          }
          label="Total Returns"
          value={summary.total}
          detail="Purchase return records"
          type="total"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Under Process"
          value={
            summary.underProcess
          }
          detail="Open supplier returns"
          type="process"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Closed"
          value={
            summary.closed
          }
          detail="Completed returns"
          type="closed"
        />

        <SummaryCard
          icon={
            <PackageX
              size={20}
            />
          }
          label="Pending Debit Notes"
          value={
            summary.pendingDebitNotes
          }
          detail="Awaiting settlement"
          type="pending"
        />
      </section>

      <section className="purchase-returns-panel">
        <div className="purchase-returns-panel-header">
          <div>
            <h2>
              Purchase Return Register
            </h2>

            <p>
              Supplier return, stock
              adjustment and settlement
              tracking.
            </p>
          </div>

          <span>
            {filteredReturns.length}{" "}
            Returns
          </span>
        </div>

        <div className="purchase-returns-toolbar">
          <div className="purchase-returns-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search return, GRN, PO, supplier, material or reason..."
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

            <option value="Under Process">
              Under Process
            </option>

            <option value="Closed">
              Closed
            </option>
          </select>
        </div>

        <div className="purchase-returns-table-wrapper">
          <table className="purchase-returns-table">
            <thead>
              <tr>
                <th>Return No.</th>
                <th>GRN No.</th>
                <th>PO No.</th>
                <th>Supplier</th>
                <th>Material</th>
                <th>Received Qty</th>
                <th>Return Qty</th>
                <th>Return Date</th>
                <th>Reason</th>
                <th>Settlement Type</th>
                <th>Debit Note</th>
                <th>Stock Adjustment</th>
                <th>Return Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReturns.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {
                        item.grnNumber
                      }
                    </td>

                    <td>
                      {item.poNumber}
                    </td>

                    <td>
                      {item.supplier}
                    </td>

                    <td>
                      {item.material}
                    </td>

                    <td>
                      {item.receivedQty.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {item.unit}
                    </td>

                    <td className="purchase-return-qty">
                      <strong>
                        {item.returnQty.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {item.unit}
                      </strong>
                    </td>

                    <td>
                      {
                        item.returnDate
                      }
                    </td>

                    <td className="purchase-return-reason-cell">
                      {item.reason}
                    </td>

                    <td>
                      {
                        item.settlementType
                      }
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          item.debitNoteStatus
                        }
                      />
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          item.stockAdjustment
                        }
                      />
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          item.returnStatus
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="purchase-returns-view-button"
                        onClick={() =>
                          setSelectedReturn(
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

              {filteredReturns.length ===
                0 && (
                <tr>
                  <td
                    colSpan="14"
                    className="purchase-returns-empty"
                  >
                    No purchase returns
                    match your search or
                    filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CREATE RETURN */}

      {modalOpen && (
        <div
          className="purchase-returns-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }
          }}
        >
          <div className="purchase-returns-modal">
            <div className="purchase-returns-modal-header">
              <div>
                <p>
                  SUPPLIER RETURN
                </p>

                <h2>
                  Create Purchase Return
                </h2>

                <span>
                  Record material being
                  returned to a supplier.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  closeModal
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-returns-modal-body">
              <div className="purchase-returns-form-grid">
                <FormField label="GRN Number *">
                  <input
                    type="text"
                    value={
                      form.grnNumber
                    }
                    onChange={(event) =>
                      updateForm(
                        "grnNumber",
                        event.target.value
                      )
                    }
                    placeholder="GRN-2026-..."
                  />
                </FormField>

                <FormField label="Purchase Order No. *">
                  <input
                    type="text"
                    value={
                      form.poNumber
                    }
                    onChange={(event) =>
                      updateForm(
                        "poNumber",
                        event.target.value
                      )
                    }
                    placeholder="PO-2026-..."
                  />
                </FormField>

                <FormField label="Supplier *">
                  <input
                    type="text"
                    value={
                      form.supplier
                    }
                    onChange={(event) =>
                      updateForm(
                        "supplier",
                        event.target.value
                      )
                    }
                    placeholder="Supplier company"
                  />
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
                    placeholder="Material returned"
                  />
                </FormField>

                <FormField label="Received Quantity *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.receivedQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "receivedQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Return Quantity *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.returnQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "returnQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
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

                <FormField label="Return Date">
                  <input
                    type="date"
                    value={
                      form.returnDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "returnDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Settlement Type">
                  <select
                    value={
                      form.settlementType
                    }
                    onChange={(event) =>
                      updateForm(
                        "settlementType",
                        event.target.value
                      )
                    }
                  >
                    <option value="Replacement">
                      Replacement
                    </option>

                    <option value="Debit Note">
                      Debit Note
                    </option>

                    <option value="Refund">
                      Refund
                    </option>

                    <option value="Credit Adjustment">
                      Credit Adjustment
                    </option>

                    <option value="No Settlement">
                      No Settlement
                    </option>
                  </select>
                </FormField>

                <FormField
                  label="Return Reason *"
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
                    placeholder="Damage, quality failure, wrong grade, specification mismatch..."
                  />
                </FormField>

                <FormField
                  label="Remarks"
                  full
                >
                  <textarea
                    value={
                      form.remarks
                    }
                    onChange={(event) =>
                      updateForm(
                        "remarks",
                        event.target.value
                      )
                    }
                    placeholder="Supplier communication, pickup details, internal notes..."
                  />
                </FormField>
              </div>
            </div>

            <div className="purchase-returns-modal-footer">
              <button
                type="button"
                className="purchase-returns-cancel-button"
                onClick={
                  closeModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="purchase-returns-save-button"
                onClick={
                  handleCreateReturn
                }
              >
                <PackageX size={15} />
                Create Return
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RETURN DETAILS */}

      {selectedReturn && (
        <div
          className="purchase-returns-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedReturn(
                null
              );
            }
          }}
        >
          <div className="purchase-returns-modal">
            <div className="purchase-returns-modal-header">
              <div>
                <p>
                  PURCHASE RETURN DETAILS
                </p>

                <h2>
                  {
                    selectedReturn.id
                  }
                </h2>

                <span>
                  {
                    selectedReturn.supplier
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedReturn(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-returns-modal-body">
              <div className="purchase-returns-detail-grid">
                <Detail
                  label="GRN Number"
                  value={
                    selectedReturn.grnNumber
                  }
                />

                <Detail
                  label="Purchase Order"
                  value={
                    selectedReturn.poNumber
                  }
                />

                <Detail
                  label="Supplier"
                  value={
                    selectedReturn.supplier
                  }
                />

                <Detail
                  label="Material"
                  value={
                    selectedReturn.material
                  }
                />

                <Detail
                  label="Received Quantity"
                  value={`${selectedReturn.receivedQty.toLocaleString(
                    "en-IN"
                  )} ${selectedReturn.unit}`}
                />

                <Detail
                  label="Return Quantity"
                  value={`${selectedReturn.returnQty.toLocaleString(
                    "en-IN"
                  )} ${selectedReturn.unit}`}
                />

                <Detail
                  label="Return Date"
                  value={
                    selectedReturn.returnDate
                  }
                />

                <Detail
                  label="Settlement Type"
                  value={
                    selectedReturn.settlementType
                  }
                />

                <Detail
                  label="Debit Note Status"
                  value={
                    selectedReturn.debitNoteStatus
                  }
                />

                <Detail
                  label="Stock Adjustment"
                  value={
                    selectedReturn.stockAdjustment
                  }
                />

                <Detail
                  label="Return Status"
                  value={
                    selectedReturn.returnStatus
                  }
                />

                <Detail
                  label="Return Reason"
                  value={
                    selectedReturn.reason
                  }
                  full
                />

                <Detail
                  label="Remarks"
                  value={
                    selectedReturn.remarks ||
                    "-"
                  }
                  full
                />
              </div>
            </div>

            <div className="purchase-returns-modal-footer">
              <button
                type="button"
                className="purchase-returns-cancel-button"
                onClick={() =>
                  setSelectedReturn(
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
      className={`purchase-returns-summary-card ${type}`}
    >
      <div className="purchase-returns-summary-icon">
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
  const className = value
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`purchase-returns-status ${className}`}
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
      className={`purchase-returns-form-field ${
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
      className={`purchase-return-detail ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default PurchaseReturnsPage;