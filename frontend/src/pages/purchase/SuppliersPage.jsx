import {
  useMemo,
  useState,
} from "react";

import {
  Building2,
  CheckCircle2,
  Eye,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  UserRound,
  X,
} from "lucide-react";

import "../../styles/purchase/SuppliersPage.css";

const initialSuppliers = [
  {
    id: "SUP-001",
    companyName: "Reliance Polymers",
    contactPerson: "Rakesh Mehta",
    mobile: "+91 98765 43210",
    email: "rakesh@reliancepolymers.com",
    gstin: "24ABCDE1234F1Z5",
    city: "Ahmedabad",
    state: "Gujarat",
    materials:
      "PP Granules, Masterbatch",
    paymentTerms: "30 Days",
    creditDays: 30,
    totalPurchases: 825000,
    outstanding: 0,
    lastPurchase: "18 Aug 2026",
    status: "Active",
  },
  {
    id: "SUP-002",
    companyName:
      "Gujarat Polymer Traders",
    contactPerson: "Harsh Patel",
    mobile: "+91 98250 11880",
    email: "harsh@gpt.co.in",
    gstin: "24AAFCG7782K1Z8",
    city: "Vadodara",
    state: "Gujarat",
    materials: "HDPE Granules",
    paymentTerms: "45 Days",
    creditDays: 45,
    totalPurchases: 615000,
    outstanding: 201780,
    lastPurchase: "17 Aug 2026",
    status: "Active",
  },
  {
    id: "SUP-003",
    companyName:
      "Prime Engineering Plastics",
    contactPerson: "Kunal Shah",
    mobile: "+91 99090 77440",
    email: "kunal@primeplastics.in",
    gstin: "24AABCP2254N1Z2",
    city: "Rajkot",
    state: "Gujarat",
    materials:
      "Nylon Granules, UHMW Material",
    paymentTerms: "30 Days",
    creditDays: 30,
    totalPurchases: 456000,
    outstanding: 175230,
    lastPurchase: "18 Aug 2026",
    status: "Active",
  },
  {
    id: "SUP-004",
    companyName:
      "Industrial Polymer Supply",
    contactPerson: "Mahesh Joshi",
    mobile: "+91 98980 24010",
    email: "mahesh@ipsupply.in",
    gstin: "27AADCI8912L1Z1",
    city: "Mumbai",
    state: "Maharashtra",
    materials:
      "Masterbatch, Additives",
    paymentTerms: "15 Days",
    creditDays: 15,
    totalPurchases: 325000,
    outstanding: 54000,
    lastPurchase: "16 Aug 2026",
    status: "Active",
  },
];

