import { useMemo, useState } from "react";

import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock3,
  Eye,
  PackagePlus,
  Plus,
  RefreshCcw,
  Search,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/rawMaterialStock.css";

const initialMaterials = [
  {
    id: "RM-001",
    code: "PP-H110MA",
    name: "Polypropylene H110MA",
    category: "Polymer",
    stock: 4280,
    reserved: 920,
    unit: "KG",
    minimum: 1500,
    reorderLevel: 2200,
    supplier: "Reliance Industries",
    batch: "PP-B240814",
    location: "RM-A01",
    lastReceived: "14 Aug 2026",
    lastIssued: "14 Aug 2026",
    rate: 112,
  },
  {
    id: "RM-002",
    code: "HDPE-5502",
    name: "HDPE Extrusion Grade",
    category: "Polymer",
    stock: 2860,
    reserved: 640,
    unit: "KG",
    minimum: 1200,
    reorderLevel: 1800,
    supplier: "GAIL India",
    batch: "HD-B240812",
    location: "RM-A02",
    lastReceived: "12 Aug 2026",
    lastIssued: "14 Aug 2026",
    rate: 106,
  },
  {
    id: "RM-003",
    code: "NYLON-6",
    name: "Nylon 6 Natural",
    category: "Polymer",
    stock: 620,
    reserved: 180,
    unit: "KG",
    minimum: 800,
    reorderLevel: 1200,
    supplier: "Polychem Traders",
    batch: "NY-B240809",
    location: "RM-B01",
    lastReceived: "09 Aug 2026",
    lastIssued: "14 Aug 2026",
    rate: 198,
  },
  {
    id: "RM-004",
    code: "PTFE-NAT",
    name: "PTFE Natural Resin",
    category: "Polymer",
    stock: 940,
    reserved: 210,
    unit: "KG",
    minimum: 700,
    reorderLevel: 1000,
    supplier: "Fluoropolymers India",
    batch: "PT-B240810",
    location: "RM-B02",
    lastReceived: "10 Aug 2026",
    lastIssued: "13 Aug 2026",
    rate: 610,
  },
  {
    id: "RM-005",
    code: "MB-BLACK",
    name: "Black Masterbatch",
    category: "Masterbatch",
    stock: 185,
    reserved: 45,
    unit: "KG",
    minimum: 100,
    reorderLevel: 150,
    supplier: "ColourTech Polymers",
    batch: "MB-B240813",
    location: "RM-C01",
    lastReceived: "13 Aug 2026",
    lastIssued: "14 Aug 2026",
    rate: 165,
  },
  {
    id: "RM-006",
    code: "MB-WHITE",
    name: "White Masterbatch",
    category: "Masterbatch",
    stock: 72,
    reserved: 30,
    unit: "KG",
    minimum: 80,
    reorderLevel: 120,
    supplier: "ColourTech Polymers",
    batch: "MW-B240805",
    location: "RM-C02",
    lastReceived: "05 Aug 2026",
    lastIssued: "13 Aug 2026",
    rate: 172,
  },
];

const recentTransactions = [
  {
    id: "TXN-1001",
    date: "14 Aug 2026 · 10:42 AM",
    material: "Polypropylene H110MA",
    reference: "GRN-2026-0814-04",
    type: "Stock In",
    quantity: "+750 KG",
  },
  {
    id: "TXN-1002",
    date: "14 Aug 2026 · 10:15 AM",
    material: "HDPE Extrusion Grade",
    reference: "PROD-2026-184",
    type: "Production Issue",
    quantity: "-320 KG",
  },
  {
    id: "TXN-1003",
    date: "14 Aug 2026 · 09:05 AM",
    material: "Nylon 6 Natural",
    reference: "PROD-2026-179",
    type: "Production Issue",
    quantity: "-180 KG",
  },
  {
    id: "TXN-1004",
    date: "13 Aug 2026 · 04:25 PM",
    material: "Black Masterbatch",
    reference: "GRN-2026-0813-09",
    type: "Stock In",
    quantity: "+50 KG",
  },
];

const emptyForm = {
  code: "",
  name: "",
  category: "Polymer",
  stock: "",
  reserved: "",
  unit: "KG",
  minimum: "",
  reorderLevel: "",
  supplier: "",
  batch: "",
  location: "",
  rate: "",
};

