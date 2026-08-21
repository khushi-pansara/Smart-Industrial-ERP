import { useMemo, useState } from "react";

import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Eye,
  IndianRupee,
  Plus,
  Search,
  WalletCards,
  X,
} from "lucide-react";

import "../../styles/sales/PaymentsReceivablesPage.css";

const initialReceivables = [
  {
    id: "REC-001",
    invoice: "INV-2026-1028",
    customer: "Apex Engineering",
    invoiceAmount: 132750,
    received: 132750,
    outstanding: 0,
    dueDate: "02 Sep 2026",
    paymentStatus: "Paid",
    lastPaymentDate: "19 Aug 2026",
    paymentMode: "Bank Transfer",
    reference: "UTR-AXP-88124",
  },
  {
    id: "REC-002",
    invoice: "INV-2026-1027",
    customer: "Shree Industries",
    invoiceAmount: 86751,
    received: 0,
    outstanding: 86751,
    dueDate: "30 Aug 2026",
    paymentStatus: "Pending",
    lastPaymentDate: "-",
    paymentMode: "-",
    reference: "-",
  },
  {
    id: "REC-003",
    invoice: "INV-2026-1026",
    customer: "Prime Polymers",
    invoiceAmount: 218000,
    received: 100000,
    outstanding: 118000,
    dueDate: "28 Aug 2026",
    paymentStatus: "Partial",
    lastPaymentDate: "18 Aug 2026",
    paymentMode: "Cheque",
    reference: "CHQ-418762",
  },
  {
    id: "REC-004",
    invoice: "INV-2026-1025",
    customer: "Western Engineering",
    invoiceAmount: 74200,
    received: 0,
    outstanding: 74200,
    dueDate: "20 Aug 2026",
    paymentStatus: "Overdue",
    lastPaymentDate: "-",
    paymentMode: "-",
    reference: "-",
  },
];

const initialPaymentHistory = [
  {
    id: "PAY-2026-001",
    invoice: "INV-2026-1028",
    customer: "Apex Engineering",
    paymentDate: "19 Aug 2026",
    amount: 132750,
    paymentMode: "Bank Transfer",
    reference: "UTR-AXP-88124",
    bankAccount: "HDFC Current Account",
    remarks: "Full payment received",
  },
  {
    id: "PAY-2026-002",
    invoice: "INV-2026-1026",
    customer: "Prime Polymers",
    paymentDate: "18 Aug 2026",
    amount: 100000,
    paymentMode: "Cheque",
    reference: "CHQ-418762",
    bankAccount: "ICICI Current Account",
    remarks: "Part payment",
  },
];

const emptyPaymentForm = {
  receivableId: "",
  paymentAmount: "",
  paymentDate: new Date()
    .toISOString()
    .split("T")[0],
  paymentMode: "Bank Transfer",
  reference: "",
  bankAccount: "",
  remarks: "",
};

