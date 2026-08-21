import { useMemo, useState } from "react";

import {
  AlertCircle,
  CheckCircle2,
  Eye,
  PackageX,
  Plus,
  RefreshCcw,
  Search,
  Undo2,
  X,
} from "lucide-react";

import "../../styles/sales/SalesReturnsPage.css";

const initialReturns = [
  {
    id: "SR-2026-001",
    invoice: "INV-2026-1028",
    salesOrder: "SO-2026-0148",
    customer: "Apex Engineering",
    product: "PP Rod 50 mm",
    deliveredQty: 500,
    returnQty: 25,
    acceptedQty: 25,
    rejectedQty: 0,
    returnDate: "20 Aug 2026",
    reason: "Surface finish issue",
    inspectionStatus: "Approved",
    settlementType: "Replacement",
    settlementStatus: "Pending",
    stockAdjustment: "Pending",
    status: "Under Process",
  },
  {
    id: "SR-2026-002",
    invoice: "INV-2026-1027",
    salesOrder: "SO-2026-0147",
    customer: "Shree Industries",
    product: "HDPE Sheet 10 mm",
    deliveredQty: 420,
    returnQty: 15,
    acceptedQty: 10,
    rejectedQty: 5,
    returnDate: "19 Aug 2026",
    reason: "Dimension mismatch",
    inspectionStatus: "Partially Approved",
    settlementType: "Credit Note",
    settlementStatus: "Pending",
    stockAdjustment: "Completed",
    status: "Under Process",
  },
  {
    id: "SR-2026-003",
    invoice: "INV-2026-1026",
    salesOrder: "SO-2026-0146",
    customer: "Prime Polymers",
    product: "Nylon Rod 40 mm",
    deliveredQty: 350,
    returnQty: 12,
    acceptedQty: 12,
    rejectedQty: 0,
    returnDate: "18 Aug 2026",
    reason: "Customer specification change",
    inspectionStatus: "Approved",
    settlementType: "Refund",
    settlementStatus: "Completed",
    stockAdjustment: "Completed",
    status: "Closed",
  },
];

const emptyReturnForm = {
  invoice: "",
  salesOrder: "",
  customer: "",
  product: "",
  deliveredQty: "",
  returnQty: "",
  returnDate: new Date()
    .toISOString()
    .split("T")[0],
  reason: "",
  settlementType: "Replacement",
  remarks: "",
};

