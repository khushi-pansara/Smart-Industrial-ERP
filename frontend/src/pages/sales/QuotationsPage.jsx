import { useMemo, useState } from "react";

import {
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  IndianRupee,
  Plus,
  RefreshCcw,
  Search,
  Send,
  ShoppingCart,
  X,
} from "lucide-react";

import "../../styles/sales/QuotationsPage.css";

const initialQuotations = [
  {
    id: "QT-2026-0218",
    customer: "Apex Engineering",
    quotationDate: "19 Aug 2026",
    validUntil: "26 Aug 2026",
    product: "PP Rod 50 mm",
    quantity: "500 KG",
    subtotal: 112500,
    tax: 20250,
    total: 132750,
    salesperson: "Sales Team",
    status: "Sent",
    approval: "Pending",
    converted: false,
  },
  {
    id: "QT-2026-0217",
    customer: "Shree Industries",
    quotationDate: "19 Aug 2026",
    validUntil: "25 Aug 2026",
    product: "HDPE Sheet 10 mm",
    quantity: "420 KG",
    subtotal: 88200,
    tax: 15876,
    total: 104076,
    salesperson: "Sales Team",
    status: "Negotiation",
    approval: "Pending",
    converted: false,
  },
  {
    id: "QT-2026-0216",
    customer: "Prime Polymers",
    quotationDate: "18 Aug 2026",
    validUntil: "24 Aug 2026",
    product: "Nylon Rod 40 mm",
    quantity: "350 KG",
    subtotal: 126000,
    tax: 22680,
    total: 148680,
    salesperson: "Sales Team",
    status: "Approved",
    approval: "Approved",
    converted: false,
  },
  {
    id: "QT-2026-0215",
    customer: "Western Engineering",
    quotationDate: "17 Aug 2026",
    validUntil: "23 Aug 2026",
    product: "PP Sheet 8 mm",
    quantity: "600 KG",
    subtotal: 138000,
    tax: 24840,
    total: 162840,
    salesperson: "Sales Team",
    status: "Converted",
    approval: "Approved",
    converted: true,
  },
  {
    id: "QT-2026-0214",
    customer: "Shakti Plastics",
    quotationDate: "16 Aug 2026",
    validUntil: "21 Aug 2026",
    product: "HDPE Rod 75 mm",
    quantity: "480 KG",
    subtotal: 124800,
    tax: 22464,
    total: 147264,
    salesperson: "Sales Team",
    status: "Expired",
    approval: "Pending",
    converted: false,
  },
];

const emptyForm = {
  customer: "",
  quotationDate: new Date()
    .toISOString()
    .split("T")[0],
  validUntil: "",
  product: "",
  quantity: "",
  rate: "",
  taxPercent: "18",
  salesperson: "",
  remarks: "",
};

