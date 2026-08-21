import {
  useMemo,
  useState,
} from "react";

import {
  CheckCircle2,
  Clock3,
  Eye,
  FileClock,
  PackageCheck,
  Search,
  WalletCards,
  X,
} from "lucide-react";

import "../../styles/purchase/PurchaseHistoryPage.css";

const initialPurchaseHistory = [
  {
    id: "PH-2026-001",
    dateTime: "20 Aug 2026, 10:45 AM",
    type: "Purchase Order",
    referenceNo: "PO-2026-001",
    poNumber: "PO-2026-001",
    supplier: "Reliance Polymers",
    description: "PP Granules",
    quantity: "2500 KG",
    amount: 425000,
    status: "Approved",
    updatedBy: "Admin",
    remarks:
      "Purchase order approved and sent to supplier.",
  },
  {
    id: "PH-2026-002",
    dateTime: "20 Aug 2026, 12:20 PM",
    type: "GRN",
    referenceNo: "GRN-2026-001",
    poNumber: "PO-2026-001",
    supplier: "Reliance Polymers",
    description: "PP Granules",
    quantity: "2500 KG",
    amount: 425000,
    status: "Completed",
    updatedBy: "Store Manager",
    remarks:
      "Material received and GRN completed.",
  },
  {
    id: "PH-2026-003",
    dateTime: "20 Aug 2026, 01:15 PM",
    type: "Purchase Return",
    referenceNo: "PRTN-2026-001",
    poNumber: "PO-2026-001",
    supplier: "Reliance Polymers",
    description: "PP Granules",
    quantity: "25 KG",
    amount: 4250,
    status: "Under Process",
    updatedBy: "Quality Team",
    remarks:
      "Damaged bags returned to supplier.",
  },
  {
    id: "PH-2026-004",
    dateTime: "20 Aug 2026, 03:40 PM",
    type: "Supplier Payment",
    referenceNo: "PAY-2026-001",
    poNumber: "PO-2026-001",
    supplier: "Reliance Polymers",
    description:
      "Payment against RP-4587",
    quantity: "-",
    amount: 225000,
    status: "Partially Paid",
    updatedBy: "Accounts",
    remarks:
      "Partial payment recorded through bank transfer.",
  },
  {
    id: "PH-2026-005",
    dateTime: "19 Aug 2026, 04:10 PM",
    type: "GRN",
    referenceNo: "GRN-2026-003",
    poNumber: "PO-2026-004",
    supplier:
      "Industrial Polymer Supply",
    description:
      "Black Masterbatch",
    quantity: "300 KG",
    amount: 148000,
    status: "Completed",
    updatedBy: "Store Manager",
    remarks:
      "Material received with 15 KG rejected after inspection.",
  },
  {
    id: "PH-2026-006",
    dateTime: "19 Aug 2026, 05:00 PM",
    type: "Supplier Payment",
    referenceNo: "PAY-2026-003",
    poNumber: "PO-2026-004",
    supplier:
      "Industrial Polymer Supply",
    description:
      "Payment against IPS-5109",
    quantity: "-",
    amount: 148000,
    status: "Paid",
    updatedBy: "Accounts",
    remarks:
      "Supplier invoice fully paid.",
  },
];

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