function SalesReturnsPage() {
  const [returns, setReturns] =
    useState(initialReturns);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedReturn, setSelectedReturn] =
    useState(null);

  const [form, setForm] =
    useState(emptyReturnForm);

  const summary = useMemo(() => {
    const total = returns.length;

    const open = returns.filter(
      (item) =>
        item.status === "Under Process"
    ).length;

    const closed = returns.filter(
      (item) =>
        item.status === "Closed"
    ).length;

    const pendingSettlement =
      returns.filter(
        (item) =>
          item.settlementStatus ===
          "Pending"
      ).length;

    return {
      total,
      open,
      closed,
      pendingSettlement,
    };
  }, [returns]);

  const filteredReturns = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return returns.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.id,
          item.invoice,
          item.salesOrder,
          item.customer,
          item.product,
          item.reason,
          item.status,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    returns,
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

  const handleCreateReturn = () => {
    if (!form.invoice.trim()) {
      alert(
        "Please enter invoice number."
      );
      return;
    }

    if (!form.customer.trim()) {
      alert(
        "Please enter customer name."
      );
      return;
    }

    if (!form.product.trim()) {
      alert(
        "Please enter product."
      );
      return;
    }

    const deliveredQty =
      Number(form.deliveredQty) || 0;

    const returnQty =
      Number(form.returnQty) || 0;

    if (deliveredQty <= 0) {
      alert(
        "Please enter valid delivered quantity."
      );
      return;
    }

    if (returnQty <= 0) {
      alert(
        "Please enter valid return quantity."
      );
      return;
    }

    if (returnQty > deliveredQty) {
      alert(
        "Return quantity cannot be greater than delivered quantity."
      );
      return;
    }

    if (!form.reason.trim()) {
      alert(
        "Please enter return reason."
      );
      return;
    }

    const formattedDate =
      new Date(
        form.returnDate
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

    const newReturn = {
      id: `SR-${Date.now()}`,
      invoice:
        form.invoice.trim(),
      salesOrder:
        form.salesOrder.trim() ||
        "-",
      customer:
        form.customer.trim(),
      product:
        form.product.trim(),
      deliveredQty,
      returnQty,
      acceptedQty: 0,
      rejectedQty: 0,
      returnDate:
        formattedDate,
      reason:
        form.reason.trim(),
      inspectionStatus: "Pending",
      settlementType:
        form.settlementType,
      settlementStatus: "Pending",
      stockAdjustment: "Pending",
      status: "Under Process",
      remarks:
        form.remarks.trim(),
    };

    setReturns((current) => [
      newReturn,
      ...current,
    ]);

    setForm(emptyReturnForm);
    setModalOpen(false);
  };

  return (
    <div className="sales-returns-page">
      <section className="sales-returns-header">
        <div>
          <p className="sales-returns-eyebrow">
            Sales Management
          </p>

          <h1>Sales Returns</h1>

          <p>
            Manage returned material,
            inspection, stock adjustment,
            replacement, refund and credit
            note settlement.
          </p>
        </div>

        <button
          type="button"
          className="sales-returns-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Sales Return
        </button>
      </section>

      <section className="sales-returns-summary-grid">
        <SummaryCard
          icon={<Undo2 size={20} />}
          label="Total Returns"
          value={summary.total}
          detail="Return records"
          type="total"
        />

        <SummaryCard
          icon={
            <RefreshCcw size={20} />
          }
          label="Under Process"
          value={summary.open}
          detail="Open return cases"
          type="process"
        />

        <SummaryCard
          icon={
            <CheckCircle2 size={20} />
          }
          label="Closed"
          value={summary.closed}
          detail="Completed returns"
          type="closed"
        />

        <SummaryCard
          icon={
            <AlertCircle size={20} />
          }
          label="Pending Settlement"
          value={
            summary.pendingSettlement
          }
          detail="Awaiting settlement"
          type="pending"
        />
      </section>

      <section className="sales-returns-panel">
        <div className="sales-returns-panel-header">
          <div>
            <h2>
              Sales Return Register
            </h2>

            <p>
              Returned material, inspection
              and settlement tracking.
            </p>
          </div>

          <span>
            {filteredReturns.length}{" "}
            Returns
          </span>
        </div>

        <div className="sales-returns-toolbar">
          <div className="sales-returns-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search return, invoice, customer, product or reason..."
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

        <div className="sales-returns-table-wrapper">
          <table className="sales-returns-table">
            <thead>
              <tr>
                <th>Return No.</th>
                <th>Invoice</th>
                <th>Sales Order</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Delivered Qty</th>
                <th>Return Qty</th>
                <th>Accepted</th>
                <th>Rejected</th>
                <th>Return Date</th>
                <th>Reason</th>
                <th>Inspection</th>
                <th>Settlement</th>
                <th>Settlement Status</th>
                <th>Stock Adjustment</th>
                <th>Status</th>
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
                      {item.invoice}
                    </td>

                    <td>
                      {item.salesOrder}
                    </td>

                    <td>
                      {item.customer}
                    </td>

                    <td>
                      {item.product}
                    </td>

                    <td>
                      {item.deliveredQty} KG
                    </td>

                    <td>
                      <strong className="sales-return-qty">
                        {item.returnQty} KG
                      </strong>
                    </td>

                    <td>
                      {item.acceptedQty} KG
                    </td>

                    <td>
                      {item.rejectedQty} KG
                    </td>

                    <td>
                      {item.returnDate}
                    </td>

                    <td>
                      {item.reason}
                    </td>

                    <td>
                      <span
                        className={`sales-return-inspection ${item.inspectionStatus
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {
                          item.inspectionStatus
                        }
                      </span>
                    </td>

                    <td>
                      {
                        item.settlementType
                      }
                    </td>

                    <td>
                      <span
                        className={`sales-return-settlement ${item.settlementStatus.toLowerCase()}`}
                      >
                        {
                          item.settlementStatus
                        }
                      </span>
                    </td>

                    <td>
                      <span
                        className={`sales-return-stock ${item.stockAdjustment.toLowerCase()}`}
                      >
                        {
                          item.stockAdjustment
                        }
                      </span>
                    </td>

                    <td>
                      <span
                        className={`sales-return-status ${item.status
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="sales-return-view-button"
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
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div
          className="sales-returns-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="sales-returns-modal">
            <div className="sales-returns-modal-header">
              <div>
                <p>
                  SALES RETURN ENTRY
                </p>

                <h2>
                  Create Sales Return
                </h2>

                <span>
                  Register material returned
                  by a customer.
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

            <div className="sales-returns-modal-body">
              <div className="sales-returns-form-grid">
                <FormField label="Invoice No. *">
                  <input
                    type="text"
                    value={form.invoice}
                    onChange={(event) =>
                      updateForm(
                        "invoice",
                        event.target.value
                      )
                    }
                    placeholder="INV-2026-..."
                  />
                </FormField>

                <FormField label="Sales Order">
                  <input
                    type="text"
                    value={
                      form.salesOrder
                    }
                    onChange={(event) =>
                      updateForm(
                        "salesOrder",
                        event.target.value
                      )
                    }
                    placeholder="SO-2026-..."
                  />
                </FormField>

                <FormField label="Customer *">
                  <input
                    type="text"
                    value={
                      form.customer
                    }
                    onChange={(event) =>
                      updateForm(
                        "customer",
                        event.target.value
                      )
                    }
                    placeholder="Customer company"
                  />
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

                <FormField label="Product *">
                  <input
                    type="text"
                    value={
                      form.product
                    }
                    onChange={(event) =>
                      updateForm(
                        "product",
                        event.target.value
                      )
                    }
                    placeholder="Returned product"
                  />
                </FormField>

                <FormField label="Delivered Quantity (KG) *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.deliveredQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "deliveredQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Return Quantity (KG) *">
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

                    <option value="Credit Note">
                      Credit Note
                    </option>

                    <option value="Refund">
                      Refund
                    </option>

                    <option value="Adjustment">
                      Adjustment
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
                    value={form.reason}
                    onChange={(event) =>
                      updateForm(
                        "reason",
                        event.target.value
                      )
                    }
                    placeholder="Reason for material return..."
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
                    placeholder="Optional internal remarks..."
                  />
                </FormField>
              </div>
            </div>

            <div className="sales-returns-modal-footer">
              <button
                type="button"
                className="sales-returns-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="sales-returns-save-button"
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

      {selectedReturn && (
        <div
          className="sales-returns-modal-backdrop"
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
          <div className="sales-returns-modal">
            <div className="sales-returns-modal-header">
              <div>
                <p>
                  RETURN DETAILS
                </p>

                <h2>
                  {selectedReturn.id}
                </h2>

                <span>
                  {
                    selectedReturn.customer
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

            <div className="sales-returns-modal-body">
              <div className="sales-returns-detail-grid">
                <Detail
                  label="Invoice"
                  value={
                    selectedReturn.invoice
                  }
                />

                <Detail
                  label="Sales Order"
                  value={
                    selectedReturn.salesOrder
                  }
                />

                <Detail
                  label="Customer"
                  value={
                    selectedReturn.customer
                  }
                />

                <Detail
                  label="Product"
                  value={
                    selectedReturn.product
                  }
                />

                <Detail
                  label="Delivered Quantity"
                  value={`${selectedReturn.deliveredQty} KG`}
                />

                <Detail
                  label="Return Quantity"
                  value={`${selectedReturn.returnQty} KG`}
                />

                <Detail
                  label="Accepted Quantity"
                  value={`${selectedReturn.acceptedQty} KG`}
                />

                <Detail
                  label="Rejected Quantity"
                  value={`${selectedReturn.rejectedQty} KG`}
                />

                <Detail
                  label="Return Date"
                  value={
                    selectedReturn.returnDate
                  }
                />

                <Detail
                  label="Return Reason"
                  value={
                    selectedReturn.reason
                  }
                />

                <Detail
                  label="Inspection"
                  value={
                    selectedReturn.inspectionStatus
                  }
                />

                <Detail
                  label="Settlement Type"
                  value={
                    selectedReturn.settlementType
                  }
                />

                <Detail
                  label="Settlement Status"
                  value={
                    selectedReturn.settlementStatus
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
                    selectedReturn.status
                  }
                />
              </div>
            </div>

            <div className="sales-returns-modal-footer">
              <button
                type="button"
                className="sales-returns-cancel-button"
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
      className={`sales-returns-summary-card ${type}`}
    >
      <div className="sales-returns-summary-icon">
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

function FormField({
  label,
  children,
  full = false,
}) {
  return (
    <label
      className={`sales-returns-form-field ${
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
}) {
  return (
    <div className="sales-return-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default SalesReturnsPage;