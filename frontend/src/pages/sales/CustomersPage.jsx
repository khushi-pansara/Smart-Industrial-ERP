import { useMemo, useState } from "react";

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
  Users,
  X,
} from "lucide-react";

import "../../styles/sales/CustomersPage.css";

const initialCustomers = [
  {
    id: "CUS-001",
    company: "Apex Engineering",
    contactPerson: "Rohit Shah",
    phone: "+91 98765 10234",
    email: "rohit@apexengineering.in",
    gstin: "24AAECA1234K1Z5",
    city: "Ahmedabad",
    state: "Gujarat",
    creditLimit: 500000,
    outstanding: 124500,
    totalSales: 1845600,
    lastOrder: "18 Aug 2026",
    status: "Active",
  },
  {
    id: "CUS-002",
    company: "Shree Industries",
    contactPerson: "Nirav Patel",
    phone: "+91 98251 44321",
    email: "nirav@shreeindustries.in",
    gstin: "24AACCS8745P1Z8",
    city: "Vadodara",
    state: "Gujarat",
    creditLimit: 350000,
    outstanding: 86750,
    totalSales: 1268400,
    lastOrder: "18 Aug 2026",
    status: "Active",
  },
  {
    id: "CUS-003",
    company: "Prime Polymers",
    contactPerson: "Mehul Desai",
    phone: "+91 99090 22118",
    email: "mehul@primepolymers.in",
    gstin: "24AAPFP9123L1ZA",
    city: "Rajkot",
    state: "Gujarat",
    creditLimit: 750000,
    outstanding: 218000,
    totalSales: 2484200,
    lastOrder: "17 Aug 2026",
    status: "Active",
  },
  {
    id: "CUS-004",
    company: "Western Engineering",
    contactPerson: "Jignesh Mehta",
    phone: "+91 98980 11762",
    email: "jignesh@westerneng.in",
    gstin: "27AAACW2214R1ZT",
    city: "Mumbai",
    state: "Maharashtra",
    creditLimit: 300000,
    outstanding: 0,
    totalSales: 974600,
    lastOrder: "16 Aug 2026",
    status: "Active",
  },
  {
    id: "CUS-005",
    company: "Shakti Plastics",
    contactPerson: "Amit Trivedi",
    phone: "+91 98240 77884",
    email: "amit@shaktiplastics.in",
    gstin: "24ABQFS7712C1ZX",
    city: "Surat",
    state: "Gujarat",
    creditLimit: 400000,
    outstanding: 156400,
    totalSales: 1125800,
    lastOrder: "15 Aug 2026",
    status: "Credit Hold",
  },
];

const emptyForm = {
  company: "",
  contactPerson: "",
  phone: "",
  email: "",
  gstin: "",
  city: "",
  state: "Gujarat",
  creditLimit: "",
  status: "Active",
};

