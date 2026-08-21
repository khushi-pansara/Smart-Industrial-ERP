import { useMemo, useState } from "react";

import {
  ArrowLeftRight,
  Boxes,
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/stockTransfer.css";

const inventoryItems = [
  {
    id: "RM-001",
    type: "Raw Material",
    item: "Polypropylene H110MA",
    batch: "PP-B190826",
    available: 4280,
    unit: "KG",
    location: "RM-A01",
  },
  {
    id: "RM-002",
    type: "Raw Material",
    item: "HDPE Extrusion Grade",
    batch: "HD-B180826",
    available: 2860,
    unit: "KG",
    location: "RM-A02",
  },
  {
    id: "RM-003",
    type: "Raw Material",
    item: "Nylon 6 Natural",
    batch: "NY-B170826",
    available: 620,
    unit: "KG",
    location: "RM-B01",
  },
  {
    id: "FG-001",
    type: "Finished Goods",
    item: "PP Rod 50 mm",
    batch: "FG-PP-190826-01",
    available: 505,
    unit: "KG",
    location: "FG-A01",
  },
  {
    id: "FG-002",
    type: "Finished Goods",
    item: "HDPE Rod 75 mm",
    batch: "FG-HD-180826-02",
    available: 610,
    unit: "KG",
    location: "FG-A03",
  },
];

const initialTransfers = [
  {
    id: "TRF-2026-0819-001",
    type: "Raw Material",
    item: "Polypropylene H110MA",
    batch: "PP-B190826",
    quantity: 600,
    unit: "KG",
    fromLocation: "RM-A01",
    toLocation: "RM-A04",
    transferDate: "19 Aug 2026",
    requestedBy: "Stores Team",
    approvedBy: "Inventory Manager",
    reference: "INT-REQ-204",
    status: "Completed",
  },
  {
    id: "TRF-2026-0819-002",
    type: "Finished Goods",
    item: "PP Rod 50 mm",
    batch: "FG-PP-190826-01",
    quantity: 320,
    unit: "KG",
    fromLocation: "FG-A01",
    toLocation: "Dispatch Holding",
    transferDate: "19 Aug 2026",
    requestedBy: "Dispatch Team",
    approvedBy: "Stores Manager",
    reference: "ORD-2026-214",
    status: "Completed",
  },
  {
    id: "TRF-2026-0818-003",
    type: "Raw Material",
    item: "Nylon 6 Natural",
    batch: "NY-B170826",
    quantity: 120,
    unit: "KG",
    fromLocation: "RM-B01",
    toLocation: "Production Holding",
    transferDate: "18 Aug 2026",
    requestedBy: "Production Team",
    approvedBy: "Inventory Manager",
    reference: "PROD-2026-201",
    status: "Completed",
  },
  {
    id: "TRF-2026-0818-004",
    type: "Finished Goods",
    item: "HDPE Rod 75 mm",
    batch: "FG-HD-180826-02",
    quantity: 210,
    unit: "KG",
    fromLocation: "FG-A03",
    toLocation: "FG-B02",
    transferDate: "18 Aug 2026",
    requestedBy: "Stores Team",
    approvedBy: "Stores Manager",
    reference: "INT-REQ-198",
    status: "Completed",
  },
];

const emptyForm = {
  stockType: "Raw Material",
  itemId: "",
  item: "",
  batch: "",
  available: "",
  unit: "KG",
  fromLocation: "",
  toLocation: "",
  quantity: "",
  transferDate: new Date()
    .toISOString()
    .split("T")[0],
  requestedBy: "",
  approvedBy: "",
  reference: "",
  remarks: "",
};

function StockTransferPage() {
  const [transfers, setTransfers] =
    useState(initialTransfers);

  const [search, setSearch] =
    useState("");

  const [typeFilter, setTypeFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalTransfers =
      transfers.length;

    const totalQuantity =
      transfers.reduce(
        (total, transfer) =>
          total + transfer.quantity,
        0
      );

    const rawMaterialTransfers =
      transfers.filter(
        (transfer) =>
          transfer.type === "Raw Material"
      ).length;

    const finishedGoodsTransfers =
      transfers.filter(
        (transfer) =>
          transfer.type === "Finished Goods"
      ).length;

    return {
      totalTransfers,
      totalQuantity,
      rawMaterialTransfers,
      finishedGoodsTransfers,
    };
  }, [transfers]);

  const filteredTransfers =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return transfers.filter(
        (transfer) => {
          const matchesSearch =
            !query ||
            [
              transfer.id,
              transfer.item,
              transfer.batch,
              transfer.fromLocation,
              transfer.toLocation,
              transfer.requestedBy,
              transfer.approvedBy,
              transfer.reference,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesType =
            typeFilter === "All" ||
            transfer.type ===
              typeFilter;

          return (
            matchesSearch &&
            matchesType
          );
        }
      );
    }, [
      transfers,
      search,
      typeFilter,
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

  const handleItemSelection = (
    itemId
  ) => {
    const selectedItem =
      inventoryItems.find(
        (item) =>
          item.id === itemId
      );

    if (!selectedItem) {
      setForm((current) => ({
        ...current,
        itemId: "",
        item: "",
        batch: "",
        available: "",
        unit: "KG",
        fromLocation: "",
      }));

      return;
    }

    setForm((current) => ({
      ...current,
      stockType:
        selectedItem.type,
      itemId:
        selectedItem.id,
      item:
        selectedItem.item,
      batch:
        selectedItem.batch,
      available:
        selectedItem.available,
      unit:
        selectedItem.unit,
      fromLocation:
        selectedItem.location,
    }));
  };

  const handleCreateTransfer = () => {
    if (!form.itemId) {
      alert(
        "Please select an inventory item."
      );
      return;
    }

    const quantity =
      Number(form.quantity) || 0;

    const available =
      Number(form.available) || 0;

    if (quantity <= 0) {
      alert(
        "Please enter a valid transfer quantity."
      );
      return;
    }

    if (quantity > available) {
      alert(
        "Transfer quantity cannot exceed available stock."
      );
      return;
    }

    if (!form.toLocation.trim()) {
      alert(
        "Please enter the destination location."
      );
      return;
    }

    if (
      form.toLocation
        .trim()
        .toLowerCase() ===
      form.fromLocation
        .trim()
        .toLowerCase()
    ) {
      alert(
        "From location and to location cannot be the same."
      );
      return;
    }

    if (!form.requestedBy.trim()) {
      alert(
        "Please enter who requested the transfer."
      );
      return;
    }

    const newTransfer = {
      id: `TRF-${Date.now()}`,
      type: form.stockType,
      item: form.item,
      batch: form.batch,
      quantity,
      unit: form.unit,
      fromLocation:
        form.fromLocation,
      toLocation:
        form.toLocation.trim(),
      transferDate: new Date(
        form.transferDate
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      requestedBy:
        form.requestedBy.trim(),
      approvedBy:
        form.approvedBy.trim() ||
        "Pending Approval",
      reference:
        form.reference.trim(),
      remarks:
        form.remarks.trim(),
      status: form.approvedBy.trim()
        ? "Completed"
        : "Pending",
    };

    setTransfers((current) => [
      newTransfer,
      ...current,
    ]);

    setForm(emptyForm);
    setModalOpen(false);
  };

  return (
    <div className="stock-transfer-page">
      <section className="stock-transfer-header">
        <div>
          <p className="stock-transfer-eyebrow">
            Inventory
          </p>

          <h1>Stock Transfer</h1>

          <p>
            Move inventory between racks,
            warehouses, production holding
            areas and dispatch locations
            without changing total company
            stock.
          </p>
        </div>

        <button
          type="button"
          className="stock-transfer-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Stock Transfer
        </button>
      </section>

      <section className="stock-transfer-summary-grid">
        <SummaryCard
          icon={
            <ArrowLeftRight
              size={20}
            />
          }
          label="Total Transfers"
          value={
            summary.totalTransfers
          }
          detail="Recorded stock movements"
          type="transfers"
        />

        <SummaryCard
          icon={<Boxes size={20} />}
          label="Quantity Transferred"
          value={`${summary.totalQuantity.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Across all transfers"
          type="quantity"
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Raw Material Transfers"
          value={
            summary.rawMaterialTransfers
          }
          detail="Internal raw stock movement"
          type="raw"
        />

        <SummaryCard
          icon={<CheckCircle2 size={20} />}
          label="Finished Goods Transfers"
          value={
            summary.finishedGoodsTransfers
          }
          detail="Finished stock movement"
          type="finished"
        />
      </section>

      <section className="stock-transfer-card">
        <div className="stock-transfer-card-header">
          <div>
            <h2>
              Stock Transfer Records
            </h2>

            <p>
              Recent inventory location
              movements.
            </p>
          </div>

          <Clock3 size={18} />
        </div>

        <div className="stock-transfer-toolbar">
          <div className="stock-transfer-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search transfer, item, batch, location or reference..."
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
              All Stock Types
            </option>

            <option value="Raw Material">
              Raw Material
            </option>

            <option value="Finished Goods">
              Finished Goods
            </option>
          </select>
        </div>

        <div className="stock-transfer-table-wrapper">
          <table className="stock-transfer-table">
            <thead>
              <tr>
                <th>Transfer No.</th>
                <th>Stock Type</th>
                <th>Item</th>
                <th>Batch / Lot</th>
                <th>Quantity</th>
                <th>From Location</th>
                <th>To Location</th>
                <th>Transfer Date</th>
                <th>Requested By</th>
                <th>Approved By</th>
                <th>Reference</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransfers.map(
                (transfer) => (
                  <tr
                    key={transfer.id}
                  >
                    <td>
                      <strong>
                        {transfer.id}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`stock-transfer-type ${transfer.type
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {transfer.type}
                      </span>
                    </td>

                    <td>
                      {transfer.item}
                    </td>

                    <td>
                      {transfer.batch ||
                        "-"}
                    </td>

                    <td>
                      <strong>
                        {transfer.quantity.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {transfer.unit}
                      </strong>
                    </td>

                    <td>
                      {
                        transfer.fromLocation
                      }
                    </td>

                    <td>
                      {
                        transfer.toLocation
                      }
                    </td>

                    <td>
                      {
                        transfer.transferDate
                      }
                    </td>

                    <td>
                      {
                        transfer.requestedBy
                      }
                    </td>

                    <td>
                      {
                        transfer.approvedBy
                      }
                    </td>

                    <td>
                      {transfer.reference ||
                        "-"}
                    </td>

                    <td>
                      <span
                        className={`stock-transfer-status ${transfer.status.toLowerCase()}`}
                      >
                        {transfer.status}
                      </span>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="stock-transfer-flow">
        <div>
          <Warehouse size={18} />

          <span>
            From Location
          </span>
        </div>

        <ArrowLeftRight size={18} />

        <div>
          <Warehouse size={18} />

          <span>
            To Location
          </span>
        </div>

        <p>
          A stock transfer changes only the
          storage location. The total
          inventory quantity remains
          unchanged.
        </p>
      </section>

      {modalOpen && (
        <div
          className="stock-transfer-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="stock-transfer-modal">
            <div className="stock-transfer-modal-header">
              <div>
                <p>
                  INVENTORY MOVEMENT
                </p>

                <h2>
                  Create Stock Transfer
                </h2>

                <span>
                  Move inventory to another
                  storage location.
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

            <div className="stock-transfer-modal-body">
              <div className="stock-transfer-form-grid">
                <FormField label="Inventory Item *">
                  <select
                    value={form.itemId}
                    onChange={(event) =>
                      handleItemSelection(
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Select inventory item
                    </option>

                    {inventoryItems.map(
                      (item) => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.item}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Stock Type">
                  <input
                    type="text"
                    value={
                      form.stockType
                    }
                    readOnly
                  />
                </FormField>

                <FormField label="Batch / Lot">
                  <input
                    type="text"
                    value={form.batch}
                    readOnly
                    placeholder="Auto-filled"
                  />
                </FormField>

                <FormField label="Available Stock">
                  <input
                    type="text"
                    value={
                      form.available !== ""
                        ? `${Number(
                            form.available
                          ).toLocaleString(
                            "en-IN"
                          )} ${
                            form.unit
                          }`
                        : ""
                    }
                    readOnly
                    placeholder="Auto-filled"
                  />
                </FormField>

                <FormField label="Transfer Quantity *">
                  <input
                    type="number"
                    min="0"
                    max={
                      form.available ||
                      undefined
                    }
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
                  <input
                    type="text"
                    value={form.unit}
                    readOnly
                  />
                </FormField>

                <FormField label="From Location">
                  <input
                    type="text"
                    value={
                      form.fromLocation
                    }
                    readOnly
                    placeholder="Auto-filled"
                  />
                </FormField>

                <FormField label="To Location *">
                  <input
                    type="text"
                    value={
                      form.toLocation
                    }
                    onChange={(event) =>
                      updateForm(
                        "toLocation",
                        event.target.value
                      )
                    }
                    placeholder="Destination rack / warehouse"
                  />
                </FormField>

                <FormField label="Transfer Date">
                  <input
                    type="date"
                    value={
                      form.transferDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "transferDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Requested By *">
                  <input
                    type="text"
                    value={
                      form.requestedBy
                    }
                    onChange={(event) =>
                      updateForm(
                        "requestedBy",
                        event.target.value
                      )
                    }
                    placeholder="Person / department"
                  />
                </FormField>

                <FormField label="Approved By">
                  <input
                    type="text"
                    value={
                      form.approvedBy
                    }
                    onChange={(event) =>
                      updateForm(
                        "approvedBy",
                        event.target.value
                      )
                    }
                    placeholder="Approver name"
                  />
                </FormField>

                <FormField label="Reference">
                  <input
                    type="text"
                    value={
                      form.reference
                    }
                    onChange={(event) =>
                      updateForm(
                        "reference",
                        event.target.value
                      )
                    }
                    placeholder="Order / production / request"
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
                    placeholder="Transfer reason, handling instructions, internal notes..."
                  />
                </FormField>
              </div>
            </div>

            <div className="stock-transfer-modal-footer">
              <button
                type="button"
                className="stock-transfer-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="stock-transfer-save-button"
                onClick={
                  handleCreateTransfer
                }
              >
                <CheckCircle2 size={16} />
                Create Transfer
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
      className={`stock-transfer-summary-card ${type}`}
    >
      <div className="stock-transfer-summary-icon">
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
      className={`stock-transfer-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

export default StockTransferPage;