function PurchaseHistoryPage() {
  const [history] =
    useState(
      initialPurchaseHistory
    );

  const [search, setSearch] =
    useState("");

  const [
    typeFilter,
    setTypeFilter,
  ] = useState("All");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedHistory,
    setSelectedHistory,
  ] = useState(null);

  /* ========================================
     SUMMARY
     ======================================== */

  const summary =
    useMemo(() => {
      const total =
        history.length;

      const purchaseOrders =
        history.filter(
          (item) =>
            item.type ===
            "Purchase Order"
        ).length;

      const grns =
        history.filter(
          (item) =>
            item.type === "GRN"
        ).length;

      const payments =
        history.filter(
          (item) =>
            item.type ===
            "Supplier Payment"
        ).length;

      return {
        total,
        purchaseOrders,
        grns,
        payments,
      };
    }, [history]);

  /* ========================================
     FILTERED HISTORY
     ======================================== */

  const filteredHistory =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return history.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.type,
              item.referenceNo,
              item.poNumber,
              item.supplier,
              item.description,
              item.quantity,
              item.status,
              item.updatedBy,
              item.remarks,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesType =
            typeFilter === "All" ||
            item.type ===
              typeFilter;

          const matchesStatus =
            statusFilter === "All" ||
            item.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesType &&
            matchesStatus
          );
        }
      );
    }, [
      history,
      search,
      typeFilter,
      statusFilter,
    ]);

  return (
    <div className="purchase-history-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="purchase-history-header">
        <div>
          <p className="purchase-history-eyebrow">
            Purchase Management
          </p>

          <h1>
            Purchase History
          </h1>

          <p>
            Review the complete audit
            trail of purchase orders,
            material receipts, returns,
            supplier payments and other
            purchase-related activity.
          </p>
        </div>
      </section>

      {/* ========================================
          SUMMARY CARDS
          ======================================== */}

      <section className="purchase-history-summary-grid">
        <SummaryCard
          icon={
            <FileClock size={20} />
          }
          label="Total Activities"
          value={summary.total}
          detail="Purchase history records"
          type="total"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Purchase Orders"
          value={
            summary.purchaseOrders
          }
          detail="PO activity recorded"
          type="orders"
        />

        <SummaryCard
          icon={
            <PackageCheck
              size={20}
            />
          }
          label="GRN Entries"
          value={summary.grns}
          detail="Goods receipt activity"
          type="grn"
        />

        <SummaryCard
          icon={
            <WalletCards
              size={20}
            />
          }
          label="Supplier Payments"
          value={
            summary.payments
          }
          detail="Payment activity"
          type="payments"
        />
      </section>

      {/* ========================================
          HISTORY PANEL
          ======================================== */}

      <section className="purchase-history-panel">
        <div className="purchase-history-panel-header">
          <div>
            <h2>
              Purchase Activity Log
            </h2>

            <p>
              Chronological record of
              purchase transactions and
              status changes.
            </p>
          </div>

          <span>
            {filteredHistory.length}{" "}
            Records
          </span>
        </div>

        {/* ========================================
            TOOLBAR
            ======================================== */}

        <div className="purchase-history-toolbar">
          <div className="purchase-history-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search history, PO, supplier, reference, material or user..."
            />
          </div>

          <select
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Activity Types
            </option>

            <option value="Purchase Request">
              Purchase Request
            </option>

            <option value="Purchase Order">
              Purchase Order
            </option>

            <option value="GRN">
              GRN
            </option>

            <option value="Purchase Return">
              Purchase Return
            </option>

            <option value="Supplier Payment">
              Supplier Payment
            </option>
          </select>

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

            <option value="Approved">
              Approved
            </option>

            <option value="Completed">
              Completed
            </option>

            <option value="Under Process">
              Under Process
            </option>

            <option value="Partially Paid">
              Partially Paid
            </option>

            <option value="Paid">
              Paid
            </option>
          </select>
        </div>

        {/* ========================================
            TABLE
            ======================================== */}

        <div className="purchase-history-table-wrapper">
          <table className="purchase-history-table">
            <thead>
              <tr>
                <th>History ID</th>
                <th>Date & Time</th>
                <th>Activity Type</th>
                <th>Reference No.</th>
                <th>PO No.</th>
                <th>Supplier</th>
                <th>Description</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Updated By</th>
                <th>Remarks</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredHistory.map(
                (item) => (
                  <tr
                    key={item.id}
                  >
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {item.dateTime}
                    </td>

                    <td>
                      <TypeBadge
                        value={
                          item.type
                        }
                      />
                    </td>

                    <td>
                      {
                        item.referenceNo
                      }
                    </td>

                    <td>
                      {
                        item.poNumber
                      }
                    </td>

                    <td>
                      {
                        item.supplier
                      }
                    </td>

                    <td className="purchase-history-description-cell">
                      {
                        item.description
                      }
                    </td>

                    <td>
                      {
                        item.quantity
                      }
                    </td>

                    <td>
                      {formatCurrency(
                        item.amount
                      )}
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      {
                        item.updatedBy
                      }
                    </td>

                    <td className="purchase-history-remarks-cell">
                      {
                        item.remarks
                      }
                    </td>

                    <td>
                      <button
                        type="button"
                        className="purchase-history-view-button"
                        onClick={() =>
                          setSelectedHistory(
                            item
                          )
                        }
                      >
                        <Eye
                          size={14}
                        />
                        View
                      </button>
                    </td>
                  </tr>
                )
              )}

              {filteredHistory.length ===
                0 && (
                <tr>
                  <td
                    colSpan="13"
                    className="purchase-history-empty"
                  >
                    No purchase history
                    matches your current
                    search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          DETAILS MODAL
          ======================================== */}

      {selectedHistory && (
        <div
          className="purchase-history-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedHistory(
                null
              );
            }
          }}
        >
          <div className="purchase-history-modal">
            <div className="purchase-history-modal-header">
              <div>
                <p>
                  PURCHASE AUDIT TRAIL
                </p>

                <h2>
                  {
                    selectedHistory.id
                  }
                </h2>

                <span>
                  {
                    selectedHistory.type
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedHistory(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-history-modal-body">
              <div className="purchase-history-detail-grid">
                <Detail
                  label="Date & Time"
                  value={
                    selectedHistory.dateTime
                  }
                />

                <Detail
                  label="Activity Type"
                  value={
                    selectedHistory.type
                  }
                />

                <Detail
                  label="Reference Number"
                  value={
                    selectedHistory.referenceNo
                  }
                />

                <Detail
                  label="Purchase Order"
                  value={
                    selectedHistory.poNumber
                  }
                />

                <Detail
                  label="Supplier"
                  value={
                    selectedHistory.supplier
                  }
                />

                <Detail
                  label="Description"
                  value={
                    selectedHistory.description
                  }
                />

                <Detail
                  label="Quantity"
                  value={
                    selectedHistory.quantity
                  }
                />

                <Detail
                  label="Amount"
                  value={formatCurrency(
                    selectedHistory.amount
                  )}
                />

                <Detail
                  label="Status"
                  value={
                    selectedHistory.status
                  }
                />

                <Detail
                  label="Updated By"
                  value={
                    selectedHistory.updatedBy
                  }
                />

                <Detail
                  label="Remarks"
                  value={
                    selectedHistory.remarks ||
                    "-"
                  }
                  full
                />
              </div>

              <div className="purchase-history-audit-note">
                <Clock3
                  size={18}
                />

                <div>
                  <strong>
                    Audit Record
                  </strong>

                  <p>
                    Purchase History is a
                    read-only audit
                    record. After backend
                    integration, these
                    entries will be
                    generated
                    automatically from
                    purchase requests,
                    purchase orders,
                    GRNs, returns and
                    supplier payments.
                  </p>
                </div>
              </div>
            </div>

            <div className="purchase-history-modal-footer">
              <button
                type="button"
                className="purchase-history-close-button"
                onClick={() =>
                  setSelectedHistory(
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

/* ========================================
   SUMMARY CARD
   ======================================== */

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`purchase-history-summary-card ${type}`}
    >
      <div className="purchase-history-summary-icon">
        {icon}
      </div>

      <div>
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <span>
          {detail}
        </span>
      </div>
    </div>
  );
}

/* ========================================
   TYPE BADGE
   ======================================== */

function TypeBadge({
  value,
}) {
  const className =
    value
      .toLowerCase()
      .replaceAll(
        " ",
        "-"
      );

  return (
    <span
      className={`purchase-history-type ${className}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   STATUS BADGE
   ======================================== */

function StatusBadge({
  value,
}) {
  const className =
    value
      .toLowerCase()
      .replaceAll(
        " ",
        "-"
      );

  return (
    <span
      className={`purchase-history-status ${className}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   DETAIL
   ======================================== */

function Detail({
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={`purchase-history-detail ${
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

export default PurchaseHistoryPage;