const emptySupplierForm = {
  companyName: "",
  contactPerson: "",
  mobile: "",
  email: "",
  gstin: "",
  city: "",
  state: "",
  materials: "",
  paymentTerms: "30 Days",
  creditDays: "30",
  status: "Active",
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

function SuppliersPage() {
  const [suppliers, setSuppliers] =
    useState(initialSuppliers);

  const [search, setSearch] =
    useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    supplierModalOpen,
    setSupplierModalOpen,
  ] = useState(false);

  const [
    selectedSupplier,
    setSelectedSupplier,
  ] = useState(null);

  const [form, setForm] =
    useState(emptySupplierForm);

  const summary = useMemo(() => {
    const totalSuppliers =
      suppliers.length;

    const activeSuppliers =
      suppliers.filter(
        (supplier) =>
          supplier.status === "Active"
      ).length;

    const totalPurchases =
      suppliers.reduce(
        (total, supplier) =>
          total +
          supplier.totalPurchases,
        0
      );

    const outstanding =
      suppliers.reduce(
        (total, supplier) =>
          total +
          supplier.outstanding,
        0
      );

    return {
      totalSuppliers,
      activeSuppliers,
      totalPurchases,
      outstanding,
    };
  }, [suppliers]);

  const filteredSuppliers =
    useMemo(() => {
      const query =
        search.trim().toLowerCase();

      return suppliers.filter(
        (supplier) => {
          const matchesSearch =
            !query ||
            [
              supplier.id,
              supplier.companyName,
              supplier.contactPerson,
              supplier.mobile,
              supplier.email,
              supplier.gstin,
              supplier.city,
              supplier.state,
              supplier.materials,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter === "All" ||
            supplier.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      suppliers,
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

  const closeSupplierModal = () => {
    setSupplierModalOpen(false);
    setForm(emptySupplierForm);
  };

  const handleAddSupplier = () => {
    if (!form.companyName.trim()) {
      alert(
        "Please enter supplier company name."
      );
      return;
    }

    if (!form.contactPerson.trim()) {
      alert(
        "Please enter contact person."
      );
      return;
    }

    if (!form.mobile.trim()) {
      alert(
        "Please enter mobile number."
      );
      return;
    }

    if (!form.materials.trim()) {
      alert(
        "Please enter material supplied."
      );
      return;
    }

    const nextNumber =
      suppliers.length + 1;

    const newSupplier = {
      id: `SUP-${String(
        nextNumber
      ).padStart(3, "0")}`,
      companyName:
        form.companyName.trim(),
      contactPerson:
        form.contactPerson.trim(),
      mobile: form.mobile.trim(),
      email:
        form.email.trim() || "-",
      gstin:
        form.gstin.trim() || "-",
      city:
        form.city.trim() || "-",
      state:
        form.state.trim() || "-",
      materials:
        form.materials.trim(),
      paymentTerms:
        form.paymentTerms,
      creditDays:
        Number(
          form.creditDays
        ) || 0,
      totalPurchases: 0,
      outstanding: 0,
      lastPurchase: "-",
      status: form.status,
    };

    setSuppliers((current) => [
      newSupplier,
      ...current,
    ]);

    closeSupplierModal();
  };

  return (
    <div className="suppliers-page">
      <section className="suppliers-header">
        <div>
          <p className="suppliers-eyebrow">
            Purchase Management
          </p>

          <h1>Suppliers</h1>

          <p>
            Manage supplier companies,
            materials supplied, commercial
            terms, purchase history and
            outstanding payables.
          </p>
        </div>

        <button
          type="button"
          className="suppliers-primary-button"
          onClick={() =>
            setSupplierModalOpen(true)
          }
        >
          <Plus size={16} />
          Add Supplier
        </button>
      </section>

      <section className="suppliers-summary-grid">
        <SummaryCard
          icon={
            <Building2 size={20} />
          }
          label="Total Suppliers"
          value={
            summary.totalSuppliers
          }
          detail="Supplier master records"
          type="total"
        />

        <SummaryCard
          icon={
            <CheckCircle2
              size={20}
            />
          }
          label="Active Suppliers"
          value={
            summary.activeSuppliers
          }
          detail="Currently active suppliers"
          type="active"
        />

        <SummaryCard
          icon={
            <IndianRupee
              size={20}
            />
          }
          label="Total Purchases"
          value={formatCurrency(
            summary.totalPurchases
          )}
          detail="Cumulative supplier purchases"
          type="purchase"
        />

        <SummaryCard
          icon={
            <IndianRupee
              size={20}
            />
          }
          label="Outstanding Payable"
          value={formatCurrency(
            summary.outstanding
          )}
          detail="Pending supplier payments"
          type="outstanding"
        />
      </section>

      <section className="suppliers-panel">
        <div className="suppliers-panel-header">
          <div>
            <h2>
              Supplier Register
            </h2>

            <p>
              Supplier contact,
              commercial and purchase
              information.
            </p>
          </div>

          <span>
            {filteredSuppliers.length}{" "}
            Suppliers
          </span>
        </div>

        <div className="suppliers-toolbar">
          <div className="suppliers-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search supplier, GSTIN, contact, city or material..."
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

            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>
        </div>

        <div className="suppliers-table-wrapper">
          <table className="suppliers-table">
            <thead>
              <tr>
                <th>Supplier Code</th>
                <th>Company</th>
                <th>Contact Person</th>
                <th>Mobile</th>
                <th>GSTIN</th>
                <th>Location</th>
                <th>Materials Supplied</th>
                <th>Payment Terms</th>
                <th>Credit Days</th>
                <th>Total Purchases</th>
                <th>Outstanding</th>
                <th>Last Purchase</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredSuppliers.map(
                (supplier) => (
                  <tr key={supplier.id}>
                    <td>
                      <strong>
                        {supplier.id}
                      </strong>
                    </td>

                    <td>
                      <strong>
                        {
                          supplier.companyName
                        }
                      </strong>
                    </td>

                    <td>
                      {
                        supplier.contactPerson
                      }
                    </td>

                    <td>
                      {supplier.mobile}
                    </td>

                    <td>
                      {supplier.gstin}
                    </td>

                    <td>
                      {supplier.city}
                      {supplier.state !==
                        "-" &&
                        `, ${supplier.state}`}
                    </td>

                    <td>
                      {supplier.materials}
                    </td>

                    <td>
                      {
                        supplier.paymentTerms
                      }
                    </td>

                    <td>
                      {
                        supplier.creditDays
                      }{" "}
                      Days
                    </td>

                    <td>
                      {formatCurrency(
                        supplier.totalPurchases
                      )}
                    </td>

                    <td
                      className={
                        supplier.outstanding >
                        0
                          ? "suppliers-outstanding"
                          : ""
                      }
                    >
                      {formatCurrency(
                        supplier.outstanding
                      )}
                    </td>

                    <td>
                      {
                        supplier.lastPurchase
                      }
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          supplier.status
                        }
                      />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="suppliers-view-button"
                        onClick={() =>
                          setSelectedSupplier(
                            supplier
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
          ADD SUPPLIER
          ======================================== */}

      {supplierModalOpen && (
        <div
          className="suppliers-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeSupplierModal();
            }
          }}
        >
          <div className="suppliers-modal">
            <div className="suppliers-modal-header">
              <div>
                <p>
                  SUPPLIER MASTER
                </p>

                <h2>
                  Add Supplier
                </h2>

                <span>
                  Create a new supplier
                  record for purchase
                  management.
                </span>
              </div>

              <button
                type="button"
                onClick={
                  closeSupplierModal
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="suppliers-modal-body">
              <div className="suppliers-form-grid">
                <FormField label="Company Name *">
                  <input
                    type="text"
                    value={
                      form.companyName
                    }
                    onChange={(event) =>
                      updateForm(
                        "companyName",
                        event.target.value
                      )
                    }
                    placeholder="Supplier company"
                  />
                </FormField>

                <FormField label="Contact Person *">
                  <input
                    type="text"
                    value={
                      form.contactPerson
                    }
                    onChange={(event) =>
                      updateForm(
                        "contactPerson",
                        event.target.value
                      )
                    }
                    placeholder="Contact person"
                  />
                </FormField>

                <FormField label="Mobile *">
                  <input
                    type="text"
                    value={
                      form.mobile
                    }
                    onChange={(event) =>
                      updateForm(
                        "mobile",
                        event.target.value
                      )
                    }
                    placeholder="+91"
                  />
                </FormField>

                <FormField label="Email">
                  <input
                    type="email"
                    value={
                      form.email
                    }
                    onChange={(event) =>
                      updateForm(
                        "email",
                        event.target.value
                      )
                    }
                    placeholder="supplier@email.com"
                  />
                </FormField>

                <FormField label="GSTIN">
                  <input
                    type="text"
                    value={
                      form.gstin
                    }
                    onChange={(event) =>
                      updateForm(
                        "gstin",
                        event.target.value
                      )
                    }
                    placeholder="GST number"
                  />
                </FormField>

                <FormField label="City">
                  <input
                    type="text"
                    value={
                      form.city
                    }
                    onChange={(event) =>
                      updateForm(
                        "city",
                        event.target.value
                      )
                    }
                    placeholder="City"
                  />
                </FormField>

                <FormField label="State">
                  <input
                    type="text"
                    value={
                      form.state
                    }
                    onChange={(event) =>
                      updateForm(
                        "state",
                        event.target.value
                      )
                    }
                    placeholder="State"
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

                <FormField label="Credit Days">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.creditDays
                    }
                    onChange={(event) =>
                      updateForm(
                        "creditDays",
                        event.target.value
                      )
                    }
                    placeholder="30"
                  />
                </FormField>

                <FormField label="Status">
                  <select
                    value={
                      form.status
                    }
                    onChange={(event) =>
                      updateForm(
                        "status",
                        event.target.value
                      )
                    }
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>
                  </select>
                </FormField>

                <FormField
                  label="Materials Supplied *"
                  full
                >
                  <textarea
                    value={
                      form.materials
                    }
                    onChange={(event) =>
                      updateForm(
                        "materials",
                        event.target.value
                      )
                    }
                    placeholder="Example: PP Granules, HDPE Granules, Masterbatch..."
                  />
                </FormField>
              </div>
            </div>

            <div className="suppliers-modal-footer">
              <button
                type="button"
                className="suppliers-cancel-button"
                onClick={
                  closeSupplierModal
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="suppliers-save-button"
                onClick={
                  handleAddSupplier
                }
              >
                <Plus size={15} />
                Add Supplier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          SUPPLIER DETAILS
          ======================================== */}

      {selectedSupplier && (
        <div
          className="suppliers-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedSupplier(
                null
              );
            }
          }}
        >
          <div className="suppliers-modal">
            <div className="suppliers-modal-header">
              <div>
                <p>
                  SUPPLIER DETAILS
                </p>

                <h2>
                  {
                    selectedSupplier.companyName
                  }
                </h2>

                <span>
                  {
                    selectedSupplier.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedSupplier(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="suppliers-modal-body">
              <div className="suppliers-profile-card">
                <div className="suppliers-profile-icon">
                  <Building2
                    size={24}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedSupplier.companyName
                    }
                  </h3>

                  <p>
                    {
                      selectedSupplier.materials
                    }
                  </p>
                </div>
              </div>

              <div className="suppliers-contact-grid">
                <ContactInfo
                  icon={
                    <UserRound
                      size={16}
                    />
                  }
                  label="Contact Person"
                  value={
                    selectedSupplier.contactPerson
                  }
                />

                <ContactInfo
                  icon={
                    <Phone size={16} />
                  }
                  label="Mobile"
                  value={
                    selectedSupplier.mobile
                  }
                />

                <ContactInfo
                  icon={
                    <Mail size={16} />
                  }
                  label="Email"
                  value={
                    selectedSupplier.email
                  }
                />

                <ContactInfo
                  icon={
                    <MapPin size={16} />
                  }
                  label="Location"
                  value={`${selectedSupplier.city}, ${selectedSupplier.state}`}
                />
              </div>

              <div className="suppliers-detail-grid">
                <Detail
                  label="GSTIN"
                  value={
                    selectedSupplier.gstin
                  }
                />

                <Detail
                  label="Payment Terms"
                  value={
                    selectedSupplier.paymentTerms
                  }
                />

                <Detail
                  label="Credit Days"
                  value={`${selectedSupplier.creditDays} Days`}
                />

                <Detail
                  label="Status"
                  value={
                    selectedSupplier.status
                  }
                />

                <Detail
                  label="Total Purchases"
                  value={formatCurrency(
                    selectedSupplier.totalPurchases
                  )}
                />

                <Detail
                  label="Outstanding Payable"
                  value={formatCurrency(
                    selectedSupplier.outstanding
                  )}
                />

                <Detail
                  label="Last Purchase"
                  value={
                    selectedSupplier.lastPurchase
                  }
                />

                <Detail
                  label="Materials Supplied"
                  value={
                    selectedSupplier.materials
                  }
                />
              </div>
            </div>

            <div className="suppliers-modal-footer">
              <button
                type="button"
                className="suppliers-cancel-button"
                onClick={() =>
                  setSelectedSupplier(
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
      className={`suppliers-summary-card ${type}`}
    >
      <div className="suppliers-summary-icon">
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
  return (
    <span
      className={`suppliers-status ${value.toLowerCase()}`}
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
      className={`suppliers-form-field ${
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
}) {
  return (
    <div className="suppliers-detail">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ContactInfo({
  icon,
  label,
  value,
}) {
  return (
    <div className="suppliers-contact-item">
      <div className="suppliers-contact-icon">
        {icon}
      </div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

export default SuppliersPage;