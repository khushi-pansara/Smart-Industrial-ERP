import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Eye,
  IndianRupee,
  Plus,
  Search,
  WalletCards,
  X,
} from "lucide-react";

import "../../styles/purchase/PaymentsPayablesPage.css";

const initialPayables = [
  {
    id: "PAY-2026-001",
    supplier: "Reliance Polymers",
    poNumber: "PO-2026-001",
    grnNumber: "GRN-2026-001",
    supplierInvoice: "RP-4587",
    invoiceDate: "18 Aug 2026",
    dueDate: "17 Sep 2026",
    invoiceAmount: 425000,
    amountPaid: 225000,
    outstandingAmount: 200000,
    paymentStatus: "Partially Paid",
    paymentMethod: "Bank Transfer",
    paymentReference: "UTR-RP4587-01",
    lastPaymentDate: "20 Aug 2026",
    overdueDays: 0,
    remarks: "Balance payable within credit period.",
  },
  {
    id: "PAY-2026-002",
    supplier: "Gujarat Polymer Traders",
    poNumber: "PO-2026-002",
    grnNumber: "GRN-2026-002",
    supplierInvoice: "GPT-8821",
    invoiceDate: "20 Aug 2026",
    dueDate: "04 Oct 2026",
    invoiceAmount: 315000,
    amountPaid: 0,
    outstandingAmount: 315000,
    paymentStatus: "Unpaid",
    paymentMethod: "-",
    paymentReference: "-",
    lastPaymentDate: "-",
    overdueDays: 0,
    remarks: "45-day credit terms.",
  },
  {
    id: "PAY-2026-003",
    supplier: "Industrial Polymer Supply",
    poNumber: "PO-2026-004",
    grnNumber: "GRN-2026-003",
    supplierInvoice: "IPS-5109",
    invoiceDate: "19 Aug 2026",
    dueDate: "03 Sep 2026",
    invoiceAmount: 148000,
    amountPaid: 148000,
    outstandingAmount: 0,
    paymentStatus: "Paid",
    paymentMethod: "NEFT",
    paymentReference: "NEFT-IPS-5109",
    lastPaymentDate: "20 Aug 2026",
    overdueDays: 0,
    remarks: "Payment completed.",
  },
  {
    id: "PAY-2026-004",
    supplier: "Prime Engineering Plastics",
    poNumber: "PO-2026-005",
    grnNumber: "GRN-2026-004",
    supplierInvoice: "PEP-7724",
    invoiceDate: "10 Jul 2026",
    dueDate: "09 Aug 2026",
    invoiceAmount: 260000,
    amountPaid: 160000,
    outstandingAmount: 100000,
    paymentStatus: "Overdue",
    paymentMethod: "RTGS",
    paymentReference: "RTGS-PEP-01",
    lastPaymentDate: "25 Jul 2026",
    overdueDays: 11,
    remarks: "Follow-up required for balance payment.",
  },
];

