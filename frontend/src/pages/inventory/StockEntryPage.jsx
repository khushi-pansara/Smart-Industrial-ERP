import { useMemo, useState } from "react";

import {
  ArrowDownToLine,
  Boxes,
  CheckCircle2,
  ClipboardPlus,
  Clock3,
  PackageCheck,
  Plus,
  Search,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/stockEntry.css";

const stockEntries = [
  {
    id: "STE-2026-0819-001",
    type: "Raw Material",
    item: "Polypropylene H110MA",
    batch: "PP-B190826",
    quantity: 850,
    unit: "KG",
    source: "Reliance Industries",
    reference: "GRN-2026-0819-04",
    entryDate: "19 Aug 2026",
    location: "RM-A01",
    rate: 112,
    status: "Posted",
  },
  {
    id: "STE-2026-0819-002",
    type: "Finished Goods",
    item: "PP Rod 50 mm",
    batch: "FG-PP-190826-01",
    quantity: 520,
    unit: "KG",
    source: "Production",
    reference: "PROD-2026-203",
    entryDate: "19 Aug 2026",
    location: "FG-A01",
    rate: 175,
    status: "Posted",
  },
  {
    id: "STE-2026-0818-003",
    type: "Raw Material",
    item: "Black Masterbatch",
    batch: "MB-B180826",
    quantity: 70,
    unit: "KG",
    source: "ColourTech Polymers",
    reference: "GRN-2026-0818-08",
    entryDate: "18 Aug 2026",
    location: "RM-C01",
    rate: 165,
    status: "Posted",
  },
  {
    id: "STE-2026-0818-004",
    type: "Finished Goods",
    item: "HDPE Rod 75 mm",
    batch: "FG-HD-180826-02",
    quantity: 610,
    unit: "KG",
    source: "Production",
    reference: "PROD-2026-198",
    entryDate: "18 Aug 2026",
    location: "FG-A03",
    rate: 168,
    status: "Posted",
  },
];

const emptyForm = {
  entryType: "Raw Material",
  item: "",
  batch: "",
  quantity: "",
  unit: "KG",
  source: "",
  reference: "",
  entryDate: new Date()
    .toISOString()
    .split("T")[0],
  location: "",
  rate: "",
  remarks: "",
};

function StockEntryPage() {
  const [entries, setEntries] =
    useState(stockEntries);

  const [modalOpen, setModalOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [typeFilter, setTypeFilter] =
    useState("All");

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalEntries = entries.length;

    const rawMaterialEntries =
      entries.filter(
        (entry) =>
          entry.type === "Raw Material"
      ).length;

    const finishedGoodsEntries =
      entries.filter(
        (entry) =>
          entry.type === "Finished Goods"
      ).length;

    const totalQuantity =
      entries.reduce(
        (total, entry) =>
          total + entry.quantity,
        0
      );

    const totalValue =
      entries.reduce(
        (total, entry) =>
          total +
          entry.quantity * entry.rate,
        0
      );

    return {
      totalEntries,
      rawMaterialEntries,
      finishedGoodsEntries,
      totalQuantity,
      totalValue,
    };
  }, [entries]);

  const filteredEntries = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return entries.filter((entry) => {
      const matchesSearch =
        !query ||
        [
          entry.id,
          entry.item,
          entry.batch,
          entry.source,
          entry.reference,
          entry.location,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesType =
        typeFilter === "All" ||
        entry.type === typeFilter;

      return (
        matchesSearch && matchesType
      );
    });
  }, [entries, search, typeFilter]);

  const updateForm = (
    field,
    value
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleCreateEntry = () => {
    if (!form.item.trim()) {
      alert("Please enter an item.");
      return;
    }

    if (
      !form.quantity ||
      Number(form.quantity) <= 0
    ) {
      alert(
        "Please enter a valid quantity."
      );
      return;
    }

    if (!form.location.trim()) {
      alert(
        "Please enter storage location."
      );
      return;
    }

    const newEntry = {
      id: `STE-${Date.now()}`,
      type: form.entryType,
      item: form.item.trim(),
      batch: form.batch.trim(),
      quantity:
        Number(form.quantity) || 0,
      unit: form.unit,
      source: form.source.trim(),
      reference:
        form.reference.trim(),
      entryDate: new Date(
        form.entryDate
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      location:
        form.location.trim(),
      rate: Number(form.rate) || 0,
      remarks: form.remarks.trim(),
      status: "Posted",
    };

    setEntries((current) => [
      newEntry,
      ...current,
    ]);

    setModalOpen(false);
    setForm(emptyForm);
  };

  return (
    <div className="stock-entry-page">
      <section className="stock-entry-header">
        <div>
          <p className="stock-entry-eyebrow">
            Inventory
          </p>

          <h1>Stock Entry</h1>

          <p>
            Record incoming raw materials,
            finished goods and manual stock
            receipts into inventory.
          </p>
        </div>

        <button
          type="button"
          className="stock-entry-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Stock Entry
        </button>
      </section>

      <section className="stock-entry-summary-grid">
        <SummaryCard
          icon={<ClipboardPlus size={20} />}
          label="Total Entries"
          value={summary.totalEntries}
          detail="Recorded stock entries"
          type="entries"
        />

        <SummaryCard
          icon={<Boxes size={20} />}
          label="Raw Material Entries"
          value={
            summary.rawMaterialEntries
          }
          detail="Incoming raw stock"
          type="raw"
        />

        <SummaryCard
          icon={
            <PackageCheck size={20} />
          }
          label="Finished Goods Entries"
          value={
            summary.finishedGoodsEntries
          }
          detail="Production receipts"
          type="finished"
        />

        <SummaryCard
          icon={
            <ArrowDownToLine
              size={20}
            />
          }
          label="Total Quantity"
          value={`${summary.totalQuantity.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Quantity received"
          type="quantity"
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Entry Value"
          value={`₹${summary.totalValue.toLocaleString(
            "en-IN"
          )}`}
          detail="Estimated received value"
          type="value"
        />
      </section>

      <section className="stock-entry-card">
        <div className="stock-entry-card-header">
          <div>
            <h2>
              Recent Stock Entries
            </h2>

            <p>
              Latest inventory receipts and
              stock additions.
            </p>
          </div>

          <Clock3 size={18} />
        </div>

        <div className="stock-entry-toolbar">
          <div className="stock-entry-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search entry, item, batch, reference or location..."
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
              All Entry Types
            </option>

            <option value="Raw Material">
              Raw Material
            </option>

            <option value="Finished Goods">
              Finished Goods
            </option>
          </select>
        </div>

        <div className="stock-entry-table-wrapper">
          <table className="stock-entry-table">
            <thead>
              <tr>
                <th>Entry No.</th>
                <th>Entry Type</th>
                <th>Item</th>
                <th>Batch / Lot</th>
                <th>Quantity</th>
                <th>Source</th>
                <th>Reference</th>
                <th>Entry Date</th>
                <th>Location</th>
                <th>Rate</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredEntries.map(
                (entry) => (
                  <tr key={entry.id}>
                    <td>
                      <strong>
                        {entry.id}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`stock-entry-type ${entry.type
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {entry.type}
                      </span>
                    </td>

                    <td>{entry.item}</td>

                    <td>
                      {entry.batch || "-"}
                    </td>

                    <td>
                      <strong>
                        {entry.quantity.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {entry.unit}
                      </strong>
                    </td>

                    <td>
                      {entry.source || "-"}
                    </td>

                    <td>
                      {entry.reference ||
                        "-"}
                    </td>

                    <td>
                      {entry.entryDate}
                    </td>

                    <td>
                      {entry.location}
                    </td>

                    <td>
                      ₹
                      {entry.rate.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      ₹
                      {(
                        entry.quantity *
                        entry.rate
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      <span className="stock-entry-status">
                        <CheckCircle2
                          size={12}
                        />
                        {entry.status}
                      </span>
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
          className="stock-entry-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="stock-entry-modal">
            <div className="stock-entry-modal-header">
              <div>
                <p>
                  INVENTORY TRANSACTION
                </p>

                <h2>
                  Create Stock Entry
                </h2>

                <span>
                  Record incoming inventory.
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

            <div className="stock-entry-modal-body">
              <div className="stock-entry-form-grid">
                <FormField label="Entry Type *">
                  <select
                    value={
                      form.entryType
                    }
                    onChange={(event) =>
                      updateForm(
                        "entryType",
                        event.target.value
                      )
                    }
                  >
                    <option value="Raw Material">
                      Raw Material
                    </option>

                    <option value="Finished Goods">
                      Finished Goods
                    </option>
                  </select>
                </FormField>

                <FormField label="Item *">
                  <input
                    type="text"
                    value={form.item}
                    onChange={(event) =>
                      updateForm(
                        "item",
                        event.target.value
                      )
                    }
                    placeholder="Material or product"
                  />
                </FormField>

                <FormField label="Batch / Lot">
                  <input
                    type="text"
                    value={form.batch}
                    onChange={(event) =>
                      updateForm(
                        "batch",
                        event.target.value
                      )
                    }
                    placeholder="Batch / lot number"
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

                    <option value="Nos">
                      Nos
                    </option>
                  </select>
                </FormField>

                <FormField label="Source / Supplier">
                  <input
                    type="text"
                    value={
                      form.source
                    }
                    onChange={(event) =>
                      updateForm(
                        "source",
                        event.target.value
                      )
                    }
                    placeholder="Supplier or production"
                  />
                </FormField>

                <FormField label="Reference No.">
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
                    placeholder="GRN / production reference"
                  />
                </FormField>

                <FormField label="Entry Date">
                  <input
                    type="date"
                    value={
                      form.entryDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "entryDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Storage Location *">
                  <input
                    type="text"
                    value={
                      form.location
                    }
                    onChange={(event) =>
                      updateForm(
                        "location",
                        event.target.value
                      )
                    }
                    placeholder="Example: RM-A01"
                  />
                </FormField>

                <FormField label="Rate">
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
                    placeholder="₹ / unit"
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
                    placeholder="Receiving notes, quality notes, source details..."
                  />
                </FormField>
              </div>
            </div>

            <div className="stock-entry-modal-footer">
              <button
                type="button"
                className="stock-entry-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="stock-entry-save-button"
                onClick={
                  handleCreateEntry
                }
              >
                <CheckCircle2 size={16} />
                Post Stock Entry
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
      className={`stock-entry-summary-card ${type}`}
    >
      <div className="stock-entry-summary-icon">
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
      className={`stock-entry-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

export default StockEntryPage;