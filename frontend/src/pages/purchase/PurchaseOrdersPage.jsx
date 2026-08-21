import {
  useMemo,
  useState,
} from "react";

import {
  CheckCircle2,
  Clock3,
  Eye,
  FilePlus2,
  IndianRupee,
  PackageCheck,
  Plus,
  Search,
  Truck,
  X,
} from "lucide-react";

import "../../styles/purchase/PurchaseOrdersPage.css";

const initialPurchaseOrders = [
  {
    id: "PO-2026-001",
    supplier: "Reliance Polymers",
    material: "PP Granules",
    quantity: 2500,
    unit: "KG",
    rate: 90,
    subtotal: 225000,
    taxPercent: 18,
    taxAmount: 40500,
    total: 265500,
    orderDate: "15 Aug 2026",
    expectedDate: "18 Aug 2026",
    paymentTerms: "30 Days",
    poStatus: "Approved",
    deliveryStatus: "Received",
    paymentStatus: "Paid",
    remarks: "Regular monthly PP purchase",
  },
  {
    id: "PO-2026-002",
    supplier: "Gujarat Polymer Traders",
    material: "HDPE Granules",
    quantity: 1800,
    unit: "KG",
    rate: 95,
    subtotal: 171000,
    taxPercent: 18,
    taxAmount: 30780,
    total: 201780,
    orderDate: "17 Aug 2026",
    expectedDate: "22 Aug 2026",
    paymentTerms: "45 Days",
    poStatus: "Approved",
    deliveryStatus: "In Transit",
    paymentStatus: "Pending",
    remarks: "Urgent requirement",
  },
  {
    id: "PO-2026-003",
    supplier: "Prime Engineering Plastics",
    material: "Nylon Granules",
    quantity: 900,
    unit: "KG",
    rate: 165,
    subtotal: 148500,
    taxPercent: 18,
    taxAmount: 26730,
    total: 175230,
    orderDate: "18 Aug 2026",
    expectedDate: "25 Aug 2026",
    paymentTerms: "30 Days",
    poStatus: "Pending Approval",
    deliveryStatus: "Pending",
    paymentStatus: "Pending",
    remarks: "",
  },
];