const emptyPaymentForm = {
  payableId: "",
  supplier: "",
  poNumber: "",
  grnNumber: "",
  supplierInvoice: "",
  invoiceAmount: "",
  currentOutstanding: "",
  paymentAmount: "",
  paymentDate: new Date()
    .toISOString()
    .split("T")[0],
  paymentMethod: "Bank Transfer",
  paymentReference: "",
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

function PaymentsPayablesPage() {
  const [payables, setPayables] =
    useState(initialPayables);

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    paymentModalOpen,
    setPaymentModalOpen,
  ] = useState(false);

  const [
    selectedPayable,
    setSelectedPayable,
  ] = useState(null);

  const [
    paymentForm,
    setPaymentForm,
  ] = useState(emptyPaymentForm);

  const summary = useMemo(() => {
    const totalPayable =
      payables.reduce(
        (total, item) =>
          total +
          item.invoiceAmount,
        0
      );

    const totalPaid =
      payables.reduce(
        (total, item) =>
          total +
          item.amountPaid,
        0
      );

    const outstanding =
      payables.reduce(
        (total, item) =>
          total +
          item.outstandingAmount,
        0
      );

    const overdue =
      payables.filter(
        (item) =>
          item.paymentStatus ===
            "Overdue" ||
          item.overdueDays > 0
      ).length;

    return {
      totalPayable,
      totalPaid,
      outstanding,
      overdue,
    };
  }, [payables]);

  const filteredPayables =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return payables.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.supplier,
              item.poNumber,
              item.grnNumber,
              item.supplierInvoice,
              item.paymentStatus,
              item.paymentMethod,
              item.paymentReference,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter ===
              "All" ||
            item.paymentStatus ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      payables,
      search,
      statusFilter,
    ]);

  const updatePaymentForm = (
    field,
    value
  ) => {
    setPaymentForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const openPaymentModal = (
    payable = null
  ) => {
    if (payable) {
      setPaymentForm({
        payableId: payable.id,
        supplier:
          payable.supplier,
        poNumber:
          payable.poNumber,
        grnNumber:
          payable.grnNumber,
        supplierInvoice:
          payable.supplierInvoice,
        invoiceAmount:
          payable.invoiceAmount,
        currentOutstanding:
          payable.outstandingAmount,
        paymentAmount: "",
        paymentDate:
          new Date()
            .toISOString()
            .split("T")[0],
        paymentMethod:
          "Bank Transfer",
        paymentReference: "",
        remarks: "",
      });
    } else {
      setPaymentForm(
        emptyPaymentForm
      );
    }

    setPaymentModalOpen(true);
  };

  const closePaymentModal = () => {
    setPaymentModalOpen(false);

    setPaymentForm(
      emptyPaymentForm
    );
  };

  const handleRecordPayment = () => {
    if (
      !paymentForm.supplier.trim()
    ) {
      alert(
        "Please enter supplier."
      );
      return;
    }

    if (
      !paymentForm.supplierInvoice.trim()
    ) {
      alert(
        "Please enter supplier invoice number."
      );
      return;
    }

    const invoiceAmount =
      Number(
        paymentForm.invoiceAmount
      ) || 0;

    const currentOutstanding =
      Number(
        paymentForm.currentOutstanding
      ) || invoiceAmount;

    const paymentAmount =
      Number(
        paymentForm.paymentAmount
      ) || 0;

    if (invoiceAmount <= 0) {
      alert(
        "Please enter valid invoice amount."
      );
      return;
    }

    if (paymentAmount <= 0) {
      alert(
        "Please enter valid payment amount."
      );
      return;
    }

    if (
      paymentAmount >
      currentOutstanding
    ) {
      alert(
        "Payment amount cannot be greater than outstanding amount."
      );
      return;
    }

    if (
      !paymentForm.paymentReference.trim()
    ) {
      alert(
        "Please enter payment reference / UTR / cheque number."
      );
      return;
    }

    if (
      paymentForm.payableId
    ) {
      setPayables(
        (current) =>
          current.map((item) => {
            if (
              item.id !==
              paymentForm.payableId
            ) {
              return item;
            }

            const newAmountPaid =
              item.amountPaid +
              paymentAmount;

            const newOutstanding =
              Math.max(
                item.invoiceAmount -
                  newAmountPaid,
                0
              );

            const newStatus =
              newOutstanding === 0
                ? "Paid"
                : "Partially Paid";

            return {
              ...item,
              amountPaid:
                newAmountPaid,
              outstandingAmount:
                newOutstanding,
              paymentStatus:
                newStatus,
              paymentMethod:
                paymentForm.paymentMethod,
              paymentReference:
                paymentForm.paymentReference.trim(),
              lastPaymentDate:
                formatDate(
                  paymentForm.paymentDate
                ),
              overdueDays:
                newOutstanding === 0
                  ? 0
                  : item.overdueDays,
              remarks:
                paymentForm.remarks.trim() ||
                item.remarks,
            };
          })
      );
    } else {
      const nextNumber =
        payables.length + 1;

      const outstandingAmount =
        invoiceAmount -
        paymentAmount;

      const paymentStatus =
        outstandingAmount === 0
          ? "Paid"
          : "Partially Paid";

      const newPayable = {
        id: `PAY-2026-${String(
          nextNumber
        ).padStart(3, "0")}`,
        supplier:
          paymentForm.supplier.trim(),
        poNumber:
          paymentForm.poNumber.trim() ||
          "-",
        grnNumber:
          paymentForm.grnNumber.trim() ||
          "-",
        supplierInvoice:
          paymentForm.supplierInvoice.trim(),
        invoiceDate: "-",
        dueDate: "-",
        invoiceAmount,
        amountPaid:
          paymentAmount,
        outstandingAmount,
        paymentStatus,
        paymentMethod:
          paymentForm.paymentMethod,
        paymentReference:
          paymentForm.paymentReference.trim(),
        lastPaymentDate:
          formatDate(
            paymentForm.paymentDate
          ),
        overdueDays: 0,
        remarks:
          paymentForm.remarks.trim(),
      };

      setPayables(
        (current) => [
          newPayable,
          ...current,
        ]
      );
    }

    closePaymentModal();
  };

  return (
    <div className="purchase-payables-page">
      <section className="purchase-payables-header">
        <div>
          <p className="purchase-payables-eyebrow">
            Purchase Management
          </p>

          <h1>
            Payments & Payables
          </h1>

          <p>
            Track supplier invoices,
            payments made, credit terms,
            outstanding balances,
            overdue amounts and payment
            references.
          </p>
        </div>

        <button
          type="button"
          className="purchase-payables-primary-button"
          onClick={() =>
            openPaymentModal()
          }
        >
          <Plus size={16} />
          Record Payment
        </button>
      </section>

      <section className="purchase-payables-summary-grid">
        <SummaryCard
          icon={
            <IndianRupee
              size={20}
            />
          }
          label="Total Payable"
          value={formatCurrency(
            summary.totalPayable
          )}
          detail="Supplier invoice value"
          type="total"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Total Paid"
          value={formatCurrency(
            summary.totalPaid
          )}
          detail="Payments completed"
          type="paid"
        />

        <SummaryCard
          icon={
            <WalletCards
              size={20}
            />
          }
          label="Outstanding"
          value={formatCurrency(
            summary.outstanding
          )}
          detail="Amount still payable"
          type="outstanding"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Overdue Accounts"
          value={summary.overdue}
          detail="Supplier payments overdue"
          type="overdue"
        />
      </section>

      <section className="purchase-payables-panel">
        <div className="purchase-payables-panel-header">
          <div>
            <h2>
              Supplier Payables Register
            </h2>

            <p>
              Invoice-wise supplier
              payment and outstanding
              tracking.
            </p>
          </div>

          <span>
            {filteredPayables.length}{" "}
            Records
          </span>
        </div>

        <div className="purchase-payables-toolbar">
          <div className="purchase-payables-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search supplier, invoice, PO, GRN or payment reference..."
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
              All Payment Status
            </option>

            <option value="Unpaid">
              Unpaid
            </option>

            <option value="Partially Paid">
              Partially Paid
            </option>

            <option value="Paid">
              Paid
            </option>

            <option value="Overdue">
              Overdue
            </option>
          </select>
        </div>

        <div className="purchase-payables-table-wrapper">
          <table className="purchase-payables-table">
            <thead>
              <tr>
                <th>Payable ID</th>
                <th>Supplier</th>
                <th>PO Number</th>
                <th>GRN Number</th>
                <th>Supplier Invoice</th>
                <th>Invoice Date</th>
                <th>Due Date</th>
                <th>Invoice Amount</th>
                <th>Amount Paid</th>
                <th>Outstanding</th>
                <th>Status</th>
                <th>Payment Method</th>
                <th>Reference</th>
                <th>Last Payment</th>
                <th>Overdue</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPayables.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {item.supplier}
                    </td>

                    <td>
                      {item.poNumber}
                    </td>

                    <td>
                      {item.grnNumber}
                    </td>

                    <td>
                      {
                        item.supplierInvoice
                      }
                    </td>

                    <td>
                      {item.invoiceDate}
                    </td>

                    <td>
                      {item.dueDate}
                    </td>

                    <td>
                      {formatCurrency(
                        item.invoiceAmount
                      )}
                    </td>

                    <td className="purchase-payables-paid-value">
                      {formatCurrency(
                        item.amountPaid
                      )}
                    </td>

                    <td
                      className={
                        item.outstandingAmount >
                        0
                          ? "purchase-payables-outstanding-value"
                          : ""
                      }
                    >
                      {formatCurrency(
                        item.outstandingAmount
                      )}
                    </td>

                    <td>
                      <PaymentStatusBadge
                        value={
                          item.paymentStatus
                        }
                      />
                    </td>

                    <td>
                      {
                        item.paymentMethod
                      }
                    </td>

                    <td>
                      {
                        item.paymentReference
                      }
                    </td>

                    <td>
                      {
                        item.lastPaymentDate
                      }
                    </td>

                    <td>
                      {item.overdueDays >
                      0 ? (
                        <span className="purchase-payables-overdue-days">
                          {
                            item.overdueDays
                          }{" "}
                          Days
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td>
                      <div className="purchase-payables-actions">
                        <button
                          type="button"
                          className="purchase-payables-view-button"
                          onClick={() =>
                            setSelectedPayable(
                              item
                            )
                          }
                        >
                          <Eye
                            size={14}
                          />
                          View
                        </button>

                        {item.outstandingAmount >
                          0 && (
                          <button
                            type="button"
                            className="purchase-payables-pay-button"
                            onClick={() =>
                              openPaymentModal(
                                item
                              )
                            }
                          >
                            <IndianRupee
                              size={13}
                            />
                            Pay
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              )}

              {filteredPayables.length ===
                0 && (
                <tr>
                  <td
                    colSpan="16"
                    className="purchase-payables-empty"
                  >
                    No payable records
                    match your search or
                    filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          RECORD PAYMENT MODAL
          ======================================== */}

      {paymentModalOpen && (
        <div
          className="purchase-payables-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closePaymentModal();
            }
          }}
        >
          <div className="purchase-payables-modal">
            <div className="purchase-payables-modal-header">
              <div>
                <p>
                  SUPPLIER PAYMENT
                </p>

                <h2>
                  Record Payment
                </h2>

                <span>
                  Record a full or partial
                  payment made to a
                  supplier.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  closePaymentModal
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-payables-modal-body">
              <div className="purchase-payables-form-grid">
                <FormField label="Supplier *">
                  <input
                    type="text"
                    value={
                      paymentForm.supplier
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "supplier",
                        event.target.value
                      )
                    }
                    placeholder="Supplier company"
                  />
                </FormField>

                <FormField label="Supplier Invoice *">
                  <input
                    type="text"
                    value={
                      paymentForm.supplierInvoice
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "supplierInvoice",
                        event.target.value
                      )
                    }
                    placeholder="Supplier invoice number"
                  />
                </FormField>

                <FormField label="PO Number">
                  <input
                    type="text"
                    value={
                      paymentForm.poNumber
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "poNumber",
                        event.target.value
                      )
                    }
                    placeholder="PO-2026-..."
                  />
                </FormField>

                <FormField label="GRN Number">
                  <input
                    type="text"
                    value={
                      paymentForm.grnNumber
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "grnNumber",
                        event.target.value
                      )
                    }
                    placeholder="GRN-2026-..."
                  />
                </FormField>

                <FormField label="Invoice Amount *">
                  <input
                    type="number"
                    min="0"
                    value={
                      paymentForm.invoiceAmount
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "invoiceAmount",
                        event.target.value
                      )
                    }
                    disabled={
                      Boolean(
                        paymentForm.payableId
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Current Outstanding">
                  <input
                    type="number"
                    min="0"
                    value={
                      paymentForm.currentOutstanding
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "currentOutstanding",
                        event.target.value
                      )
                    }
                    disabled={
                      Boolean(
                        paymentForm.payableId
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Payment Amount *">
                  <input
                    type="number"
                    min="0"
                    value={
                      paymentForm.paymentAmount
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "paymentAmount",
                        event.target.value
                      )
                    }
                    placeholder="Amount being paid"
                  />
                </FormField>

                <FormField label="Payment Date">
                  <input
                    type="date"
                    value={
                      paymentForm.paymentDate
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "paymentDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Payment Method">
                  <select
                    value={
                      paymentForm.paymentMethod
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "paymentMethod",
                        event.target.value
                      )
                    }
                  >
                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>

                    <option value="NEFT">
                      NEFT
                    </option>

                    <option value="RTGS">
                      RTGS
                    </option>

                    <option value="IMPS">
                      IMPS
                    </option>

                    <option value="UPI">
                      UPI
                    </option>

                    <option value="Cheque">
                      Cheque
                    </option>

                    <option value="Cash">
                      Cash
                    </option>

                    <option value="Adjustment">
                      Adjustment
                    </option>
                  </select>
                </FormField>

                <FormField label="Reference / UTR / Cheque No. *">
                  <input
                    type="text"
                    value={
                      paymentForm.paymentReference
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "paymentReference",
                        event.target.value
                      )
                    }
                    placeholder="Payment reference"
                  />
                </FormField>

                <FormField
                  label="Remarks"
                  full
                >
                  <textarea
                    value={
                      paymentForm.remarks
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "remarks",
                        event.target.value
                      )
                    }
                    placeholder="Optional payment notes..."
                  />
                </FormField>
              </div>

              {paymentForm.payableId && (
                <div className="purchase-payables-payment-preview">
                  <Clock3 size={18} />

                  <div>
                    <strong>
                      Payment Balance
                    </strong>

                    <p>
                      Current outstanding:{" "}
                      <b>
                        {formatCurrency(
                          Number(
                            paymentForm.currentOutstanding
                          ) || 0
                        )}
                      </b>
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="purchase-payables-modal-footer">
              <button
                type="button"
                className="purchase-payables-cancel-button"
                onClick={
                  closePaymentModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="purchase-payables-save-button"
                onClick={
                  handleRecordPayment
                }
              >
                <WalletCards
                  size={15}
                />
                Record Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          PAYABLE DETAILS
          ======================================== */}

      {selectedPayable && (
        <div
          className="purchase-payables-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedPayable(
                null
              );
            }
          }}
        >
          <div className="purchase-payables-modal">
            <div className="purchase-payables-modal-header">
              <div>
                <p>
                  PAYABLE DETAILS
                </p>

                <h2>
                  {
                    selectedPayable.id
                  }
                </h2>

                <span>
                  {
                    selectedPayable.supplier
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedPayable(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-payables-modal-body">
              <div className="purchase-payables-detail-grid">
                <Detail
                  label="Supplier"
                  value={
                    selectedPayable.supplier
                  }
                />

                <Detail
                  label="Supplier Invoice"
                  value={
                    selectedPayable.supplierInvoice
                  }
                />

                <Detail
                  label="Purchase Order"
                  value={
                    selectedPayable.poNumber
                  }
                />

                <Detail
                  label="GRN Number"
                  value={
                    selectedPayable.grnNumber
                  }
                />

                <Detail
                  label="Invoice Date"
                  value={
                    selectedPayable.invoiceDate
                  }
                />

                <Detail
                  label="Due Date"
                  value={
                    selectedPayable.dueDate
                  }
                />

                <Detail
                  label="Invoice Amount"
                  value={formatCurrency(
                    selectedPayable.invoiceAmount
                  )}
                />

                <Detail
                  label="Amount Paid"
                  value={formatCurrency(
                    selectedPayable.amountPaid
                  )}
                />

                <Detail
                  label="Outstanding Amount"
                  value={formatCurrency(
                    selectedPayable.outstandingAmount
                  )}
                />

                <Detail
                  label="Payment Status"
                  value={
                    selectedPayable.paymentStatus
                  }
                />

                <Detail
                  label="Payment Method"
                  value={
                    selectedPayable.paymentMethod
                  }
                />

                <Detail
                  label="Payment Reference"
                  value={
                    selectedPayable.paymentReference
                  }
                />

                <Detail
                  label="Last Payment Date"
                  value={
                    selectedPayable.lastPaymentDate
                  }
                />

                <Detail
                  label="Overdue Days"
                  value={
                    selectedPayable.overdueDays >
                    0
                      ? `${selectedPayable.overdueDays} Days`
                      : "Not Overdue"
                  }
                />

                <Detail
                  label="Remarks"
                  value={
                    selectedPayable.remarks ||
                    "-"
                  }
                  full
                />
              </div>
            </div>

            <div className="purchase-payables-modal-footer">
              {selectedPayable.outstandingAmount >
                0 && (
                <button
                  type="button"
                  className="purchase-payables-save-button"
                  onClick={() => {
                    const payable =
                      selectedPayable;

                    setSelectedPayable(
                      null
                    );

                    openPaymentModal(
                      payable
                    );
                  }}
                >
                  <IndianRupee
                    size={15}
                  />
                  Record Payment
                </button>
              )}

              <button
                type="button"
                className="purchase-payables-cancel-button"
                onClick={() =>
                  setSelectedPayable(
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
      className={`purchase-payables-summary-card ${type}`}
    >
      <div className="purchase-payables-summary-icon">
        {icon}
      </div>

      <div>
        <p>{label}</p>

        <h3>{value}</h3>

        <span>
          {detail}
        </span>
      </div>
    </div>
  );
}

function PaymentStatusBadge({
  value,
}) {
  const className = value
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`purchase-payables-status ${className}`}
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
      className={`purchase-payables-form-field ${
        full
          ? "full"
          : ""
      }`}
    >
      <span>
        {label}
      </span>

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
      className={`purchase-payables-detail ${
        full
          ? "full"
          : ""
      }`}
    >
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default PaymentsPayablesPage;