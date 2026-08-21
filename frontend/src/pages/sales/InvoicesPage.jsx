import { useMemo, useState } from "react";

import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  IndianRupee,
  Plus,
  Search,
  X,
} from "lucide-react";

import "../../styles/sales/InvoicesPage.css";

const initialInvoices = [
  {
    id: "INV-2026-1028",
    salesOrder: "SO-2026-0148",
    customer: "Apex Engineering",
    invoiceDate: "19 Aug 2026",
    dueDate: "02 Sep 2026",
    product: "PP Rod 50 mm",
    taxableValue: 112500,
    cgst: 10125,
    sgst: 10125,
    igst: 0,
    total: 132750,
    received: 132750,
    outstanding: 0,
    paymentStatus: "Paid",
    invoiceStatus: "Issued",
    ewayBill: "EWB-2026-88124",
  },
  {
    id: "INV-2026-1027",
    salesOrder: "SO-2026-0147",
    customer: "Shree Industries",
    invoiceDate: "19 Aug 2026",
    dueDate: "30 Aug 2026",
    product: "HDPE Sheet 10 mm",
    taxableValue: 73517,
    cgst: 6617,
    sgst: 6617,
    igst: 0,
    total: 86751,
    received: 0,
    outstanding: 86751,
    paymentStatus: "Pending",
    invoiceStatus: "Issued",
    ewayBill: "EWB-2026-88119",
  },
  {
    id: "INV-2026-1026",
    salesOrder: "SO-2026-0146",
    customer: "Prime Polymers",
    invoiceDate: "18 Aug 2026",
    dueDate: "28 Aug 2026",
    product: "Nylon Rod 40 mm",
    taxableValue: 184746,
    cgst: 16627,
    sgst: 16627,
    igst: 0,
    total: 218000,
    received: 100000,
    outstanding: 118000,
    paymentStatus: "Partial",
    invoiceStatus: "Issued",
    ewayBill: "EWB-2026-88076",
  },
  {
    id: "INV-2026-1025",
    salesOrder: "SO-2026-0145",
    customer: "Western Engineering",
    invoiceDate: "16 Aug 2026",
    dueDate: "20 Aug 2026",
    product: "PP Sheet 8 mm",
    taxableValue: 62881,
    cgst: 0,
    sgst: 0,
    igst: 11319,
    total: 74200,
    received: 0,
    outstanding: 74200,
    paymentStatus: "Overdue",
    invoiceStatus: "Issued",
    ewayBill: "EWB-2026-87990",
  },
];

const emptyForm = {
  salesOrder: "",
  customer: "",
  invoiceDate: new Date()
    .toISOString()
    .split("T")[0],
  dueDate: "",
  product: "",
  taxableValue: "",
  taxType: "CGST + SGST",
  taxPercent: "18",
  amountReceived: "",
  ewayBill: "",
};

