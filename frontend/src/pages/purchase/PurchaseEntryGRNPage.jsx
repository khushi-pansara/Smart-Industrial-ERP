import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  PackageCheck,
  Plus,
  Search,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/purchase/PurchaseEntryGRNPage.css";

const initialGRNs = [
  {
    id: "GRN-2026-001",
    poNumber: "PO-2026-001",
    supplier: "Reliance Polymers",
    supplierInvoice: "RP-4587",
    material: "PP Granules",
    orderedQty: 2500,
    receivedQty: 2500,
    acceptedQty: 2475,
    rejectedQty: 25,
    unit: "KG",
    batchNumber: "PP-AUG-2601",
    receivedDate: "18 Aug 2026",
    warehouse: "Raw Material Store",
    qualityStatus: "Approved",
    grnStatus: "Completed",
    remarks: "25 KG rejected due to damaged bags.",
  },
  {
    id: "GRN-2026-002",
    poNumber: "PO-2026-002",
    supplier: "Gujarat Polymer Traders",
    supplierInvoice: "GPT-8821",
    material: "HDPE Granules",
    orderedQty: 1800,
    receivedQty: 1200,
    acceptedQty: 1200,
    rejectedQty: 0,
    unit: "KG",
    batchNumber: "HDPE-2208-A",
    receivedDate: "20 Aug 2026",
    warehouse: "Raw Material Store",
    qualityStatus: "Approved",
    grnStatus: "Partial",
    remarks: "Balance 600 KG expected in next shipment.",
  },
  {
    id: "GRN-2026-003",
    poNumber: "PO-2026-004",
    supplier: "Industrial Polymer Supply",
    supplierInvoice: "IPS-5109",
    material: "Black Masterbatch",
    orderedQty: 300,
    receivedQty: 300,
    acceptedQty: 285,
    rejectedQty: 15,
    unit: "KG",
    batchNumber: "MB-BLK-0819",
    receivedDate: "19 Aug 2026",
    warehouse: "Colour & Additives Store",
    qualityStatus: "Partially Approved",
    grnStatus: "Completed",
    remarks: "15 KG kept rejected after quality inspection.",
  },
];