function CustomersPage() {
  const [customers, setCustomers] =
    useState(initialCustomers);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedCustomer, setSelectedCustomer] =
    useState(null);

  const [form, setForm] =
    useState(emptyForm);

  const summary = useMemo(() => {
    const active = customers.filter(
      (customer) =>
        customer.status === "Active"
    ).length;

    const creditHold = customers.filter(
      (customer) =>
        customer.status === "Credit Hold"
    ).length;

    const totalOutstanding =
      customers.reduce(
        (total, customer) =>
          total + customer.outstanding,
        0
      );

    const totalSales =
      customers.reduce(
        (total, customer) =>
          total + customer.totalSales,
        0
      );

    return {
      total: customers.length,
      active,
      creditHold,
      totalOutstanding,
      totalSales,
    };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return customers.filter(
      (customer) => {
        const matchesSearch =
          !query ||
          [
            customer.id,
            customer.company,
            customer.contactPerson,
            customer.phone,
            customer.email,
            customer.gstin,
            customer.city,
            customer.state,
          ].some((value) =>
            String(value)
              .toLowerCase()
              .includes(query)
          );

        const matchesStatus =
          statusFilter === "All" ||
          customer.status ===
            statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );
      }
    );
  }, [
    customers,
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

  const handleCreateCustomer = () => {
    if (!form.company.trim()) {
      alert(
        "Please enter company name."
      );
      return;
    }

    if (!form.contactPerson.trim()) {
      alert(
        "Please enter contact person."
      );
      return;
    }

    if (!form.phone.trim()) {
      alert(
        "Please enter phone number."
      );
      return;
    }

    const newCustomer = {
      id: `CUS-${Date.now()}`,
      company: form.company.trim(),
      contactPerson:
        form.contactPerson.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      gstin: form.gstin.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      creditLimit:
        Number(
          form.creditLimit
        ) || 0,
      outstanding: 0,
      totalSales: 0,
      lastOrder: "-",
      status: form.status,
    };

    setCustomers((current) => [
      newCustomer,
      ...current,
    ]);

    setForm(emptyForm);
    setModalOpen(false);
  };

  return (
    <div className="customers-page">
      <section className="customers-header">
        <div>
          <p className="customers-eyebrow">
            Sales Management
          </p>

          <h1>Customers</h1>

          <p>
            Manage customer accounts,
            contacts, credit limits,
            outstanding balances and
            sales activity.
          </p>
        </div>

        <button
          type="button"
          className="customers-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Add Customer
        </button>
      </section>

      <section className="customers-summary-grid">
        <SummaryCard
          icon={<Users size={20} />}
          label="Total Customers"
          value={summary.total}
          detail="Customer master records"
          type="total"
        />

        <SummaryCard
          icon={
            <CheckCircle2 size={20} />
          }
          label="Active Customers"
          value={summary.active}
          detail="Currently active"
          type="active"
        />

        <SummaryCard
          icon={<Building2 size={20} />}
          label="Credit Hold"
          value={summary.creditHold}
          detail="Accounts requiring review"
          type="hold"
        />

        <SummaryCard
          icon={
            <IndianRupee size={20} />
          }
          label="Outstanding"
          value={`₹${summary.totalOutstanding.toLocaleString(
            "en-IN"
          )}`}
          detail="Customer receivables"
          type="outstanding"
        />

        <SummaryCard
          icon={
            <IndianRupee size={20} />
          }
          label="Lifetime Sales"
          value={`₹${summary.totalSales.toLocaleString(
            "en-IN"
          )}`}
          detail="Combined customer sales"
          type="sales"
        />
      </section>

      <section className="customers-panel">
        <div className="customers-panel-header">
          <div>
            <h2>
              Customer Directory
            </h2>

            <p>
              Sales customer master and
              account information.
            </p>
          </div>

          <span>
            {filteredCustomers.length}{" "}
            Customers
          </span>
        </div>

        <div className="customers-toolbar">
          <div className="customers-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search company, customer code, contact, city or GSTIN..."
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
              All Customers
            </option>

            <option value="Active">
              Active
            </option>

            <option value="Credit Hold">
              Credit Hold
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>
        </div>

        <div className="customers-table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact Person</th>
                <th>Phone</th>
                <th>Email</th>
                <th>GSTIN</th>
                <th>Location</th>
                <th>Credit Limit</th>
                <th>Outstanding</th>
                <th>Total Sales</th>
                <th>Last Order</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map(
                (customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-company-cell">
                        <div className="customer-company-icon">
                          <Building2
                            size={15}
                          />
                        </div>

                        <div>
                          <strong>
                            {
                              customer.company
                            }
                          </strong>

                          <span>
                            {customer.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="customer-contact-cell">
                        <UserRound
                          size={13}
                        />

                        {
                          customer.contactPerson
                        }
                      </div>
                    </td>

                    <td>
                      <div className="customer-contact-cell">
                        <Phone size={13} />
                        {customer.phone}
                      </div>
                    </td>

                    <td>
                      <div className="customer-contact-cell">
                        <Mail size={13} />
                        {customer.email}
                      </div>
                    </td>

                    <td>
                      {customer.gstin}
                    </td>

                    <td>
                      <div className="customer-contact-cell">
                        <MapPin
                          size={13}
                        />

                        {customer.city},{" "}
                        {customer.state}
                      </div>
                    </td>

                    <td>
                      ₹
                      {customer.creditLimit.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      <strong
                        className={
                          customer.outstanding >
                          0
                            ? "customer-outstanding"
                            : ""
                        }
                      >
                        ₹
                        {customer.outstanding.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </td>

                    <td>
                      ₹
                      {customer.totalSales.toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      {customer.lastOrder}
                    </td>

                    <td>
                      <span
                        className={`customer-status ${customer.status
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="customer-view-button"
                        onClick={() =>
                          setSelectedCustomer(
                            customer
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
          className="customers-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="customers-modal">
            <div className="customers-modal-header">
              <div>
                <p>
                  CUSTOMER MASTER
                </p>

                <h2>Add Customer</h2>

                <span>
                  Create a new sales
                  customer account.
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

            <div className="customers-modal-body">
              <div className="customers-form-grid">
                <FormField label="Company Name *">
                  <input
                    type="text"
                    value={
                      form.company
                    }
                    onChange={(event) =>
                      updateForm(
                        "company",
                        event.target.value
                      )
                    }
                    placeholder="Customer company"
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
                    placeholder="Primary contact"
                  />
                </FormField>

                <FormField label="Phone *">
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(event) =>
                      updateForm(
                        "phone",
                        event.target.value
                      )
                    }
                    placeholder="+91..."
                  />
                </FormField>

                <FormField label="Email">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      updateForm(
                        "email",
                        event.target.value
                      )
                    }
                    placeholder="customer@email.com"
                  />
                </FormField>

                <FormField label="GSTIN">
                  <input
                    type="text"
                    value={form.gstin}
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
                    value={form.city}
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
                    value={form.state}
                    onChange={(event) =>
                      updateForm(
                        "state",
                        event.target.value
                      )
                    }
                    placeholder="State"
                  />
                </FormField>

                <FormField label="Credit Limit">
                  <input
                    type="number"
                    min="0"
                    value={
                      form.creditLimit
                    }
                    onChange={(event) =>
                      updateForm(
                        "creditLimit",
                        event.target.value
                      )
                    }
                    placeholder="₹"
                  />
                </FormField>

                <FormField label="Status">
                  <select
                    value={form.status}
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

                    <option value="Credit Hold">
                      Credit Hold
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>
                  </select>
                </FormField>
              </div>
            </div>

            <div className="customers-modal-footer">
              <button
                type="button"
                className="customers-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="customers-save-button"
                onClick={
                  handleCreateCustomer
                }
              >
                <Plus size={15} />
                Add Customer
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedCustomer && (
        <div
          className="customers-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedCustomer(
                null
              );
            }
          }}
        >
          <div className="customers-detail-modal">
            <div className="customers-modal-header">
              <div>
                <p>
                  CUSTOMER PROFILE
                </p>

                <h2>
                  {
                    selectedCustomer.company
                  }
                </h2>

                <span>
                  {
                    selectedCustomer.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedCustomer(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="customers-modal-body">
              <div className="customers-detail-grid">
                <Detail
                  label="Contact Person"
                  value={
                    selectedCustomer.contactPerson
                  }
                />

                <Detail
                  label="Phone"
                  value={
                    selectedCustomer.phone
                  }
                />

                <Detail
                  label="Email"
                  value={
                    selectedCustomer.email
                  }
                />

                <Detail
                  label="GSTIN"
                  value={
                    selectedCustomer.gstin
                  }
                />

                <Detail
                  label="Location"
                  value={`${selectedCustomer.city}, ${selectedCustomer.state}`}
                />

                <Detail
                  label="Credit Limit"
                  value={`₹${selectedCustomer.creditLimit.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Outstanding"
                  value={`₹${selectedCustomer.outstanding.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Total Sales"
                  value={`₹${selectedCustomer.totalSales.toLocaleString(
                    "en-IN"
                  )}`}
                />

                <Detail
                  label="Last Order"
                  value={
                    selectedCustomer.lastOrder
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedCustomer.status
                  }
                />
              </div>
            </div>

            <div className="customers-modal-footer">
              <button
                type="button"
                className="customers-cancel-button"
                onClick={() =>
                  setSelectedCustomer(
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
      className={`customers-summary-card ${type}`}
    >
      <div className="customers-summary-icon">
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
    <label className="customers-form-field">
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
    <div className="customers-detail">
      <span>{label}</span>
      <strong>{value || "-"}</strong>
    </div>
  );
}

export default CustomersPage;