function InvoicesPage() {
  const [invoices, setInvoices] =
    useState(initialInvoices);

  const [search, setSearch] =
    useState("");

  const [paymentFilter, setPaymentFilter] =
    useState("All");

  const [selectedInvoice, setSelectedInvoice] =
    useState(null);

  const [modalOpen, setModalOpen] =
    useState(false);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalInvoiced =
      invoices.reduce(
        (total, invoice) =>
          total + invoice.total,
        0
      );

    const totalReceived =
      invoices.reduce(
        (total, invoice) =>
          total + invoice.received,
        0
      );

    const totalOutstanding =
      invoices.reduce(
        (total, invoice) =>
          total + invoice.outstanding,
        0
      );

    const overdue =
      invoices.filter(
        (invoice) =>
          invoice.paymentStatus ===
          "Overdue"
      ).length;

    return {
      total: invoices.length,
      totalInvoiced,
      totalReceived,
      totalOutstanding,
      overdue,
    };
  }, [invoices]);

  const filteredInvoices =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return invoices.filter(
        (invoice) => {
          const matchesSearch =
            !query ||
            [
              invoice.id,
              invoice.salesOrder,
              invoice.customer,
              invoice.product,
              invoice.ewayBill,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesPayment =
            paymentFilter === "All" ||
            invoice.paymentStatus ===
              paymentFilter;

          return (
            matchesSearch &&
            matchesPayment
          );
        }
      );
    }, [
      invoices,
      search,
      paymentFilter,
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

  const taxableValue =
    Number(form.taxableValue) || 0;

  const taxPercent =
    Number(form.taxPercent) || 0;

  const totalTax =
    taxableValue *
    (taxPercent / 100);

  const cgst =
    form.taxType ===
    "CGST + SGST"
      ? totalTax / 2
      : 0;

  const sgst =
    form.taxType ===
    "CGST + SGST"
      ? totalTax / 2
      : 0;

  const igst =
    form.taxType === "IGST"
      ? totalTax
      : 0;

  const invoiceTotal =
    taxableValue +
    cgst +
    sgst +
    igst;

  const amountReceived =
    Number(form.amountReceived) || 0;

  const outstanding =
    Math.max(
      invoiceTotal -
        amountReceived,
      0
    );

  const handleCreateInvoice = () => {
    if (!form.salesOrder.trim()) {
      alert(
        "Please enter Sales Order number."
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

    if (taxableValue <= 0) {
      alert(
        "Please enter valid taxable value."
      );
      return;
    }

    if (!form.dueDate) {
      alert(
        "Please select due date."
      );
      return;
    }

    let paymentStatus =
      "Pending";

    if (
      amountReceived >= invoiceTotal &&
      invoiceTotal > 0
    ) {
      paymentStatus = "Paid";
    } else if (
      amountReceived > 0
    ) {
      paymentStatus = "Partial";
    }

    const newInvoice = {
      id: `INV-${Date.now()}`,
      salesOrder:
        form.salesOrder.trim(),
      customer:
        form.customer.trim(),
      invoiceDate:
        new Date(
          form.invoiceDate
        ).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      dueDate:
        new Date(
          form.dueDate
        ).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      product:
        form.product.trim(),
      taxableValue,
      cgst,
      sgst,
      igst,
      total: invoiceTotal,
      received: amountReceived,
      outstanding,
      paymentStatus,
      invoiceStatus: "Issued",
      ewayBill:
        form.ewayBill.trim() ||
        "-",
    };

    setInvoices((current) => [
      newInvoice,
      ...current,
    ]);

    setForm(emptyForm);
    setModalOpen(false);
  };

  return (
    <div className="invoices-page">
      <section className="invoices-header">
        <div>
          <p className="invoices-eyebrow">
            Sales Management
          </p>

          <h1>Invoices</h1>

          <p>
            Create and manage customer
            invoices, taxes, due dates,
            collections and outstanding
            receivables.
          </p>
        </div>

        <button
          type="button"
          className="invoices-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Invoice
        </button>
      </section>

      <section className="invoices-summary-grid">
        <SummaryCard
          icon={<FileText size={20} />}
          label="Total Invoices"
          value={summary.total}
          detail="Invoice records"
          type="total"
        />

        <SummaryCard
          icon={
            <IndianRupee size={20} />
          }
          label="Total Invoiced"
          value={`₹${summary.totalInvoiced.toLocaleString(
            "en-IN"
          )}`}
          detail="Gross invoice value"
          type="invoiced"
        />

        <SummaryCard
          icon={
            <CheckCircle2 size={20} />
          }
          label="Amount Received"
          value={`₹${summary.totalReceived.toLocaleString(
            "en-IN"
          )}`}
          detail="Collected from customers"
          type="received"
        />

        <SummaryCard
          icon={<Clock3 size={20} />}
          label="Outstanding"
          value={`₹${summary.totalOutstanding.toLocaleString(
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
          value={summary.overdue}
          detail="Past due invoices"
          type="overdue"
        />
      </section>

      <section className="invoices-panel">
        <div className="invoices-panel-header">
          <div>
            <h2>Invoice Register</h2>

            <p>
              Customer invoices, tax values
              and payment status.
            </p>
          </div>

          <span>
            {filteredInvoices.length}{" "}
            Invoices
          </span>
        </div>

        <div className="invoices-toolbar">
          <div className="invoices-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search invoice, sales order, customer, product or E-way bill..."
            />
          </div>

          <select
            value={paymentFilter}
            onChange={(event) =>
              setPaymentFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Payment Status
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

        <div className="invoices-table-wrapper">
          <table className="invoices-table">
            <thead>
              <tr>
                <th>Invoice No.</th>
                <th>Sales Order</th>
                <th>Customer</th>
                <th>Invoice Date</th>
                <th>Due Date</th>
                <th>Product</th>
                <th>Taxable Value</th>
                <th>CGST</th>
                <th>SGST</th>
                <th>IGST</th>
                <th>Total</th>
                <th>Received</th>
                <th>Outstanding</th>
                <th>Payment</th>
                <th>Status</th>
                <th>E-Way Bill</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredInvoices.map(
                (invoice) => (
                  <tr key={invoice.id}>
                    <td>
                      <strong>
                        {invoice.id}
                      </strong>
                    </td>

                    <td>
                      {
                        invoice.salesOrder
                      }
                    </td>

                    <td>
                      {invoice.customer}
                    </td>

                    <td>
                      {
                        invoice.invoiceDate
                      }
                    </td>

                    <td>
                      {invoice.dueDate}
                    </td>

                    <td>
                      {invoice.product}
                    </td>

                    <td>
                      ₹
                      {invoice.taxableValue.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹
                      {invoice.cgst.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹
                      {invoice.sgst.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹
                      {invoice.igst.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      <strong>
                        ₹
                        {invoice.total.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </td>

                    <td>
                      <span className="invoice-received">
                        ₹
                        {invoice.received.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </td>

                    <td>
                      <span
                        className={
                          invoice.outstanding >
                          0
                            ? "invoice-outstanding"
                            : ""
                        }
                      >
                        ₹
                        {invoice.outstanding.toLocaleString(
                          "en-IN"
                        )}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`invoice-payment-status ${invoice.paymentStatus.toLowerCase()}`}
                      >
                        {
                          invoice.paymentStatus
                        }
                      </span>
                    </td>

                    <td>
                      <span className="invoice-status">
                        {
                          invoice.invoiceStatus
                        }
                      </span>
                    </td>

                    <td>
                      {invoice.ewayBill}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="invoice-view-button"
                        onClick={() =>
                          setSelectedInvoice(
                            invoice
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
          className="invoices-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="invoices-modal">
            <div className="invoices-modal-header">
              <div>
                <p>SALES INVOICE</p>

                <h2>Create Invoice</h2>

                <span>
                  Generate a customer invoice
                  against a sales order.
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

            <div className="invoices-modal-body">
              <div className="invoices-form-grid">
                <FormField label="Sales Order *">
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

                <FormField label="Invoice Date">
                  <input
                    type="date"
                    value={
                      form.invoiceDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "invoiceDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Due Date *">
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(event) =>
                      updateForm(
                        "dueDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Product / Description *">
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
                    placeholder="Product"
                  />
                </FormField>

                <FormField label="Taxable Value *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.taxableValue
                    }
                    onChange={(event) =>
                      updateForm(
                        "taxableValue",
                        event.target.value
                      )
                    }
                    placeholder="₹"
                  />
                </FormField>

                <FormField label="Tax Type">
                  <select
                    value={
                      form.taxType
                    }
                    onChange={(event) =>
                      updateForm(
                        "taxType",
                        event.target.value
                      )
                    }
                  >
                    <option value="CGST + SGST">
                      CGST + SGST
                    </option>

                    <option value="IGST">
                      IGST
                    </option>
                  </select>
                </FormField>

                <FormField label="GST %">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.taxPercent
                    }
                    onChange={(event) =>
                      updateForm(
                        "taxPercent",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Amount Received">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.amountReceived
                    }
                    onChange={(event) =>
                      updateForm(
                        "amountReceived",
                        event.target.value
                      )
                    }
                    placeholder="₹"
                  />
                </FormField>

                <FormField label="E-Way Bill / Reference">
                  <input
                    type="text"
                    value={
                      form.ewayBill
                    }
                    onChange={(event) =>
                      updateForm(
                        "ewayBill",
                        event.target.value
                      )
                    }
                    placeholder="Optional"
                  />
                </FormField>

                <div className="invoice-calculation-card">
                  <CalculationRow
                    label="Taxable Value"
                    value={`₹${taxableValue.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <CalculationRow
                    label="CGST"
                    value={`₹${cgst.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <CalculationRow
                    label="SGST"
                    value={`₹${sgst.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <CalculationRow
                    label="IGST"
                    value={`₹${igst.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <CalculationRow
                    label="Invoice Total"
                    value={`₹${invoiceTotal.toLocaleString(
                      "en-IN"
                    )}`}
                    strong
                  />

                  <CalculationRow
                    label="Outstanding"
                    value={`₹${outstanding.toLocaleString(
                      "en-IN"
                    )}`}
                    strong
                  />
                </div>
              </div>
            </div>

            <div className="invoices-modal-footer">
              <button
                type="button"
                className="invoices-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="invoices-save-button"
                onClick={
                  handleCreateInvoice
                }
              >
                <Plus size={15} />
                Create Invoice
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedInvoice && (
        <div
          className="invoices-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedInvoice(
                null
              );
            }
          }}
        >
          <div className="invoices-detail-modal">
            <div className="invoices-modal-header">
              <div>
                <p>
                  INVOICE DETAILS
                </p>

                <h2>
                  {selectedInvoice.id}
                </h2>

                <span>
                  {
                    selectedInvoice.customer
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedInvoice(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="invoices-modal-body">
              <div className="invoices-detail-grid">
                <Detail
                  label="Sales Order"
                  value={
                    selectedInvoice.salesOrder
                  }
                />

                <Detail
                  label="Customer"
                  value={
                    selectedInvoice.customer
                  }
                />

                <Detail
                  label="Invoice Date"
                  value={
                    selectedInvoice.invoiceDate
                  }
                />

                <Detail
                  label="Due Date"
                  value={
                    selectedInvoice.dueDate
                  }
                />

                <Detail
                  label="Product"
                  value={
                    selectedInvoice.product
                  }
                />

                <Detail
                  label="Taxable Value"
                  value={`₹${selectedInvoice.taxableValue.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="CGST"
                  value={`₹${selectedInvoice.cgst.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="SGST"
                  value={`₹${selectedInvoice.sgst.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="IGST"
                  value={`₹${selectedInvoice.igst.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Invoice Total"
                  value={`₹${selectedInvoice.total.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Amount Received"
                  value={`₹${selectedInvoice.received.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Outstanding"
                  value={`₹${selectedInvoice.outstanding.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Payment Status"
                  value={
                    selectedInvoice.paymentStatus
                  }
                />

                <Detail
                  label="Invoice Status"
                  value={
                    selectedInvoice.invoiceStatus
                  }
                />

                <Detail
                  label="E-Way Bill"
                  value={
                    selectedInvoice.ewayBill
                  }
                />
              </div>
            </div>

            <div className="invoices-modal-footer">
              <button
                type="button"
                className="invoices-cancel-button"
                onClick={() =>
                  setSelectedInvoice(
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
      className={`invoices-summary-card ${type}`}
    >
      <div className="invoices-summary-icon">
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
}) {
  return (
    <label className="invoices-form-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function CalculationRow({
  label,
  value,
  strong = false,
}) {
  return (
    <div
      className={`invoice-calculation-row ${
        strong ? "strong" : ""
      }`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="invoices-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default InvoicesPage;