import { useMemo, useState } from "react";

import {
  AlertTriangle,
  ArrowUpFromLine,
  Boxes,
  CheckCircle2,
  Clock3,
  Factory,
  Plus,
  Search,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/inventory/stockIssueConsumption.css";

const inventoryItems = [
  {
    id: "RM-001",
    item: "Polypropylene H110MA",
    batch: "PP-B190826",
    available: 4280,
    unit: "KG",
    location: "RM-A01",
  },
  {
    id: "RM-002",
    item: "HDPE Extrusion Grade",
    batch: "HD-B180826",
    available: 2860,
    unit: "KG",
    location: "RM-A02",
  },
  {
    id: "RM-003",
    item: "Nylon 6 Natural",
    batch: "NY-B170826",
    available: 620,
    unit: "KG",
    location: "RM-B01",
  },
  {
    id: "RM-004",
    item: "PTFE Natural Resin",
    batch: "PT-B180826",
    available: 940,
    unit: "KG",
    location: "RM-B02",
  },
  {
    id: "RM-005",
    item: "Black Masterbatch",
    batch: "MB-B180826",
    available: 185,
    unit: "KG",
    location: "RM-C01",
  },
];

const initialIssues = [
  {
    id: "ISS-2026-0819-001",
    issueType: "Production",
    item: "Polypropylene H110MA",
    batch: "PP-B190826",
    quantity: 320,
    unit: "KG",
    reference: "PROD-2026-207",
    machine: "EX-04",
    issuedTo: "Ramesh Patel",
    issueDate: "19 Aug 2026",
    location: "RM-A01",
    status: "Issued",
  },
  {
    id: "ISS-2026-0819-002",
    issueType: "Production",
    item: "HDPE Extrusion Grade",
    batch: "HD-B180826",
    quantity: 410,
    unit: "KG",
    reference: "PROD-2026-205",
    machine: "EX-07",
    issuedTo: "Mahesh Solanki",
    issueDate: "19 Aug 2026",
    location: "RM-A02",
    status: "Issued",
  },
  {
    id: "ISS-2026-0818-003",
    issueType: "Production",
    item: "Black Masterbatch",
    batch: "MB-B180826",
    quantity: 22,
    unit: "KG",
    reference: "PROD-2026-201",
    machine: "EX-11",
    issuedTo: "Ketan Parmar",
    issueDate: "18 Aug 2026",
    location: "RM-C01",
    status: "Issued",
  },
  {
    id: "ISS-2026-0818-004",
    issueType: "Department",
    item: "Nylon 6 Natural",
    batch: "NY-B170826",
    quantity: 35,
    unit: "KG",
    reference: "MAINT-2026-041",
    machine: "Maintenance",
    issuedTo: "Maintenance Team",
    issueDate: "18 Aug 2026",
    location: "RM-B01",
    status: "Issued",
  },
];

const emptyForm = {
  issueType: "Production",
  itemId: "",
  item: "",
  batch: "",
  available: "",
  quantity: "",
  unit: "KG",
  reference: "",
  machine: "",
  issuedTo: "",
  issueDate: new Date()
    .toISOString()
    .split("T")[0],
  location: "",
  remarks: "",
};

function StockIssueConsumptionPage() {
  const [issues, setIssues] =
    useState(initialIssues);

  const [search, setSearch] =
    useState("");

  const [typeFilter, setTypeFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const totalIssued = issues.reduce(
      (total, issue) =>
        total + issue.quantity,
      0
    );

    const productionIssues =
      issues.filter(
        (issue) =>
          issue.issueType === "Production"
      ).length;

    const departmentIssues =
      issues.filter(
        (issue) =>
          issue.issueType === "Department"
      ).length;

    const uniqueItems =
      new Set(
        issues.map(
          (issue) => issue.item
        )
      ).size;

    return {
      totalIssued,
      productionIssues,
      departmentIssues,
      uniqueItems,
    };
  }, [issues]);

  const filteredIssues = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return issues.filter((issue) => {
      const matchesSearch =
        !query ||
        [
          issue.id,
          issue.item,
          issue.batch,
          issue.reference,
          issue.machine,
          issue.issuedTo,
          issue.location,
        ].some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        );

      const matchesType =
        typeFilter === "All" ||
        issue.issueType ===
          typeFilter;

      return (
        matchesSearch && matchesType
      );
    });
  }, [issues, search, typeFilter]);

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

    setForm((current) => ({
      ...current,
      itemId:
        selectedItem?.id || "",
      item:
        selectedItem?.item || "",
      batch:
        selectedItem?.batch || "",
      available:
        selectedItem?.available ?? "",
      unit:
        selectedItem?.unit || "KG",
      location:
        selectedItem?.location || "",
    }));
  };

  const handleCreateIssue = () => {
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
        "Please enter a valid issue quantity."
      );
      return;
    }

    if (quantity > available) {
      alert(
        "Issue quantity cannot be greater than available stock."
      );
      return;
    }

    if (!form.issuedTo.trim()) {
      alert(
        "Please enter who the stock is being issued to."
      );
      return;
    }

    const newIssue = {
      id: `ISS-${Date.now()}`,
      issueType:
        form.issueType,
      item: form.item,
      batch: form.batch,
      quantity,
      unit: form.unit,
      reference:
        form.reference.trim(),
      machine:
        form.machine.trim(),
      issuedTo:
        form.issuedTo.trim(),
      issueDate: new Date(
        form.issueDate
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      location:
        form.location,
      remarks:
        form.remarks.trim(),
      status: "Issued",
    };

    setIssues((current) => [
      newIssue,
      ...current,
    ]);

    setForm(emptyForm);
    setModalOpen(false);
  };

  return (
    <div className="stock-issue-page">
      <section className="stock-issue-header">
        <div>
          <p className="stock-issue-eyebrow">
            Inventory
          </p>

          <h1>
            Stock Issue / Consumption
          </h1>

          <p>
            Record raw material and stock
            issued to production,
            departments, machines and other
            internal requirements.
          </p>
        </div>

        <button
          type="button"
          className="stock-issue-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Create Stock Issue
        </button>
      </section>

      <section className="stock-issue-summary-grid">
        <SummaryCard
          icon={
            <ArrowUpFromLine
              size={20}
            />
          }
          label="Total Issued"
          value={`${summary.totalIssued.toLocaleString(
            "en-IN"
          )} KG`}
          detail="Recorded stock consumption"
          type="issued"
        />

        <SummaryCard
          icon={<Factory size={20} />}
          label="Production Issues"
          value={
            summary.productionIssues
          }
          detail="Issued to manufacturing"
          type="production"
        />

        <SummaryCard
          icon={<Warehouse size={20} />}
          label="Department Issues"
          value={
            summary.departmentIssues
          }
          detail="Internal consumption"
          type="department"
        />

        <SummaryCard
          icon={<Boxes size={20} />}
          label="Materials Used"
          value={summary.uniqueItems}
          detail="Unique materials issued"
          type="materials"
        />
      </section>

      <section className="stock-issue-card">
        <div className="stock-issue-card-header">
          <div>
            <h2>
              Recent Stock Issues
            </h2>

            <p>
              Latest inventory consumption
              and material issue records.
            </p>
          </div>

          <Clock3 size={18} />
        </div>

        <div className="stock-issue-toolbar">
          <div className="stock-issue-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search issue, material, batch, machine or reference..."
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
              All Issue Types
            </option>

            <option value="Production">
              Production
            </option>

            <option value="Department">
              Department
            </option>

            <option value="Order">
              Order
            </option>

            <option value="Other">
              Other
            </option>
          </select>
        </div>

        <div className="stock-issue-table-wrapper">
          <table className="stock-issue-table">
            <thead>
              <tr>
                <th>Issue No.</th>
                <th>Issue Type</th>
                <th>Material / Item</th>
                <th>Batch / Lot</th>
                <th>Quantity</th>
                <th>Reference</th>
                <th>Machine / Department</th>
                <th>Issued To</th>
                <th>Issue Date</th>
                <th>Location</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredIssues.map(
                (issue) => (
                  <tr key={issue.id}>
                    <td>
                      <strong>
                        {issue.id}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`stock-issue-type ${issue.issueType
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {issue.issueType}
                      </span>
                    </td>

                    <td>
                      {issue.item}
                    </td>

                    <td>
                      {issue.batch ||
                        "-"}
                    </td>

                    <td>
                      <strong>
                        {issue.quantity.toLocaleString(
                          "en-IN"
                        )}{" "}
                        {issue.unit}
                      </strong>
                    </td>

                    <td>
                      {issue.reference ||
                        "-"}
                    </td>

                    <td>
                      {issue.machine ||
                        "-"}
                    </td>

                    <td>
                      {issue.issuedTo}
                    </td>

                    <td>
                      {issue.issueDate}
                    </td>

                    <td>
                      {issue.location}
                    </td>

                    <td>
                      <span className="stock-issue-status">
                        <CheckCircle2
                          size={12}
                        />
                        {issue.status}
                      </span>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="stock-issue-note">
        <AlertTriangle size={17} />

        <p>
          Later, when Production and Inventory
          are connected to the backend,
          posting a production issue will
          automatically reduce the relevant
          raw-material stock and create a
          permanent inventory transaction.
        </p>
      </section>

      {modalOpen && (
        <div
          className="stock-issue-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="stock-issue-modal">
            <div className="stock-issue-modal-header">
              <div>
                <p>
                  INVENTORY TRANSACTION
                </p>

                <h2>
                  Create Stock Issue
                </h2>

                <span>
                  Record material leaving
                  inventory.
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

            <div className="stock-issue-modal-body">
              <div className="stock-issue-form-grid">
                <FormField label="Issue Type *">
                  <select
                    value={
                      form.issueType
                    }
                    onChange={(event) =>
                      updateForm(
                        "issueType",
                        event.target.value
                      )
                    }
                  >
                    <option value="Production">
                      Production
                    </option>

                    <option value="Department">
                      Department
                    </option>

                    <option value="Order">
                      Order
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </FormField>

                <FormField label="Material / Item *">
                  <select
                    value={form.itemId}
                    onChange={(event) =>
                      handleItemSelection(
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Select material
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
                      form.available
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

                <FormField label="Issue Quantity *">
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

                <FormField label="Production / Order Reference">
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
                    placeholder="Example: PROD-2026-207"
                  />
                </FormField>

                <FormField label="Machine / Department">
                  <input
                    type="text"
                    value={
                      form.machine
                    }
                    onChange={(event) =>
                      updateForm(
                        "machine",
                        event.target.value
                      )
                    }
                    placeholder="Example: EX-04"
                  />
                </FormField>

                <FormField label="Issued To *">
                  <input
                    type="text"
                    value={
                      form.issuedTo
                    }
                    onChange={(event) =>
                      updateForm(
                        "issuedTo",
                        event.target.value
                      )
                    }
                    placeholder="Operator / department"
                  />
                </FormField>

                <FormField label="Issue Date">
                  <input
                    type="date"
                    value={
                      form.issueDate
                    }
                    onChange={(event) =>
                      updateForm(
                        "issueDate",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField label="Storage Location">
                  <input
                    type="text"
                    value={
                      form.location
                    }
                    readOnly
                    placeholder="Auto-filled"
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
                    placeholder="Reason for issue, production requirement, special notes..."
                  />
                </FormField>
              </div>
            </div>

            <div className="stock-issue-modal-footer">
              <button
                type="button"
                className="stock-issue-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="stock-issue-save-button"
                onClick={
                  handleCreateIssue
                }
              >
                <CheckCircle2 size={16} />
                Post Stock Issue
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
      className={`stock-issue-summary-card ${type}`}
    >
      <div className="stock-issue-summary-icon">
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
      className={`stock-issue-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

export default StockIssueConsumptionPage;