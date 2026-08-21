import {
  useMemo,
  useState,
} from "react";

import {
  Banknote,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  History,
  PackageCheck,
  ReceiptText,
  RotateCcw,
  Search,
  ShoppingCart,
  TrendingUp,
  X,
} from "lucide-react";

import "../../styles/sales/SalesHistoryPage.css";

const salesHistoryData = [
  {
    id: 1,
    salesOrderNo: "SO-2026-001",
    quotationNo: "QT-2026-001",
    invoiceNo: "INV-2026-001",

    customer: "Apex Engineering",

    product: "PP Rod - 50 mm",
    quantity: "250 Kg",

    orderValue: 78500,
    invoiceValue: 78500,

    amountReceived: 78500,
    outstanding: 0,

    orderDate: "2026-08-02",
    invoiceDate: "2026-08-08",

    paymentStatus: "Paid",
    deliveryStatus: "Delivered",
    returnStatus: "No Return",

    salesperson: "Rahul",

    finalStatus: "Closed",

    paymentDate: "2026-08-15",
    paymentMode: "Bank Transfer",
  },

  {
    id: 2,
    salesOrderNo: "SO-2026-002",
    quotationNo: "QT-2026-002",
    invoiceNo: "INV-2026-002",

    customer: "Shree Polymer Industries",

    product: "HDPE Sheet - 20 mm",
    quantity: "120 Sheets",

    orderValue: 142000,
    invoiceValue: 142000,

    amountReceived: 100000,
    outstanding: 42000,

    orderDate: "2026-08-04",
    invoiceDate: "2026-08-10",

    paymentStatus: "Partially Paid",
    deliveryStatus: "Delivered",
    returnStatus: "No Return",

    salesperson: "Priya",

    finalStatus: "Open",

    paymentDate: "2026-08-17",
    paymentMode: "NEFT",
  },

  {
    id: 3,
    salesOrderNo: "SO-2026-003",
    quotationNo: "QT-2026-003",
    invoiceNo: "INV-2026-003",

    customer: "Metro Plastics",

    product: "Nylon Rod - 40 mm",
    quantity: "180 Kg",

    orderValue: 96500,
    invoiceValue: 96500,

    amountReceived: 0,
    outstanding: 96500,

    orderDate: "2026-08-06",
    invoiceDate: "2026-08-12",

    paymentStatus: "Pending",
    deliveryStatus: "Delivered",
    returnStatus: "No Return",

    salesperson: "Amit",

    finalStatus: "Open",

    paymentDate: "-",
    paymentMode: "-",
  },

  {
    id: 4,
    salesOrderNo: "SO-2026-004",
    quotationNo: "QT-2026-004",
    invoiceNo: "INV-2026-004",

    customer: "Krishna Industrial Supply",

    product: "PP Sheet - 10 mm",
    quantity: "75 Sheets",

    orderValue: 64800,
    invoiceValue: 64800,

    amountReceived: 64800,
    outstanding: 0,

    orderDate: "2026-07-22",
    invoiceDate: "2026-07-28",

    paymentStatus: "Paid",
    deliveryStatus: "Delivered",
    returnStatus: "Partial Return",

    salesperson: "Rahul",

    finalStatus: "Closed",

    paymentDate: "2026-08-05",
    paymentMode: "RTGS",
  },

  {
    id: 5,
    salesOrderNo: "SO-2026-005",
    quotationNo: "QT-2026-005",
    invoiceNo: "INV-2026-005",

    customer: "Prime Components",

    product: "Teflon Rod - 30 mm",
    quantity: "90 Kg",

    orderValue: 118500,
    invoiceValue: 118500,

    amountReceived: 118500,
    outstanding: 0,

    orderDate: "2026-07-18",
    invoiceDate: "2026-07-24",

    paymentStatus: "Paid",
    deliveryStatus: "Delivered",
    returnStatus: "No Return",

    salesperson: "Priya",

    finalStatus: "Closed",

    paymentDate: "2026-08-01",
    paymentMode: "Bank Transfer",
  },

  {
    id: 6,
    salesOrderNo: "SO-2026-006",
    quotationNo: "QT-2026-006",
    invoiceNo: "INV-2026-006",

    customer: "National Fabrication Works",

    product: "UHMW Rod - 60 mm",
    quantity: "140 Kg",

    orderValue: 136000,
    invoiceValue: 136000,

    amountReceived: 75000,
    outstanding: 61000,

    orderDate: "2026-08-08",
    invoiceDate: "2026-08-14",

    paymentStatus: "Partially Paid",
    deliveryStatus: "Delivered",
    returnStatus: "No Return",

    salesperson: "Amit",

    finalStatus: "Open",

    paymentDate: "2026-08-18",
    paymentMode: "NEFT",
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

function formatDate(date) {
  if (
    !date ||
    date === "-"
  ) {
    return "-";
  }

  return new Date(
    `${date}T00:00:00`
  ).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

function SalesHistoryPage() {
  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    paymentFilter,
    setPaymentFilter,
  ] = useState("All");

  const [
    selectedSale,
    setSelectedSale,
  ] = useState(null);

  /* ========================================
     FILTER SALES
     ======================================== */

  const filteredSales =
    useMemo(() => {
      return salesHistoryData.filter(
        (sale) => {
          const searchValue =
            searchTerm
              .trim()
              .toLowerCase();

          const matchesSearch =
            !searchValue ||
            sale.customer
              .toLowerCase()
              .includes(
                searchValue
              ) ||
            sale.salesOrderNo
              .toLowerCase()
              .includes(
                searchValue
              ) ||
            sale.invoiceNo
              .toLowerCase()
              .includes(
                searchValue
              ) ||
            sale.quotationNo
              .toLowerCase()
              .includes(
                searchValue
              ) ||
            sale.product
              .toLowerCase()
              .includes(
                searchValue
              );

          const matchesStatus =
            statusFilter ===
              "All" ||
            sale.finalStatus ===
              statusFilter;

          const matchesPayment =
            paymentFilter ===
              "All" ||
            sale.paymentStatus ===
              paymentFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesPayment
          );
        }
      );
    }, [
      searchTerm,
      statusFilter,
      paymentFilter,
    ]);

  /* ========================================
     SUMMARY
     ======================================== */

  const totalSales =
    useMemo(
      () =>
        salesHistoryData.reduce(
          (total, sale) =>
            total +
            sale.invoiceValue,
          0
        ),
      []
    );

  const totalReceived =
    useMemo(
      () =>
        salesHistoryData.reduce(
          (total, sale) =>
            total +
            sale.amountReceived,
          0
        ),
      []
    );

  const totalOutstanding =
    useMemo(
      () =>
        salesHistoryData.reduce(
          (total, sale) =>
            total +
            sale.outstanding,
          0
        ),
      []
    );

  const closedSales =
    salesHistoryData.filter(
      (sale) =>
        sale.finalStatus ===
        "Closed"
    ).length;

  return (
    <div className="sales-history-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="sales-history-header">
        <div>
          <p className="sales-history-eyebrow">
            Sales Management
          </p>

          <div className="sales-history-title-row">
            <div className="sales-history-title-icon">
              <History size={22} />
            </div>

            <div>
              <h1>
                Sales History
              </h1>

              <p>
                Review the complete
                commercial journey from
                quotation and sales order
                to invoice, delivery,
                payment and final closure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          SUMMARY CARDS
          ======================================== */}

      <section className="sales-history-summary-grid">
        <SummaryCard
          icon={
            <TrendingUp
              size={20}
            />
          }
          label="Total Sales Value"
          value={formatCurrency(
            totalSales
          )}
          detail="Across recorded invoices"
          type="sales"
        />

        <SummaryCard
          icon={
            <Banknote size={20} />
          }
          label="Amount Received"
          value={formatCurrency(
            totalReceived
          )}
          detail="Collected from customers"
          type="received"
        />

        <SummaryCard
          icon={
            <Clock3 size={20} />
          }
          label="Outstanding"
          value={formatCurrency(
            totalOutstanding
          )}
          detail="Pending customer payments"
          type="outstanding"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Closed Sales"
          value={closedSales}
          detail="Completed transactions"
          type="closed"
        />
      </section>

      {/* ========================================
          HISTORY PANEL
          ======================================== */}

      <section className="sales-history-panel">
        <div className="sales-history-panel-header">
          <div>
            <h2>
              Transaction History
            </h2>

            <p>
              Complete historical
              register of customer sales.
            </p>
          </div>

          <span>
            {filteredSales.length}{" "}
            Records
          </span>
        </div>

        {/* ========================================
            FILTERS
            ======================================== */}

        <div className="sales-history-toolbar">
          <div className="sales-history-search">
            <Search size={16} />

            <input
              type="text"
              placeholder="Search customer, sales order, invoice, quotation or product..."
              value={
                searchTerm
              }
              onChange={(
                event
              ) =>
                setSearchTerm(
                  event.target
                    .value
                )
              }
            />
          </div>

          <select
            value={
              statusFilter
            }
            onChange={(
              event
            ) =>
              setStatusFilter(
                event.target
                  .value
              )
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Open">
              Open
            </option>

            <option value="Closed">
              Closed
            </option>
          </select>

          <select
            value={
              paymentFilter
            }
            onChange={(
              event
            ) =>
              setPaymentFilter(
                event.target
                  .value
              )
            }
          >
            <option value="All">
              All Payments
            </option>

            <option value="Paid">
              Paid
            </option>

            <option value="Partially Paid">
              Partially Paid
            </option>

            <option value="Pending">
              Pending
            </option>
          </select>
        </div>

        {/* ========================================
            TABLE
            ======================================== */}

        <div className="sales-history-table-wrapper">
          <table className="sales-history-table">
            <thead>
              <tr>
                <th>
                  Sales Order
                </th>

                <th>
                  Quotation
                </th>

                <th>
                  Customer
                </th>

                <th>
                  Invoice
                </th>

                <th>
                  Product
                </th>

                <th>
                  Quantity
                </th>

                <th>
                  Invoice Value
                </th>

                <th>
                  Received
                </th>

                <th>
                  Outstanding
                </th>

                <th>
                  Payment
                </th>

                <th>
                  Delivery
                </th>

                <th>
                  Return
                </th>

                <th>
                  Salesperson
                </th>

                <th>
                  Final Status
                </th>

                <th>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredSales.map(
                (sale) => (
                  <tr
                    key={
                      sale.id
                    }
                  >
                    <td>
                      <div className="sales-history-primary-cell">
                        <strong>
                          {
                            sale.salesOrderNo
                          }
                        </strong>

                        <span>
                          {formatDate(
                            sale.orderDate
                          )}
                        </span>
                      </div>
                    </td>

                    <td>
                      {
                        sale.quotationNo
                      }
                    </td>

                    <td>
                      {
                        sale.customer
                      }
                    </td>

                    <td>
                      <div className="sales-history-primary-cell">
                        <strong>
                          {
                            sale.invoiceNo
                          }
                        </strong>

                        <span>
                          {formatDate(
                            sale.invoiceDate
                          )}
                        </span>
                      </div>
                    </td>

                    <td>
                      {
                        sale.product
                      }
                    </td>

                    <td>
                      {
                        sale.quantity
                      }
                    </td>

                    <td>
                      <strong>
                        {formatCurrency(
                          sale.invoiceValue
                        )}
                      </strong>
                    </td>

                    <td>
                      <span className="sales-history-received">
                        {formatCurrency(
                          sale.amountReceived
                        )}
                      </span>
                    </td>

                    <td>
                      <span
                        className={
                          sale.outstanding >
                          0
                            ? "sales-history-outstanding"
                            : ""
                        }
                      >
                        {formatCurrency(
                          sale.outstanding
                        )}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`sales-history-badge ${sale.paymentStatus
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {
                          sale.paymentStatus
                        }
                      </span>
                    </td>

                    <td>
                      <span className="sales-history-badge delivered">
                        {
                          sale.deliveryStatus
                        }
                      </span>
                    </td>

                    <td>
                      <span
                        className={`sales-history-badge ${sale.returnStatus
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {
                          sale.returnStatus
                        }
                      </span>
                    </td>

                    <td>
                      {
                        sale.salesperson
                      }
                    </td>

                    <td>
                      <span
                        className={`sales-history-badge ${sale.finalStatus.toLowerCase()}`}
                      >
                        {
                          sale.finalStatus
                        }
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="sales-history-view-button"
                        onClick={() =>
                          setSelectedSale(
                            sale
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

              {filteredSales.length ===
                0 && (
                <tr>
                  <td
                    colSpan="15"
                    className="sales-history-empty"
                  >
                    No sales
                    history matches
                    the selected
                    filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          SALES JOURNEY MODAL
          ======================================== */}

      {selectedSale && (
        <div
          className="sales-history-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedSale(
                null
              );
            }
          }}
        >
          <div className="sales-history-modal">
            <div className="sales-history-modal-header">
              <div>
                <p>
                  COMPLETE SALES
                  JOURNEY
                </p>

                <h2>
                  {
                    selectedSale.salesOrderNo
                  }
                </h2>

                <span>
                  {
                    selectedSale.customer
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedSale(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            {/* ========================================
                JOURNEY
                ======================================== */}

            <div className="sales-history-modal-body">
              <div className="sales-history-journey">
                <JourneyItem
                  icon={
                    <FileText
                      size={18}
                    />
                  }
                  label="Quotation"
                  value={
                    selectedSale.quotationNo
                  }
                  detail="Commercial quotation"
                  complete
                />

                <JourneyLine />

                <JourneyItem
                  icon={
                    <ShoppingCart
                      size={18}
                    />
                  }
                  label="Sales Order"
                  value={
                    selectedSale.salesOrderNo
                  }
                  detail={formatDate(
                    selectedSale.orderDate
                  )}
                  complete
                />

                <JourneyLine />

                <JourneyItem
                  icon={
                    <ReceiptText
                      size={18}
                    />
                  }
                  label="Invoice"
                  value={
                    selectedSale.invoiceNo
                  }
                  detail={formatCurrency(
                    selectedSale.invoiceValue
                  )}
                  complete
                />

                <JourneyLine />

                <JourneyItem
                  icon={
                    <PackageCheck
                      size={18}
                    />
                  }
                  label="Delivery"
                  value={
                    selectedSale.deliveryStatus
                  }
                  detail="Customer delivery"
                  complete={
                    selectedSale.deliveryStatus ===
                    "Delivered"
                  }
                />

                <JourneyLine />

                <JourneyItem
                  icon={
                    <Banknote
                      size={18}
                    />
                  }
                  label="Payment"
                  value={
                    selectedSale.paymentStatus
                  }
                  detail={`${formatCurrency(
                    selectedSale.amountReceived
                  )} received`}
                  complete={
                    selectedSale.paymentStatus ===
                    "Paid"
                  }
                />
              </div>

              {/* ========================================
                  DETAILS
                  ======================================== */}

              <div className="sales-history-detail-grid">
                <Detail
                  label="Customer"
                  value={
                    selectedSale.customer
                  }
                />

                <Detail
                  label="Product"
                  value={
                    selectedSale.product
                  }
                />

                <Detail
                  label="Quantity"
                  value={
                    selectedSale.quantity
                  }
                />

                <Detail
                  label="Order Value"
                  value={formatCurrency(
                    selectedSale.orderValue
                  )}
                />

                <Detail
                  label="Invoice Value"
                  value={formatCurrency(
                    selectedSale.invoiceValue
                  )}
                />

                <Detail
                  label="Amount Received"
                  value={formatCurrency(
                    selectedSale.amountReceived
                  )}
                />

                <Detail
                  label="Outstanding"
                  value={formatCurrency(
                    selectedSale.outstanding
                  )}
                />

                <Detail
                  label="Payment Status"
                  value={
                    selectedSale.paymentStatus
                  }
                />

                <Detail
                  label="Payment Date"
                  value={formatDate(
                    selectedSale.paymentDate
                  )}
                />

                <Detail
                  label="Payment Mode"
                  value={
                    selectedSale.paymentMode
                  }
                />

                <Detail
                  label="Salesperson"
                  value={
                    selectedSale.salesperson
                  }
                />

                <Detail
                  label="Final Status"
                  value={
                    selectedSale.finalStatus
                  }
                />
              </div>

              {/* ========================================
                  RETURN INFORMATION
                  ======================================== */}

              <div className="sales-history-return-card">
                <div className="sales-history-return-icon">
                  <RotateCcw
                    size={18}
                  />
                </div>

                <div>
                  <span>
                    Return /
                    Adjustment
                  </span>

                  <strong>
                    {
                      selectedSale.returnStatus
                    }
                  </strong>

                  <p>
                    Displays whether
                    any sales return
                    or adjustment was
                    recorded against
                    this transaction.
                  </p>
                </div>
              </div>
            </div>

            <div className="sales-history-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedSale(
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
   COMPONENTS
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
      className={`sales-history-summary-card ${type}`}
    >
      <div className="sales-history-summary-icon">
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

function JourneyItem({
  icon,
  label,
  value,
  detail,
  complete = false,
}) {
  return (
    <div
      className={`sales-history-journey-item ${
        complete
          ? "complete"
          : "pending"
      }`}
    >
      <div className="sales-history-journey-icon">
        {icon}
      </div>

      <span>{label}</span>

      <strong>
        {value}
      </strong>

      <small>
        {detail}
      </small>
    </div>
  );
}

function JourneyLine() {
  return (
    <div className="sales-history-journey-line" />
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="sales-history-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default SalesHistoryPage;