const emptyGRNForm = {
  poNumber: "",
  supplier: "",
  supplierInvoice: "",
  material: "",
  orderedQty: "",
  receivedQty: "",
  acceptedQty: "",
  rejectedQty: "",
  unit: "KG",
  batchNumber: "",
  receivedDate: new Date()
    .toISOString()
    .split("T")[0],
  warehouse: "Raw Material Store",
  qualityStatus: "Pending Inspection",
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

function PurchaseEntryGRNPage() {
  const [grns, setGrns] =
    useState(initialGRNs);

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
    selectedGRN,
    setSelectedGRN,
  ] = useState(null);

  const [form, setForm] =
    useState(emptyGRNForm);

  const summary = useMemo(() => {
    const totalGRNs =
      grns.length;

    const completed =
      grns.filter(
        (grn) =>
          grn.grnStatus ===
          "Completed"
      ).length;

    const partial =
      grns.filter(
        (grn) =>
          grn.grnStatus ===
          "Partial"
      ).length;

    const rejectedQty =
      grns.reduce(
        (total, grn) =>
          total +
          grn.rejectedQty,
        0
      );

    return {
      totalGRNs,
      completed,
      partial,
      rejectedQty,
    };
  }, [grns]);

  const filteredGRNs =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return grns.filter(
        (grn) => {
          const matchesSearch =
            !query ||
            [
              grn.id,
              grn.poNumber,
              grn.supplier,
              grn.supplierInvoice,
              grn.material,
              grn.batchNumber,
              grn.warehouse,
              grn.qualityStatus,
              grn.grnStatus,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter ===
              "All" ||
            grn.grnStatus ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      grns,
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
    setForm(emptyGRNForm);
  };

  const handleReceivedQtyChange = (
    value
  ) => {
    updateForm(
      "receivedQty",
      value
    );

    if (
      !form.acceptedQty &&
      !form.rejectedQty
    ) {
      updateForm(
        "acceptedQty",
        value
      );
    }
  };

  const handleCreateGRN = () => {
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

    const orderedQty =
      Number(form.orderedQty) || 0;

    const receivedQty =
      Number(form.receivedQty) || 0;

    const acceptedQty =
      Number(form.acceptedQty) || 0;

    const rejectedQty =
      Number(form.rejectedQty) || 0;

    if (orderedQty <= 0) {
      alert(
        "Please enter valid ordered quantity."
      );
      return;
    }

    if (receivedQty <= 0) {
      alert(
        "Please enter valid received quantity."
      );
      return;
    }

    if (
      acceptedQty +
        rejectedQty !==
      receivedQty
    ) {
      alert(
        "Accepted quantity + Rejected quantity must equal Received quantity."
      );
      return;
    }

    if (
      receivedQty >
      orderedQty
    ) {
      alert(
        "Received quantity cannot be greater than ordered quantity."
      );
      return;
    }

    const nextNumber =
      grns.length + 1;

    const grnStatus =
      receivedQty <
      orderedQty
        ? "Partial"
        : "Completed";

    const newGRN = {
      id: `GRN-2026-${String(
        nextNumber
      ).padStart(3, "0")}`,
      poNumber:
        form.poNumber.trim(),
      supplier:
        form.supplier.trim(),
      supplierInvoice:
        form.supplierInvoice.trim() ||
        "-",
      material:
        form.material.trim(),
      orderedQty,
      receivedQty,
      acceptedQty,
      rejectedQty,
      unit: form.unit,
      batchNumber:
        form.batchNumber.trim() ||
        "-",
      receivedDate:
        formatDate(
          form.receivedDate
        ),
      warehouse:
        form.warehouse,
      qualityStatus:
        form.qualityStatus,
      grnStatus,
      remarks:
        form.remarks.trim(),
    };

    setGrns((current) => [
      newGRN,
      ...current,
    ]);

    closeModal();
  };

  return (
    <div className="purchase-grn-page">
      <section className="purchase-grn-header">
        <div>
          <p className="purchase-grn-eyebrow">
            Purchase Management
          </p>

          <h1>
            Purchase Entry / GRN
          </h1>

          <p>
            Record material received
            against purchase orders,
            quality acceptance, rejected
            quantity, batch information
            and warehouse entry.
          </p>
        </div>

        <button
          type="button"
          className="purchase-grn-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create GRN
        </button>
      </section>

      <section className="purchase-grn-summary-grid">
        <SummaryCard
          icon={
            <Truck size={20} />
          }
          label="Total GRNs"
          value={
            summary.totalGRNs
          }
          detail="Material receipts recorded"
          type="total"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Completed"
          value={
            summary.completed
          }
          detail="Fully received orders"
          type="completed"
        />

        <SummaryCard
          icon={
            <PackageCheck
              size={20}
            />
          }
          label="Partial Receipts"
          value={
            summary.partial
          }
          detail="Balance material pending"
          type="partial"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Rejected Quantity"
          value={`${summary.rejectedQty.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Rejected during receipt"
          type="rejected"
        />
      </section>

      <section className="purchase-grn-panel">
        <div className="purchase-grn-panel-header">
          <div>
            <h2>
              Goods Receipt Register
            </h2>

            <p>
              Purchase material receipt
              and quality tracking.
            </p>
          </div>

          <span>
            {filteredGRNs.length}{" "}
            GRNs
          </span>
        </div>

        <div className="purchase-grn-toolbar">
          <div className="purchase-grn-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search GRN, PO, supplier, invoice, material or batch..."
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
              All GRN Status
            </option>

            <option value="Completed">
              Completed
            </option>

            <option value="Partial">
              Partial
            </option>
          </select>
        </div>

        <div className="purchase-grn-table-wrapper">
          <table className="purchase-grn-table">
            <thead>
              <tr>
                <th>GRN No.</th>
                <th>PO Number</th>
                <th>Supplier</th>
                <th>Supplier Invoice</th>
                <th>Material</th>
                <th>Ordered Qty</th>
                <th>Received Qty</th>
                <th>Accepted Qty</th>
                <th>Rejected Qty</th>
                <th>Batch / Lot</th>
                <th>Received Date</th>
                <th>Warehouse</th>
                <th>Quality</th>
                <th>GRN Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredGRNs.map(
                (grn) => (
                  <tr key={grn.id}>
                    <td>
                      <strong>
                        {grn.id}
                      </strong>
                    </td>

                    <td>
                      {grn.poNumber}
                    </td>

                    <td>
                      {grn.supplier}
                    </td>

                    <td>
                      {
                        grn.supplierInvoice
                      }
                    </td>

                    <td>
                      {grn.material}
                    </td>

                    <td>
                      {grn.orderedQty.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {grn.unit}
                    </td>

                    <td>
                      <strong>
                        {grn.receivedQty.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {grn.unit}
                      </strong>
                    </td>

                    <td className="purchase-grn-accepted">
                      {grn.acceptedQty.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {grn.unit}
                    </td>

                    <td
                      className={
                        grn.rejectedQty >
                        0
                          ? "purchase-grn-rejected"
                          : ""
                      }
                    >
                      {grn.rejectedQty.toLocaleString(
                        "en-IN"
                      )}{" "}
                      {grn.unit}
                    </td>

                    <td>
                      {grn.batchNumber}
                    </td>

                    <td>
                      {grn.receivedDate}
                    </td>

                    <td>
                      {grn.warehouse}
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          grn.qualityStatus
                        }
                      />
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          grn.grnStatus
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="purchase-grn-view-button"
                        onClick={() =>
                          setSelectedGRN(
                            grn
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

      {/* ========================================
          CREATE GRN
          ======================================== */}

      {modalOpen && (
        <div
          className="purchase-grn-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }
          }}
        >
          <div className="purchase-grn-modal">
            <div className="purchase-grn-modal-header">
              <div>
                <p>
                  GOODS RECEIPT NOTE
                </p>

                <h2>
                  Create GRN
                </h2>

                <span>
                  Register material
                  received against a
                  supplier purchase order.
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

            <div className="purchase-grn-modal-body">
              <div className="purchase-grn-form-grid">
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

                <FormField label="Supplier Invoice / Challan">
                  <input
                    type="text"
                    value={
                      form.supplierInvoice
                    }
                    onChange={(event) =>
                      updateForm(
                        "supplierInvoice",
                        event.target.value
                      )
                    }
                    placeholder="Invoice / challan number"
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
                    placeholder="Material received"
                  />
                </FormField>

                <FormField label="Ordered Quantity *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.orderedQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "orderedQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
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
                      handleReceivedQtyChange(
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Accepted Quantity *">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.acceptedQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "acceptedQty",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Rejected Quantity">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.rejectedQty
                    }
                    onChange={(event) =>
                      updateForm(
                        "rejectedQty",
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

                <FormField label="Batch / Lot Number">
                  <input
                    type="text"
                    value={
                      form.batchNumber
                    }
                    onChange={(event) =>
                      updateForm(
                        "batchNumber",
                        event.target.value
                      )
                    }
                    placeholder="Batch / lot"
                  />
                </FormField>

                <FormField label="Received Date">
                  <input
                    type="date"
                    value={
                      form.receivedDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "receivedDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Warehouse / Location">
                  <select
                    value={
                      form.warehouse
                    }
                    onChange={(event) =>
                      updateForm(
                        "warehouse",
                        event.target.value
                      )
                    }
                  >
                    <option value="Raw Material Store">
                      Raw Material Store
                    </option>

                    <option value="Colour & Additives Store">
                      Colour & Additives Store
                    </option>

                    <option value="Finished Goods Store">
                      Finished Goods Store
                    </option>

                    <option value="Temporary Holding Area">
                      Temporary Holding Area
                    </option>
                  </select>
                </FormField>

                <FormField label="Quality Status">
                  <select
                    value={
                      form.qualityStatus
                    }
                    onChange={(event) =>
                      updateForm(
                        "qualityStatus",
                        event.target.value
                      )
                    }
                  >
                    <option value="Pending Inspection">
                      Pending Inspection
                    </option>

                    <option value="Approved">
                      Approved
                    </option>

                    <option value="Partially Approved">
                      Partially Approved
                    </option>

                    <option value="Rejected">
                      Rejected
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
                    placeholder="Material condition, shortage, damage, quality note..."
                  />
                </FormField>
              </div>

              <div className="purchase-grn-info-box">
                <Warehouse
                  size={18}
                />

                <div>
                  <strong>
                    Inventory Update
                  </strong>

                  <p>
                    Accepted quantity will
                    later be posted to Raw
                    Material Stock
                    automatically after
                    backend integration.
                  </p>
                </div>
              </div>
            </div>

            <div className="purchase-grn-modal-footer">
              <button
                type="button"
                className="purchase-grn-cancel-button"
                onClick={
                  closeModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="purchase-grn-save-button"
                onClick={
                  handleCreateGRN
                }
              >
                <PackageCheck
                  size={15}
                />
                Create GRN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          GRN DETAILS
          ======================================== */}

      {selectedGRN && (
        <div
          className="purchase-grn-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedGRN(
                null
              );
            }
          }}
        >
          <div className="purchase-grn-modal">
            <div className="purchase-grn-modal-header">
              <div>
                <p>
                  GOODS RECEIPT DETAILS
                </p>

                <h2>
                  {selectedGRN.id}
                </h2>

                <span>
                  {
                    selectedGRN.supplier
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedGRN(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="purchase-grn-modal-body">
              <div className="purchase-grn-detail-grid">
                <Detail
                  label="Purchase Order"
                  value={
                    selectedGRN.poNumber
                  }
                />

                <Detail
                  label="Supplier"
                  value={
                    selectedGRN.supplier
                  }
                />

                <Detail
                  label="Supplier Invoice"
                  value={
                    selectedGRN.supplierInvoice
                  }
                />

                <Detail
                  label="Material"
                  value={
                    selectedGRN.material
                  }
                />

                <Detail
                  label="Ordered Quantity"
                  value={`${selectedGRN.orderedQty.toLocaleString(
                    "en-IN"
                  )} ${selectedGRN.unit}`}
                />

                <Detail
                  label="Received Quantity"
                  value={`${selectedGRN.receivedQty.toLocaleString(
                    "en-IN"
                  )} ${selectedGRN.unit}`}
                />

                <Detail
                  label="Accepted Quantity"
                  value={`${selectedGRN.acceptedQty.toLocaleString(
                    "en-IN"
                  )} ${selectedGRN.unit}`}
                />

                <Detail
                  label="Rejected Quantity"
                  value={`${selectedGRN.rejectedQty.toLocaleString(
                    "en-IN"
                  )} ${selectedGRN.unit}`}
                />

                <Detail
                  label="Batch / Lot Number"
                  value={
                    selectedGRN.batchNumber
                  }
                />

                <Detail
                  label="Received Date"
                  value={
                    selectedGRN.receivedDate
                  }
                />

                <Detail
                  label="Warehouse"
                  value={
                    selectedGRN.warehouse
                  }
                />

                <Detail
                  label="Quality Status"
                  value={
                    selectedGRN.qualityStatus
                  }
                />

                <Detail
                  label="GRN Status"
                  value={
                    selectedGRN.grnStatus
                  }
                />

                <Detail
                  label="Remarks"
                  value={
                    selectedGRN.remarks ||
                    "-"
                  }
                  full
                />
              </div>
            </div>

            <div className="purchase-grn-modal-footer">
              <button
                type="button"
                className="purchase-grn-cancel-button"
                onClick={() =>
                  setSelectedGRN(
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
      className={`purchase-grn-summary-card ${type}`}
    >
      <div className="purchase-grn-summary-icon">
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
      className={`purchase-grn-status ${className}`}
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
      className={`purchase-grn-form-field ${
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
      className={`purchase-grn-detail ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default PurchaseEntryGRNPage;