function RawMaterialStockPage() {
  const [materials, setMaterials] =
    useState(initialMaterials);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");
  const [stockFilter, setStockFilter] =
    useState("All");
  const [modalOpen, setModalOpen] =
    useState(false);
  const [selectedMaterial, setSelectedMaterial] =
    useState(null);
  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalStock = materials.reduce(
      (total, item) => total + item.stock,
      0
    );

    const reserved = materials.reduce(
      (total, item) => total + item.reserved,
      0
    );

    const lowStock = materials.filter(
      (item) => item.stock < item.minimum
    ).length;

    const stockValue = materials.reduce(
      (total, item) =>
        total + item.stock * item.rate,
      0
    );

    return {
      totalStock,
      reserved,
      available: totalStock - reserved,
      lowStock,
      stockValue,
    };
  }, [materials]);

  const categories = useMemo(
    () => [
      "All",
      ...new Set(
        materials.map(
          (item) => item.category
        )
      ),
    ],
    [materials]
  );

  const filteredMaterials = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return materials.filter((item) => {
      const matchesSearch =
        !query ||
        [
          item.code,
          item.name,
          item.category,
          item.supplier,
          item.batch,
          item.location,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesCategory =
        categoryFilter === "All" ||
        item.category === categoryFilter;

      const isLow =
        item.stock < item.minimum;

      const matchesStock =
        stockFilter === "All" ||
        (stockFilter === "Low Stock" &&
          isLow) ||
        (stockFilter === "Healthy" &&
          !isLow);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [
    materials,
    search,
    categoryFilter,
    stockFilter,
  ]);

  const handleFormChange = (
    field,
    value
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleOpenAdd = () => {
    setForm(emptyForm);
    setModalOpen(true);
  };

  const handleSaveMaterial = () => {
    if (
      !form.code.trim() ||
      !form.name.trim()
    ) {
      alert(
        "Material code and material name are required."
      );
      return;
    }

    const newMaterial = {
      id: `RM-${Date.now()}`,
      code: form.code.trim(),
      name: form.name.trim(),
      category: form.category,
      stock: Number(form.stock) || 0,
      reserved:
        Number(form.reserved) || 0,
      unit: form.unit,
      minimum:
        Number(form.minimum) || 0,
      reorderLevel:
        Number(form.reorderLevel) || 0,
      supplier:
        form.supplier.trim(),
      batch: form.batch.trim(),
      location:
        form.location.trim(),
      lastReceived:
        new Date().toLocaleDateString(
          "en-IN",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        ),
      lastIssued: "-",
      rate: Number(form.rate) || 0,
    };

    setMaterials((current) => [
      newMaterial,
      ...current,
    ]);

    setModalOpen(false);
    setForm(emptyForm);
  };

  return (
    <div className="raw-material-page">
      <section className="raw-material-header">
        <div>
          <p className="raw-material-eyebrow">
            Inventory
          </p>

          <h1>Raw Material Stock</h1>

          <p>
            Track material availability,
            reserved quantities, suppliers,
            batches, storage locations and
            reorder requirements.
          </p>
        </div>

        <div className="raw-material-header-actions">
          <button
            type="button"
            className="raw-material-secondary-button"
            onClick={() =>
              window.location.reload()
            }
          >
            <RefreshCcw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="raw-material-primary-button"
            onClick={handleOpenAdd}
          >
            <Plus size={16} />
            Add Raw Material
          </button>
        </div>
      </section>

      <section className="raw-material-summary-grid">
        <SummaryCard
          icon={<Boxes size={20} />}
          label="Total Raw Material"
          value={`${summary.totalStock.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Physical stock"
          type="stock"
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Available Stock"
          value={`${summary.available.toLocaleString(
            "en-IN"
          )} KG`}
          detail="After reservations"
          type="available"
        />

        <SummaryCard
          icon={<PackagePlus size={20} />}
          label="Reserved Stock"
          value={`${summary.reserved.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Allocated to production"
          type="reserved"
        />

        <SummaryCard
          icon={
            <AlertTriangle size={20} />
          }
          label="Low Stock Items"
          value={summary.lowStock}
          detail="Require replenishment"
          type="warning"
        />

        <SummaryCard
          icon={<Truck size={20} />}
          label="Stock Value"
          value={`₹${summary.stockValue.toLocaleString(
            "en-IN"
          )}`}
          detail="Estimated inventory value"
          type="value"
        />
      </section>

      <section className="raw-material-card">
        <div className="raw-material-card-header">
          <div>
            <h2>
              Raw Material Inventory
            </h2>

            <p>
              Current stock position across
              all raw materials.
            </p>
          </div>
        </div>

        <div className="raw-material-toolbar">
          <div className="raw-material-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search code, material, supplier, batch or location..."
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(
                event.target.value
              )
            }
          >
            {categories.map(
              (category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category === "All"
                    ? "All Categories"
                    : category}
                </option>
              )
            )}
          </select>

          <select
            value={stockFilter}
            onChange={(event) =>
              setStockFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Stock Status
            </option>
            <option value="Healthy">
              Healthy
            </option>
            <option value="Low Stock">
              Low Stock
            </option>
          </select>
        </div>

        <div className="raw-material-table-wrapper">
          <table className="raw-material-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>Minimum</th>
                <th>Reorder Level</th>
                <th>Supplier</th>
                <th>Batch / Lot</th>
                <th>Location</th>
                <th>Last Received</th>
                <th>Last Issue</th>
                <th>Rate</th>
                <th>Stock Value</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredMaterials.map(
                (item) => (
                  <MaterialRow
                    key={item.id}
                    item={item}
                    onView={() =>
                      setSelectedMaterial(
                        item
                      )
                    }
                  />
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="raw-material-bottom-grid">
        <div className="raw-material-card">
          <div className="raw-material-card-header">
            <div>
              <h2>
                Low Stock Attention
              </h2>

              <p>
                Materials below minimum
                inventory level.
              </p>
            </div>

            <AlertTriangle size={18} />
          </div>

          <div className="raw-material-alert-list">
            {materials
              .filter(
                (item) =>
                  item.stock <
                  item.minimum
              )
              .map((item) => (
                <div
                  className="raw-material-alert-row"
                  key={item.id}
                >
                  <div>
                    <strong>
                      {item.name}
                    </strong>

                    <span>
                      {item.code}
                    </span>
                  </div>

                  <div>
                    <strong>
                      {item.stock}{" "}
                      {item.unit}
                    </strong>

                    <span>
                      Min:{" "}
                      {item.minimum}{" "}
                      {item.unit}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="raw-material-card">
          <div className="raw-material-card-header">
            <div>
              <h2>
                Recent Transactions
              </h2>

              <p>
                Latest material receipts and
                issues.
              </p>
            </div>

            <Clock3 size={18} />
          </div>

          <div className="raw-material-transaction-list">
            {recentTransactions.map(
              (transaction) => (
                <div
                  className="raw-material-transaction-row"
                  key={transaction.id}
                >
                  <div>
                    <strong>
                      {transaction.material}
                    </strong>

                    <span>
                      {
                        transaction.reference
                      }
                    </span>
                  </div>

                  <div>
                    <span>
                      {transaction.type}
                    </span>

                    <strong
                      className={
                        transaction.quantity.startsWith(
                          "+"
                        )
                          ? "positive"
                          : "negative"
                      }
                    >
                      {
                        transaction.quantity
                      }
                    </strong>
                  </div>

                  <small>
                    {transaction.date}
                  </small>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {selectedMaterial && (
        <div
          className="raw-material-modal-backdrop"
          onClick={() =>
            setSelectedMaterial(null)
          }
        >
          <div
            className="raw-material-detail-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="raw-material-modal-header">
              <div>
                <p>
                  RAW MATERIAL
                </p>

                <h2>
                  {
                    selectedMaterial.name
                  }
                </h2>

                <span>
                  {
                    selectedMaterial.code
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedMaterial(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="raw-material-modal-body">
              <div className="raw-material-detail-grid">
                <Detail
                  label="Category"
                  value={
                    selectedMaterial.category
                  }
                />

                <Detail
                  label="Supplier"
                  value={
                    selectedMaterial.supplier
                  }
                />

                <Detail
                  label="Current Stock"
                  value={`${selectedMaterial.stock} ${selectedMaterial.unit}`}
                />

                <Detail
                  label="Reserved Stock"
                  value={`${selectedMaterial.reserved} ${selectedMaterial.unit}`}
                />

                <Detail
                  label="Available Stock"
                  value={`${Math.max(
                    selectedMaterial.stock -
                      selectedMaterial.reserved,
                    0
                  )} ${
                    selectedMaterial.unit
                  }`}
                />

                <Detail
                  label="Minimum Stock"
                  value={`${selectedMaterial.minimum} ${selectedMaterial.unit}`}
                />

                <Detail
                  label="Reorder Level"
                  value={`${selectedMaterial.reorderLevel} ${selectedMaterial.unit}`}
                />

                <Detail
                  label="Batch / Lot"
                  value={
                    selectedMaterial.batch
                  }
                />

                <Detail
                  label="Location"
                  value={
                    selectedMaterial.location
                  }
                />

                <Detail
                  label="Last Received"
                  value={
                    selectedMaterial.lastReceived
                  }
                />

                <Detail
                  label="Last Issued"
                  value={
                    selectedMaterial.lastIssued
                  }
                />

                <Detail
                  label="Rate"
                  value={`₹${selectedMaterial.rate}/${selectedMaterial.unit}`}
                />
              </div>
            </div>

            <div className="raw-material-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedMaterial(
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

      {modalOpen && (
        <div
          className="raw-material-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="raw-material-add-modal">
            <div className="raw-material-modal-header">
              <div>
                <p>
                  INVENTORY MASTER
                </p>

                <h2>
                  Add Raw Material
                </h2>

                <span>
                  Create a new material stock
                  record.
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

            <div className="raw-material-modal-body">
              <div className="raw-material-form-grid">
                <FormField label="Material Code *">
                  <input
                    value={form.code}
                    onChange={(event) =>
                      handleFormChange(
                        "code",
                        event.target.value
                      )
                    }
                    placeholder="Example: PP-H110MA"
                  />
                </FormField>

                <FormField label="Material Name *">
                  <input
                    value={form.name}
                    onChange={(event) =>
                      handleFormChange(
                        "name",
                        event.target.value
                      )
                    }
                    placeholder="Enter material name"
                  />
                </FormField>

                <FormField label="Category">
                  <select
                    value={
                      form.category
                    }
                    onChange={(event) =>
                      handleFormChange(
                        "category",
                        event.target.value
                      )
                    }
                  >
                    <option>
                      Polymer
                    </option>
                    <option>
                      Masterbatch
                    </option>
                    <option>
                      Additive
                    </option>
                    <option>
                      Filler
                    </option>
                    <option>
                      Other
                    </option>
                  </select>
                </FormField>

                <FormField label="Unit">
                  <select
                    value={form.unit}
                    onChange={(event) =>
                      handleFormChange(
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

                <FormField label="Opening Stock">
                  <input
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(event) =>
                      handleFormChange(
                        "stock",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Reserved Stock">
                  <input
                    type="number"
                    min="0"
                    value={form.reserved}
                    onChange={(event) =>
                      handleFormChange(
                        "reserved",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Minimum Stock">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.minimum
                    }
                    onChange={(event) =>
                      handleFormChange(
                        "minimum",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Reorder Level">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.reorderLevel
                    }
                    onChange={(event) =>
                      handleFormChange(
                        "reorderLevel",
                        event.target.value
                      )
                    }
                    placeholder="0"
                  />
                </FormField>

                <FormField label="Supplier">
                  <input
                    value={
                      form.supplier
                    }
                    onChange={(event) =>
                      handleFormChange(
                        "supplier",
                        event.target.value
                      )
                    }
                    placeholder="Supplier name"
                  />
                </FormField>

                <FormField label="Batch / Lot">
                  <input
                    value={form.batch}
                    onChange={(event) =>
                      handleFormChange(
                        "batch",
                        event.target.value
                      )
                    }
                    placeholder="Batch number"
                  />
                </FormField>

                <FormField label="Storage Location">
                  <input
                    value={
                      form.location
                    }
                    onChange={(event) =>
                      handleFormChange(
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
                      handleFormChange(
                        "rate",
                        event.target.value
                      )
                    }
                    placeholder="₹ / unit"
                  />
                </FormField>
              </div>
            </div>

            <div className="raw-material-modal-footer">
              <button
                type="button"
                className="raw-material-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="raw-material-save-button"
                onClick={
                  handleSaveMaterial
                }
              >
                <CheckCircle2 size={16} />
                Add Material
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
      className={`raw-material-summary-card ${type}`}
    >
      <div className="raw-material-summary-icon">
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

function MaterialRow({
  item,
  onView,
}) {
  const available = Math.max(
    item.stock - item.reserved,
    0
  );

  const isLow =
    item.stock < item.minimum;

  return (
    <tr>
      <td>
        <div className="raw-material-name">
          <strong>
            {item.name}
          </strong>
          <span>{item.code}</span>
        </div>
      </td>

      <td>{item.category}</td>

      <td>
        <strong>
          {item.stock.toLocaleString(
            "en-IN"
          )}{" "}
          {item.unit}
        </strong>
      </td>

      <td>
        {item.reserved.toLocaleString(
          "en-IN"
        )}{" "}
        {item.unit}
      </td>

      <td>
        {available.toLocaleString(
          "en-IN"
        )}{" "}
        {item.unit}
      </td>

      <td>
        {item.minimum} {item.unit}
      </td>

      <td>
        {item.reorderLevel}{" "}
        {item.unit}
      </td>

      <td>{item.supplier}</td>
      <td>{item.batch}</td>
      <td>{item.location}</td>
      <td>{item.lastReceived}</td>
      <td>{item.lastIssued}</td>

      <td>
        ₹{item.rate.toLocaleString(
          "en-IN"
        )}
      </td>

      <td>
        ₹{(
          item.stock * item.rate
        ).toLocaleString("en-IN")}
      </td>

      <td>
        <span
          className={`raw-material-status ${
            isLow
              ? "low"
              : "healthy"
          }`}
        >
          {isLow
            ? "Low Stock"
            : "Healthy"}
        </span>
      </td>

      <td>
        <button
          type="button"
          className="raw-material-view-button"
          onClick={onView}
        >
          <Eye size={14} />
          View
        </button>
      </td>
    </tr>
  );
}

function FormField({
  label,
  children,
}) {
  return (
    <label className="raw-material-form-field">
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
    <div className="raw-material-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default RawMaterialStockPage;