function PaymentsReceivablesPage() {
  const [receivables, setReceivables] =
    useState(initialReceivables);

  const [
    paymentHistory,
    setPaymentHistory,
  ] = useState(initialPaymentHistory);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [
    selectedReceivable,
    setSelectedReceivable,
  ] = useState(null);

  const [
    paymentModalOpen,
    setPaymentModalOpen,
  ] = useState(false);

  const [
    paymentForm,
    setPaymentForm,
  ] = useState(emptyPaymentForm);

  const summary = useMemo(() => {
    const totalInvoiceValue =
      receivables.reduce(
        (total, item) =>
          total + item.invoiceAmount,
        0
      );

    const collected =
      receivables.reduce(
        (total, item) =>
          total + item.received,
        0
      );

    const outstanding =
      receivables.reduce(
        (total, item) =>
          total + item.outstanding,
        0
      );

    const overdueAmount =
      receivables
        .filter(
          (item) =>
            item.paymentStatus ===
            "Overdue"
        )
        .reduce(
          (total, item) =>
            total + item.outstanding,
          0
        );

    return {
      totalInvoiceValue,
      collected,
      outstanding,
      overdueAmount,
    };
  }, [receivables]);

  const filteredReceivables =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return receivables.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.invoice,
              item.customer,
              item.reference,
              item.paymentMode,
              item.paymentStatus,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter === "All" ||
            item.paymentStatus ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      receivables,
      search,
      statusFilter,
    ]);

  const selectedPaymentInvoice =
    useMemo(() => {
      return receivables.find(
        (item) =>
          item.id ===
          paymentForm.receivableId
      );
    }, [
      receivables,
      paymentForm.receivableId,
    ]);

  const updatePaymentForm = (
    field,
    value
  ) => {
    setPaymentForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const openGeneralPaymentModal =
    () => {
      setPaymentForm(
        emptyPaymentForm
      );

      setPaymentModalOpen(true);
    };

  const openInvoicePaymentModal = (
    item
  ) => {
    setPaymentForm({
      ...emptyPaymentForm,
      receivableId: item.id,
    });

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
      !paymentForm.receivableId
    ) {
      alert(
        "Please select an invoice."
      );
      return;
    }

    const target =
      receivables.find(
        (item) =>
          item.id ===
          paymentForm.receivableId
      );

    if (!target) {
      alert(
        "Selected invoice could not be found."
      );
      return;
    }

    if (
      target.outstanding <= 0
    ) {
      alert(
        "This invoice is already fully paid."
      );
      return;
    }

    const amount =
      Number(
        paymentForm.paymentAmount
      ) || 0;

    if (amount <= 0) {
      alert(
        "Please enter a valid payment amount."
      );
      return;
    }

    if (
      amount >
      target.outstanding
    ) {
      alert(
        "Payment amount cannot be greater than the current outstanding amount."
      );
      return;
    }

    if (
      !paymentForm.paymentDate
    ) {
      alert(
        "Please select payment date."
      );
      return;
    }

    const newReceived =
      target.received + amount;

    const newOutstanding =
      target.outstanding - amount;

    let newStatus =
      "Partial";

    if (
      newOutstanding <= 0
    ) {
      newStatus = "Paid";
    }

    const formattedDate =
      new Date(
        paymentForm.paymentDate
      ).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );

    setReceivables((current) =>
      current.map((item) =>
        item.id === target.id
          ? {
              ...item,
              received:
                newReceived,
              outstanding:
                newOutstanding,
              paymentStatus:
                newStatus,
              lastPaymentDate:
                formattedDate,
              paymentMode:
                paymentForm.paymentMode,
              reference:
                paymentForm.reference.trim() ||
                "-",
            }
          : item
      )
    );

    const paymentRecord = {
      id: `PAY-${Date.now()}`,
      invoice: target.invoice,
      customer: target.customer,
      paymentDate:
        formattedDate,
      amount,
      paymentMode:
        paymentForm.paymentMode,
      reference:
        paymentForm.reference.trim() ||
        "-",
      bankAccount:
        paymentForm.bankAccount.trim() ||
        "-",
      remarks:
        paymentForm.remarks.trim() ||
        "-",
    };

    setPaymentHistory(
      (current) => [
        paymentRecord,
        ...current,
      ]
    );

    closePaymentModal();
  };

  return (
    <div className="payments-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="payments-header">
        <div>
          <p className="payments-eyebrow">
            Sales Management
          </p>

          <h1>
            Payments & Receivables
          </h1>

          <p>
            Track customer collections,
            pending balances, overdue
            invoices and payment activity.
          </p>
        </div>

        <button
          type="button"
          className="payments-primary-button"
          onClick={
            openGeneralPaymentModal
          }
        >
          <Plus size={16} />
          Payment Received
        </button>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="payments-summary-grid">
        <SummaryCard
          icon={
            <IndianRupee size={20} />
          }
          label="Invoice Value"
          value={`₹${summary.totalInvoiceValue.toLocaleString(
            "en-IN"
          )}`}
          detail="Total billed amount"
          type="total"
        />

        <SummaryCard
          icon={
            <CheckCircle2 size={20} />
          }
          label="Collected"
          value={`₹${summary.collected.toLocaleString(
            "en-IN"
          )}`}
          detail="Customer payments received"
          type="collected"
        />

        <SummaryCard
          icon={<Clock3 size={20} />}
          label="Outstanding"
          value={`₹${summary.outstanding.toLocaleString(
            "en-IN"
          )}`}
          detail="Pending receivables"
          type="outstanding"
        />

        <SummaryCard
          icon={
            <AlertCircle size={20} />
          }
          label="Overdue"
          value={`₹${summary.overdueAmount.toLocaleString(
            "en-IN"
          )}`}
          detail="Past due amount"
          type="overdue"
        />
      </section>

      {/* ========================================
          RECEIVABLE REGISTER
          ======================================== */}

      <section className="payments-panel">
        <div className="payments-panel-header">
          <div>
            <h2>
              Receivables Register
            </h2>

            <p>
              Customer invoice balances
              and collection status.
            </p>
          </div>

          <span>
            {filteredReceivables.length}{" "}
            Records
          </span>
        </div>

        <div className="payments-toolbar">
          <div className="payments-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search invoice, customer, payment mode or reference..."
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

            <option value="Paid">
              Paid
            </option>

            <option value="Partial">
              Partial
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Overdue">
              Overdue
            </option>
          </select>
        </div>

        <div className="payments-table-wrapper">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Invoice Amount</th>
                <th>Received</th>
                <th>Outstanding</th>
                <th>Due Date</th>
                <th>Payment Status</th>
                <th>Last Payment</th>
                <th>Payment Mode</th>
                <th>Reference</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReceivables.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.invoice}
                      </strong>
                    </td>

                    <td>
                      {item.customer}
                    </td>

                    <td>
                      ₹
                      {item.invoiceAmount.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      <span className="payment-received">
                        ₹
                        {item.received.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </td>

                    <td>
                      <span
                        className={
                          item.outstanding >
                          0
                            ? "payment-outstanding"
                            : ""
                        }
                      >
                        ₹
                        {item.outstanding.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </td>

                    <td>
                      {item.dueDate}
                    </td>

                    <td>
                      <span
                        className={`payment-status ${item.paymentStatus.toLowerCase()}`}
                      >
                        {
                          item.paymentStatus
                        }
                      </span>
                    </td>

                    <td>
                      {
                        item.lastPaymentDate
                      }
                    </td>

                    <td>
                      {item.paymentMode}
                    </td>

                    <td>
                      {item.reference}
                    </td>

                    <td>
                      <div className="payments-actions">
                        <button
                          type="button"
                          className="payments-view-button"
                          onClick={() =>
                            setSelectedReceivable(
                              item
                            )
                          }
                        >
                          <Eye size={14} />
                          View
                        </button>

                        {item.outstanding >
                          0 && (
                          <button
                            type="button"
                            className="payments-record-button"
                            onClick={() =>
                              openInvoicePaymentModal(
                                item
                              )
                            }
                          >
                            <Plus
                              size={14}
                            />
                            Record
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          PAYMENT HISTORY
          ======================================== */}

      <section className="payments-panel payments-history-panel">
        <div className="payments-panel-header">
          <div>
            <h2>
              Payment History
            </h2>

            <p>
              Individual customer payment
              transactions recorded against
              invoices.
            </p>
          </div>

          <span>
            {paymentHistory.length}{" "}
            Payments
          </span>
        </div>

        <div className="payments-history-table-wrapper">
          <table className="payments-history-table">
            <thead>
              <tr>
                <th>Payment No.</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Invoice</th>
                <th>Amount</th>
                <th>Payment Mode</th>
                <th>Reference</th>
                <th>Bank / Account</th>
                <th>Remarks</th>
              </tr>
            </thead>

            <tbody>
              {paymentHistory.map(
                (payment) => (
                  <tr key={payment.id}>
                    <td>
                      <strong>
                        {payment.id}
                      </strong>
                    </td>

                    <td>
                      {
                        payment.paymentDate
                      }
                    </td>

                    <td>
                      {payment.customer}
                    </td>

                    <td>
                      {payment.invoice}
                    </td>

                    <td>
                      <strong className="payment-history-amount">
                        ₹
                        {payment.amount.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </td>

                    <td>
                      {
                        payment.paymentMode
                      }
                    </td>

                    <td>
                      {payment.reference}
                    </td>

                    <td>
                      {
                        payment.bankAccount
                      }
                    </td>

                    <td>
                      {payment.remarks}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          VIEW RECEIVABLE MODAL
          ======================================== */}

      {selectedReceivable && (
        <div
          className="payments-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedReceivable(
                null
              );
            }
          }}
        >
          <div className="payments-modal">
            <div className="payments-modal-header">
              <div>
                <p>
                  RECEIVABLE DETAILS
                </p>

                <h2>
                  {
                    selectedReceivable.invoice
                  }
                </h2>

                <span>
                  {
                    selectedReceivable.customer
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedReceivable(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="payments-modal-body">
              <div className="payments-detail-grid">
                <Detail
                  label="Invoice Amount"
                  value={`₹${selectedReceivable.invoiceAmount.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Amount Received"
                  value={`₹${selectedReceivable.received.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Outstanding"
                  value={`₹${selectedReceivable.outstanding.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Due Date"
                  value={
                    selectedReceivable.dueDate
                  }
                />

                <Detail
                  label="Payment Status"
                  value={
                    selectedReceivable.paymentStatus
                  }
                />

                <Detail
                  label="Last Payment Date"
                  value={
                    selectedReceivable.lastPaymentDate
                  }
                />

                <Detail
                  label="Payment Mode"
                  value={
                    selectedReceivable.paymentMode
                  }
                />

                <Detail
                  label="Reference"
                  value={
                    selectedReceivable.reference
                  }
                />
              </div>
            </div>

            <div className="payments-modal-footer">
              <button
                type="button"
                className="payments-cancel-button"
                onClick={() =>
                  setSelectedReceivable(
                    null
                  )
                }
              >
                Close
              </button>

              {selectedReceivable.outstanding >
                0 && (
                <button
                  type="button"
                  className="payments-save-button"
                  onClick={() => {
                    openInvoicePaymentModal(
                      selectedReceivable
                    );

                    setSelectedReceivable(
                      null
                    );
                  }}
                >
                  <WalletCards
                    size={15}
                  />
                  Record Payment
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          PAYMENT RECEIVED MODAL
          ======================================== */}

      {paymentModalOpen && (
        <div
          className="payments-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closePaymentModal();
            }
          }}
        >
          <div className="payments-modal payments-received-modal">
            <div className="payments-modal-header">
              <div>
                <p>
                  PAYMENT ENTRY
                </p>

                <h2>
                  Payment Received
                </h2>

                <span>
                  Record an incoming
                  customer payment.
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

            <div className="payments-modal-body">
              <div className="payments-form-grid">
                <FormField
                  label="Invoice / Customer *"
                  full
                >
                  <select
                    value={
                      paymentForm.receivableId
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "receivableId",
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Select invoice
                    </option>

                    {receivables
                      .filter(
                        (item) =>
                          item.outstanding >
                          0
                      )
                      .map((item) => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.invoice} —{" "}
                          {item.customer}
                        </option>
                      ))}
                  </select>
                </FormField>
              </div>

              {selectedPaymentInvoice && (
                <div className="payments-balance-card">
                  <div>
                    <span>
                      Customer
                    </span>

                    <strong>
                      {
                        selectedPaymentInvoice.customer
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Invoice Amount
                    </span>

                    <strong>
                      ₹
                      {selectedPaymentInvoice.invoiceAmount.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Already Received
                    </span>

                    <strong>
                      ₹
                      {selectedPaymentInvoice.received.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Current Outstanding
                    </span>

                    <strong className="payments-balance-due">
                      ₹
                      {selectedPaymentInvoice.outstanding.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                </div>
              )}

              <div className="payments-form-grid">
                <FormField label="Payment Amount *">
                  <input
                    type="number"
                    min="0"
                    max={
                      selectedPaymentInvoice
                        ?.outstanding ||
                      undefined
                    }
                    value={
                      paymentForm.paymentAmount
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "paymentAmount",
                        event.target.value
                      )
                    }
                    placeholder="₹"
                  />
                </FormField>

                <FormField label="Payment Date *">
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

                <FormField label="Payment Mode">
                  <select
                    value={
                      paymentForm.paymentMode
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "paymentMode",
                        event.target.value
                      )
                    }
                  >
                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>

                    <option value="RTGS">
                      RTGS
                    </option>

                    <option value="NEFT">
                      NEFT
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

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </FormField>

                <FormField label="Transaction / UTR / Cheque No.">
                  <input
                    type="text"
                    value={
                      paymentForm.reference
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "reference",
                        event.target.value
                      )
                    }
                    placeholder="Payment reference"
                  />
                </FormField>

                <FormField label="Bank / Account">
                  <input
                    type="text"
                    value={
                      paymentForm.bankAccount
                    }
                    onChange={(event) =>
                      updatePaymentForm(
                        "bankAccount",
                        event.target.value
                      )
                    }
                    placeholder="Receiving bank/account"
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
                    placeholder="Optional payment remarks..."
                  />
                </FormField>
              </div>

              {selectedPaymentInvoice &&
                Number(
                  paymentForm.paymentAmount
                ) > 0 && (
                  <div className="payment-preview-card">
                    <div>
                      <span>
                        Current Outstanding
                      </span>

                      <strong>
                        ₹
                        {selectedPaymentInvoice.outstanding.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Payment Received
                      </span>

                      <strong>
                        ₹
                        {(
                          Number(
                            paymentForm.paymentAmount
                          ) || 0
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Balance After Payment
                      </span>

                      <strong>
                        ₹
                        {Math.max(
                          selectedPaymentInvoice.outstanding -
                            (Number(
                              paymentForm.paymentAmount
                            ) || 0),
                          0
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>
                  </div>
                )}
            </div>

            <div className="payments-modal-footer">
              <button
                type="button"
                className="payments-cancel-button"
                onClick={
                  closePaymentModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="payments-save-button"
                onClick={
                  handleRecordPayment
                }
              >
                <WalletCards size={15} />
                Save Payment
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
      className={`payments-summary-card ${type}`}
    >
      <div className="payments-summary-icon">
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
      className={`payments-form-field ${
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
    <div className="payments-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default PaymentsReceivablesPage;