const emptyForm = {
  supplier: "",
  material: "",
  quantity: "",
  unit: "KG",
  rate: "",
  taxPercent: "18",
  orderDate: new Date()
    .toISOString()
    .split("T")[0],
  expectedDate: "",
  paymentTerms: "30 Days",
  poStatus: "Draft",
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

function PurchaseOrdersPage() {
  const [
    purchaseOrders,
    setPurchaseOrders,
  ] = useState(
    initialPurchaseOrders
  );

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    createModalOpen,
    setCreateModalOpen,
  ] = useState(false);

  const [
    selectedOrder,
    setSelectedOrder,
  ] = useState(null);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalValue =
      purchaseOrders.reduce(
        (total, order) =>
          total + order.total,
        0
      );

    const activeOrders =
      purchaseOrders.filter(
        (order) =>
          order.deliveryStatus !==
          "Received"
      ).length;

    const receivedOrders =
      purchaseOrders.filter(
        (order) =>
          order.deliveryStatus ===
          "Received"
      ).length;

    const pendingApproval =
      purchaseOrders.filter(
        (order) =>
          order.poStatus ===
          "Pending Approval"
      ).length;

    return {
      totalValue,
      activeOrders,
      receivedOrders,
      pendingApproval,
    };
  }, [purchaseOrders]);

  const filteredOrders =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return purchaseOrders.filter(
        (order) => {
          const matchesSearch =
            !query ||
            [
              order.id,
              order.supplier,
              order.material,
              order.poStatus,
              order.deliveryStatus,
              order.paymentStatus,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter === "All" ||
            order.poStatus ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      purchaseOrders,
      search,
      statusFilter,
    ]);

  const quantity =
    Number(form.quantity) || 0;

  const rate =
    Number(form.rate) || 0;

  const taxPercent =
    Number(form.taxPercent) || 0;

  const subtotal =
    quantity * rate;

  const taxAmount =
    subtotal *
    (taxPercent / 100);

  const total =
    subtotal + taxAmount;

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

  const handleCreatePO = () => {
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

    if (quantity <= 0) {
      alert(
        "Please enter a valid quantity."
      );
      return;
    }

    if (rate <= 0) {
      alert(
        "Please enter a valid rate."
      );
      return;
    }

    if (!form.expectedDate) {
      alert(
        "Please select expected delivery date."
      );
      return;
    }

    const nextNumber =
      purchaseOrders.length + 1;

    const newOrder = {
      id: `PO-2026-${String(
        nextNumber
      ).padStart(3, "0")}`,
      supplier:
        form.supplier.trim(),
      material:
        form.material.trim(),
      quantity,
      unit: form.unit,
      rate,
      subtotal,
      taxPercent,
      taxAmount,
      total,
      orderDate: formatDate(
        form.orderDate
      ),
      expectedDate:
        formatDate(
          form.expectedDate
        ),
      paymentTerms:
        form.paymentTerms,
      poStatus:
        form.poStatus,
      deliveryStatus:
        "Pending",
      paymentStatus:
        "Pending",
      remarks:
        form.remarks.trim(),
    };

    setPurchaseOrders(
      (current) => [
        newOrder,
        ...current,
      ]
    );

    closeCreateModal();
  };

  return (
    <div className="purchase-orders-page">
      <section className="purchase-orders-header">
        <div>
          <p className="purchase-orders-eyebrow">
            Purchase Management
          </p>

          <h1>
            Purchase Orders
          </h1>

          <p>
            Create and track supplier
            purchase orders, material
            quantities, delivery status
            and payment progress.
          </p>
        </div>

        <button
          type="button"
          className="purchase-orders-primary-button"
          onClick={() =>
            setCreateModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Purchase Order
        </button>
      </section>

      <section className="purchase-orders-summary-grid">
        <SummaryCard
          icon={
            <IndianRupee
              size={20}
            />
          }
          label="Purchase Order Value"
          value={formatCurrency(
            summary.totalValue
          )}
          detail="Total PO value"
          type="value"
        />

        <SummaryCard
          icon={
            <Truck size={20} />
          }
          label="Active Orders"
          value={
            summary.activeOrders
          }
          detail="Awaiting receipt"
          type="active"
        />

        <SummaryCard
          icon={
            <PackageCheck
              size={20}
            />
          }
          label="Received Orders"
          value={
            summary.receivedOrders
          }
          detail="Material received"
          type="received"
        />

        <SummaryCard
          icon={
            <Clock3 size={20} />
          }
          label="Pending Approval"
          value={
            summary.pendingApproval
          }
          detail="POs awaiting approval"
          type="pending"
        />
      </section>

      <section className="purchase-orders-panel">
        <div className="purchase-orders-panel-header">
          <div>
            <h2>
              Purchase Order Register
            </h2>

            <p>
              All supplier purchase
              orders and their current
              status.
            </p>
          </div>

          <span>
            {filteredOrders.length}{" "}
            Purchase Orders
          </span>
        </div>

        <div className="purchase-orders-toolbar">
          <div className="purchase-orders-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search PO, supplier, material or status..."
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
              All PO Status
            </option>

            <option value="Draft">
              Draft
            </option>

            <option value="Pending Approval">
              Pending Approval
            </option>

            <option value="Approved">
              Approved
            </option>
          </select>
        </div>

        <div className="purchase-orders-table-wrapper">
          <table className="purchase-orders-table">
            <thead>
              <tr>
                <th>PO Number</th>
                <th>Supplier</th>
                <th>Material</th>
                <th>Quantity</th>
                <th>Rate</th>
                <th>Subtotal</th>
                <th>Tax</th>
                <th>Total</th>
                <th>Order Date</th>
                <th>
                  Expected Delivery
                </th>
                <th>PO Status</th>
                <th>Delivery</th>
                <th>Payment</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map(
                (order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>
                        {order.id}
                      </strong>
                    </td>

                    <td>
                      {order.supplier}
                    </td>

                    <td>
                      {order.material}
                    </td>

                    <td>
                      {order.quantity.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {order.unit}
                    </td>

                    <td>
                      {formatCurrency(
                        order.rate
                      )}
                    </td>

                    <td>
                      {formatCurrency(
                        order.subtotal
                      )}
                    </td>

                    <td>
                      {order.taxPercent}%
                    </td>

                    <td>
                      <strong>
                        {formatCurrency(
                          order.total
                        )}
                      </strong>
                    </td>

                    <td>
                      {order.orderDate}
                    </td>

                    <td>
                      {
                        order.expectedDate
                      }
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          order.poStatus
                        }
                      />
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          order.deliveryStatus
                        }
                      />
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          order.paymentStatus
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="purchase-orders-view-button"
                        onClick={() =>
                          setSelectedOrder(
                            order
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

      {createModalOpen && (
        <div
          className="purchase-orders-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeCreateModal();
            }
          }}
        >
          <div className="purchase-orders-modal">
            <div className="purchase-orders-modal-header">
              <div>
                <p>
                  PURCHASE ORDER
                </p>

                <h2>
                  Create Purchase Order
                </h2>

                <span>
                  Create a new material
                  purchase order for a
                  supplier.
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

            <div className="purchase-orders-modal-body">
              <div className="purchase-orders-form-grid">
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
                    placeholder="Raw material"
                  />
                </FormField>

                <FormField label="Quantity *">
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

                <FormField label="Rate / Unit *">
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

                <FormField label="Tax %">
                  <select
                    value={
                      form.taxPercent
                    }
                    onChange={(event) =>
                      updateForm(
                        "taxPercent",
                        event.target.value
                      )
                    }
                  >
                    <option value="0">
                      0%
                    </option>

                    <option value="5">
                      5%
                    </option>

                    <option value="12">
                      12%
                    </option>

                    <option value="18">
                      18%
                    </option>

                    <option value="28">
                      28%
                    </option>
                  </select>
                </FormField>

                <FormField label="Order Date">
                  <input
                    type="date"
                    value={
                      form.orderDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "orderDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Expected Delivery *">
                  <input
                    type="date"
                    value={
                      form.expectedDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "expectedDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Payment Terms">
                  <select
                    value={
                      form.paymentTerms
                    }
                    onChange={(event) =>
                      updateForm(
                        "paymentTerms",
                        event.target.value
                      )
                    }
                  >
                    <option value="Advance">
                      Advance
                    </option>

                    <option value="7 Days">
                      7 Days
                    </option>

                    <option value="15 Days">
                      15 Days
                    </option>

                    <option value="30 Days">
                      30 Days
                    </option>

                    <option value="45 Days">
                      45 Days
                    </option>

                    <option value="60 Days">
                      60 Days
                    </option>

                    <option value="90 Days">
                      90 Days
                    </option>
                  </select>
                </FormField>

                <FormField label="PO Status">
                  <select
                    value={
                      form.poStatus
                    }
                    onChange={(event) =>
                      updateForm(
                        "poStatus",
                        event.target.value
                      )
                    }
                  >
                    <option value="Draft">
                      Draft
                    </option>

                    <option value="Pending Approval">
                      Pending Approval
                    </option>

                    <option value="Approved">
                      Approved
                    </option>
                  </select>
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
                    placeholder="Purchase notes, grade, specification, delivery instruction..."
                  />
                </FormField>
              </div>

              <div className="purchase-orders-calculation-card">
                <Calculation
                  label="Subtotal"
                  value={formatCurrency(
                    subtotal
                  )}
                />

                <Calculation
                  label={`Tax (${taxPercent}%)`}
                  value={formatCurrency(
                    taxAmount
                  )}
                />

                <Calculation
                  label="PO Total"
                  value={formatCurrency(
                    total
                  )}
                  total
                />
              </div>
            </div>

            <div className="purchase-orders-modal-footer">
              <button
                type="button"
                className="purchase-orders-cancel-button"
                onClick={
                  closeCreateModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="purchase-orders-save-button"
                onClick={
                  handleCreatePO
                }
              >
                <FilePlus2 size={15} />
                Create Purchase Order
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedOrder && (
        <div
          className="purchase-orders-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedOrder(
                null
              );
            }
          }}
        >
          <div className="purchase-orders-modal">
            <div className="purchase-orders-modal-header">
              <div>
                <p>
                  PURCHASE ORDER DETAILS
                </p>

                <h2>
                  {selectedOrder.id}
                </h2>

                <span>
                  {
                    selectedOrder.supplier
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedOrder(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-orders-modal-body">
              <div className="purchase-orders-detail-grid">
                <Detail
                  label="Supplier"
                  value={
                    selectedOrder.supplier
                  }
                />

                <Detail
                  label="Material"
                  value={
                    selectedOrder.material
                  }
                />

                <Detail
                  label="Quantity"
                  value={`${selectedOrder.quantity.toLocaleString(
                    "en-IN"
                  )} ${selectedOrder.unit}`}
                />

                <Detail
                  label="Rate"
                  value={formatCurrency(
                    selectedOrder.rate
                  )}
                />

                <Detail
                  label="Subtotal"
                  value={formatCurrency(
                    selectedOrder.subtotal
                  )}
                />

                <Detail
                  label="Tax"
                  value={`${selectedOrder.taxPercent}%`}
                />

                <Detail
                  label="PO Total"
                  value={formatCurrency(
                    selectedOrder.total
                  )}
                />

                <Detail
                  label="Order Date"
                  value={
                    selectedOrder.orderDate
                  }
                />

                <Detail
                  label="Expected Delivery"
                  value={
                    selectedOrder.expectedDate
                  }
                />

                <Detail
                  label="Payment Terms"
                  value={
                    selectedOrder.paymentTerms
                  }
                />

                <Detail
                  label="PO Status"
                  value={
                    selectedOrder.poStatus
                  }
                />

                <Detail
                  label="Delivery Status"
                  value={
                    selectedOrder.deliveryStatus
                  }
                />

                <Detail
                  label="Payment Status"
                  value={
                    selectedOrder.paymentStatus
                  }
                />

                <Detail
                  label="Remarks"
                  value={
                    selectedOrder.remarks ||
                    "-"
                  }
                />
              </div>
            </div>

            <div className="purchase-orders-modal-footer">
              <button
                type="button"
                className="purchase-orders-cancel-button"
                onClick={() =>
                  setSelectedOrder(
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
      className={`purchase-orders-summary-card ${type}`}
    >
      <div className="purchase-orders-summary-icon">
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

function StatusBadge({ value }) {
  const className = value
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <span
      className={`purchase-orders-status ${className}`}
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
      className={`purchase-orders-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

function Calculation({
  label,
  value,
  total = false,
}) {
  return (
    <div
      className={
        total
          ? "purchase-orders-calculation-total"
          : ""
      }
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
    <div className="purchase-orders-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default PurchaseOrdersPage;