function QuotationsPage() {
  const [quotations, setQuotations] =
    useState(initialQuotations);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedQuotation, setSelectedQuotation] =
    useState(null);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalValue =
      quotations.reduce(
        (total, item) =>
          total + item.total,
        0
      );

    const pending = quotations.filter(
      (item) =>
        item.status === "Sent" ||
        item.status === "Negotiation"
    ).length;

    const approved = quotations.filter(
      (item) =>
        item.status === "Approved"
    ).length;

    const converted = quotations.filter(
      (item) =>
        item.converted
    ).length;

    return {
      total: quotations.length,
      totalValue,
      pending,
      approved,
      converted,
    };
  }, [quotations]);

  const filteredQuotations = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return quotations.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.id,
          item.customer,
          item.product,
          item.salesperson,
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
    quotations,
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

  const subtotal =
    (Number(form.quantity) || 0) *
    (Number(form.rate) || 0);

  const taxAmount =
    subtotal *
    ((Number(form.taxPercent) || 0) / 100);

  const totalAmount =
    subtotal + taxAmount;

  const handleCreateQuotation = () => {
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

    if (
      Number(form.quantity) <= 0
    ) {
      alert(
        "Please enter a valid quantity."
      );
      return;
    }

    if (
      Number(form.rate) <= 0
    ) {
      alert(
        "Please enter a valid rate."
      );
      return;
    }

    if (!form.validUntil) {
      alert(
        "Please select quotation validity."
      );
      return;
    }

    const newQuotation = {
      id: `QT-${Date.now()}`,
      customer:
        form.customer.trim(),
      quotationDate:
        new Date(
          form.quotationDate
        ).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      validUntil:
        new Date(
          form.validUntil
        ).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      product:
        form.product.trim(),
      quantity: `${form.quantity} KG`,
      subtotal,
      tax: taxAmount,
      total: totalAmount,
      salesperson:
        form.salesperson.trim() ||
        "Sales Team",
      status: "Draft",
      approval: "Pending",
      converted: false,
      remarks:
        form.remarks.trim(),
    };

    setQuotations((current) => [
      newQuotation,
      ...current,
    ]);

    setForm(emptyForm);
    setModalOpen(false);
  };

  const markAsSent = (id) => {
    setQuotations((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Sent",
            }
          : item
      )
    );

    setSelectedQuotation((current) =>
      current?.id === id
        ? {
            ...current,
            status: "Sent",
          }
        : current
    );
  };

  const convertToSalesOrder = (id) => {
    setQuotations((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "Converted",
              approval: "Approved",
              converted: true,
            }
          : item
      )
    );

    setSelectedQuotation((current) =>
      current?.id === id
        ? {
            ...current,
            status: "Converted",
            approval: "Approved",
            converted: true,
          }
        : current
    );

    alert(
      "Quotation marked as converted to Sales Order."
    );
  };

  return (
    <div className="quotations-page">
      <section className="quotations-header">
        <div>
          <p className="quotations-eyebrow">
            Sales Management
          </p>

          <h1>Quotations</h1>

          <p>
            Create, send, track and convert
            customer quotations into confirmed
            sales orders.
          </p>
        </div>

        <button
          type="button"
          className="quotations-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Quotation
        </button>
      </section>

      <section className="quotations-summary-grid">
        <SummaryCard
          icon={<FileText size={20} />}
          label="Total Quotations"
          value={summary.total}
          detail="Current quotation records"
          type="total"
        />

        <SummaryCard
          icon={<Clock3 size={20} />}
          label="Pending / Negotiation"
          value={summary.pending}
          detail="Awaiting customer decision"
          type="pending"
        />

        <SummaryCard
          icon={
            <CheckCircle2 size={20} />
          }
          label="Approved"
          value={summary.approved}
          detail="Ready for conversion"
          type="approved"
        />

        <SummaryCard
          icon={
            <ShoppingCart size={20} />
          }
          label="Converted"
          value={summary.converted}
          detail="Converted to sales orders"
          type="converted"
        />

        <SummaryCard
          icon={
            <IndianRupee size={20} />
          }
          label="Quotation Value"
          value={`₹${summary.totalValue.toLocaleString(
            "en-IN"
          )}`}
          detail="Combined quotation value"
          type="value"
        />
      </section>

      <section className="quotations-panel">
        <div className="quotations-panel-header">
          <div>
            <h2>
              Quotation Register
            </h2>

            <p>
              Customer quotations and
              conversion status.
            </p>
          </div>

          <span>
            {filteredQuotations.length}{" "}
            Quotations
          </span>
        </div>

        <div className="quotations-toolbar">
          <div className="quotations-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search quotation, customer, product or salesperson..."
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

            <option value="Draft">
              Draft
            </option>

            <option value="Sent">
              Sent
            </option>

            <option value="Negotiation">
              Negotiation
            </option>

            <option value="Approved">
              Approved
            </option>

            <option value="Converted">
              Converted
            </option>

            <option value="Expired">
              Expired
            </option>
          </select>
        </div>

        <div className="quotations-table-wrapper">
          <table className="quotations-table">
            <thead>
              <tr>
                <th>Quotation No.</th>
                <th>Customer</th>
                <th>Quotation Date</th>
                <th>Valid Until</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Tax</th>
                <th>Total</th>
                <th>Salesperson</th>
                <th>Status</th>
                <th>Approval</th>
                <th>Converted</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredQuotations.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {item.customer}
                    </td>

                    <td>
                      {
                        item.quotationDate
                      }
                    </td>

                    <td>
                      {item.validUntil}
                    </td>

                    <td>
                      {item.product}
                    </td>

                    <td>
                      {item.quantity}
                    </td>

                    <td>
                      ₹
                      {item.subtotal.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹
                      {item.tax.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      <strong>
                        ₹
                        {item.total.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </td>

                    <td>
                      {item.salesperson}
                    </td>

                    <td>
                      <span
                        className={`quotation-status ${item.status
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
                      <span
                        className={`quotation-approval ${item.approval.toLowerCase()}`}
                      >
                        {
                          item.approval
                        }
                      </span>
                    </td>

                    <td>
                      <span
                        className={`quotation-converted ${
                          item.converted
                            ? "yes"
                            : "no"
                        }`}
                      >
                        {item.converted
                          ? "Yes"
                          : "No"}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="quotation-view-button"
                        onClick={() =>
                          setSelectedQuotation(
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
          className="quotations-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="quotations-modal">
            <div className="quotations-modal-header">
              <div>
                <p>
                  SALES QUOTATION
                </p>

                <h2>
                  Create Quotation
                </h2>

                <span>
                  Prepare a new customer
                  quotation.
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

            <div className="quotations-modal-body">
              <div className="quotations-form-grid">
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

                <FormField label="Salesperson">
                  <input
                    type="text"
                    value={
                      form.salesperson
                    }
                    onChange={(event) =>
                      updateForm(
                        "salesperson",
                        event.target.value
                      )
                    }
                    placeholder="Salesperson"
                  />
                </FormField>

                <FormField label="Quotation Date">
                  <input
                    type="date"
                    value={
                      form.quotationDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "quotationDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Valid Until *">
                  <input
                    type="date"
                    value={
                      form.validUntil
                    }
                    onChange={(event) =>
                      updateForm(
                        "validUntil",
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
                    placeholder="Example: PP Rod 50 mm"
                  />
                </FormField>

                <FormField label="Quantity (KG) *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.quantity
                    }
                    onChange={(event) =>
                      updateForm(
                        "quantity",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Rate / KG *">
                  <input
                    type="number"
                    min="0"
                    value={form.rate}
                    onChange={(event) =>
                      updateForm(
                        "rate",
                        event.target.value
                      )
                    }
                    placeholder="₹"
                  />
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

                <div className="quotation-calculation-card">
                  <CalculationRow
                    label="Subtotal"
                    value={`₹${subtotal.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <CalculationRow
                    label="GST"
                    value={`₹${taxAmount.toLocaleString(
                      "en-IN"
                    )}`}
                  />

                  <CalculationRow
                    label="Quotation Total"
                    value={`₹${totalAmount.toLocaleString(
                      "en-IN"
                    )}`}
                    strong
                  />
                </div>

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
                    placeholder="Commercial terms, delivery conditions, payment terms..."
                  />
                </FormField>
              </div>
            </div>

            <div className="quotations-modal-footer">
              <button
                type="button"
                className="quotations-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="quotations-save-button"
                onClick={
                  handleCreateQuotation
                }
              >
                <Plus size={15} />
                Create Quotation
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedQuotation && (
        <div
          className="quotations-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedQuotation(
                null
              );
            }
          }}
        >
          <div className="quotations-detail-modal">
            <div className="quotations-modal-header">
              <div>
                <p>
                  QUOTATION DETAILS
                </p>

                <h2>
                  {
                    selectedQuotation.id
                  }
                </h2>

                <span>
                  {
                    selectedQuotation.customer
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedQuotation(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="quotations-modal-body">
              <div className="quotations-detail-grid">
                <Detail
                  label="Customer"
                  value={
                    selectedQuotation.customer
                  }
                />

                <Detail
                  label="Product"
                  value={
                    selectedQuotation.product
                  }
                />

                <Detail
                  label="Quantity"
                  value={
                    selectedQuotation.quantity
                  }
                />

                <Detail
                  label="Quotation Date"
                  value={
                    selectedQuotation.quotationDate
                  }
                />

                <Detail
                  label="Valid Until"
                  value={
                    selectedQuotation.validUntil
                  }
                />

                <Detail
                  label="Salesperson"
                  value={
                    selectedQuotation.salesperson
                  }
                />

                <Detail
                  label="Subtotal"
                  value={`₹${selectedQuotation.subtotal.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Tax"
                  value={`₹${selectedQuotation.tax.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Total"
                  value={`₹${selectedQuotation.total.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Status"
                  value={
                    selectedQuotation.status
                  }
                />

                <Detail
                  label="Approval"
                  value={
                    selectedQuotation.approval
                  }
                />

                <Detail
                  label="Converted"
                  value={
                    selectedQuotation.converted
                      ? "Yes"
                      : "No"
                  }
                />
              </div>
            </div>

            <div className="quotations-modal-footer">
              <button
                type="button"
                className="quotations-cancel-button"
                onClick={() =>
                  setSelectedQuotation(
                    null
                  )
                }
              >
                Close
              </button>

              {selectedQuotation.status ===
                "Draft" && (
                <button
                  type="button"
                  className="quotation-send-button"
                  onClick={() =>
                    markAsSent(
                      selectedQuotation.id
                    )
                  }
                >
                  <Send size={15} />
                  Mark as Sent
                </button>
              )}

              {!selectedQuotation.converted &&
                selectedQuotation.status ===
                  "Approved" && (
                  <button
                    type="button"
                    className="quotations-save-button"
                    onClick={() =>
                      convertToSalesOrder(
                        selectedQuotation.id
                      )
                    }
                  >
                    <ShoppingCart
                      size={15}
                    />
                    Convert to Sales Order
                  </button>
                )}

              {selectedQuotation.status ===
                "Negotiation" && (
                <button
                  type="button"
                  className="quotation-revise-button"
                >
                  <RefreshCcw
                    size={15}
                  />
                  Revise Quotation
                </button>
              )}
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
      className={`quotations-summary-card ${type}`}
    >
      <div className="quotations-summary-icon">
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
      className={`quotations-form-field ${
        full ? "full" : ""
      }`}
    >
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
      className={`quotation-calculation-row ${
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
    <div className="quotations-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default QuotationsPage;