import {
  useMemo,
  useState,
} from "react";

import {
  Building2,
  Eye,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Tags,
  UserRound,
  X,
} from "lucide-react";

import "../../styles/crm/BusinessContactsPage.css";

const initialContacts = [
  {
    id: "BC-2026-001",
    company: "Apex Engineering",
    relationshipTypes: [
      "Customer",
      "Buyer",
    ],
    primaryContact: "Rahul Shah",
    designation: "Purchase Manager",
    phone: "+91 98250 11001",
    email: "rahul@apexengineering.com",
    city: "Vadodara",
    gstin: "24ABCDE1234F1Z5",
    address:
      "Makarpura GIDC, Vadodara, Gujarat",
    status: "Active",
    lastInteraction: "20 Aug 2026",
    nextFollowUp: "25 Aug 2026",
    tags: [
      "PP Rod",
      "Priority Customer",
    ],
    notes:
      "Regular buyer of PP Rod and HDPE Sheet.",
    additionalContacts: [
      {
        name: "Mehul Patel",
        designation: "Accounts",
        phone: "+91 98250 11002",
        email:
          "accounts@apexengineering.com",
      },
    ],
  },
  {
    id: "BC-2026-002",
    company: "Reliance Polymers",
    relationshipTypes: [
      "Raw Material Supplier",
      "Supplier",
    ],
    primaryContact: "Mehul Desai",
    designation: "Sales Manager",
    phone: "+91 98250 22002",
    email:
      "mehul@reliancepolymers.com",
    city: "Ahmedabad",
    gstin: "24AAACR5055K1Z8",
    address:
      "Naroda Industrial Area, Ahmedabad, Gujarat",
    status: "Active",
    lastInteraction: "20 Aug 2026",
    nextFollowUp: "28 Aug 2026",
    tags: [
      "PP Granules",
      "Raw Material",
    ],
    notes:
      "Major raw material supplier for PP granules.",
    additionalContacts: [
      {
        name: "Ravi Joshi",
        designation: "Dispatch Coordinator",
        phone: "+91 98250 22003",
        email:
          "dispatch@reliancepolymers.com",
      },
    ],
  },
  {
    id: "BC-2026-003",
    company: "Shree Logistics",
    relationshipTypes: [
      "Transporter",
      "Logistics Partner",
    ],
    primaryContact: "Kunal Patel",
    designation: "Operations Manager",
    phone: "+91 98250 33003",
    email:
      "kunal@shreelogistics.com",
    city: "Vadodara",
    gstin: "24AABCS8899L1Z1",
    address:
      "Sama-Savli Road, Vadodara, Gujarat",
    status: "Active",
    lastInteraction: "19 Aug 2026",
    nextFollowUp: "24 Aug 2026",
    tags: [
      "Transport",
      "Delivery",
    ],
    notes:
      "Handles industrial deliveries across Gujarat.",
    additionalContacts: [],
  },
  {
    id: "BC-2026-004",
    company: "Nova Plastics",
    relationshipTypes: [
      "Prospect",
    ],
    primaryContact: "Rakesh Mehta",
    designation: "Director",
    phone: "+91 98250 44004",
    email:
      "rakesh@novaplastics.com",
    city: "Surat",
    gstin: "",
    address:
      "Sachin GIDC, Surat, Gujarat",
    status: "Potential",
    lastInteraction: "18 Aug 2026",
    nextFollowUp: "21 Aug 2026",
    tags: [
      "Lead",
      "PP Rod",
    ],
    notes:
      "Potential buyer currently discussing PP Rod requirement.",
    additionalContacts: [],
  },
  {
    id: "BC-2026-005",
    company:
      "Prime Industrial Services",
    relationshipTypes: [
      "Service Provider",
      "Contractor",
    ],
    primaryContact: "Ankit Joshi",
    designation:
      "Service Coordinator",
    phone: "+91 98250 55005",
    email:
      "ankit@primeindustrial.com",
    city: "Anand",
    gstin: "24AAECP5500M1Z6",
    address:
      "Industrial Estate, Anand, Gujarat",
    status: "Active",
    lastInteraction: "16 Aug 2026",
    nextFollowUp: "30 Aug 2026",
    tags: [
      "Maintenance",
      "Machine Service",
    ],
    notes:
      "Provides industrial machine maintenance support.",
    additionalContacts: [],
  },
];

const relationshipOptions = [
  "Prospect",
  "Customer",
  "Buyer",
  "Supplier",
  "Raw Material Supplier",
  "Transporter",
  "Logistics Partner",
  "Contractor",
  "Service Provider",
  "Consultant",
  "Agent / Broker",
  "Distributor / Dealer",
  "Bank / Financial Contact",
  "Government / Regulatory",
  "Other",
];

const emptyContactForm = {
  company: "",
  relationshipType:
    "Prospect",
  primaryContact: "",
  designation: "",
  phone: "",
  email: "",
  city: "",
  gstin: "",
  address: "",
  status: "Active",
  nextFollowUp: "",
  tags: "",
  notes: "",
};

function BusinessContactsPage() {
  const [contacts, setContacts] =
    useState(initialContacts);

  const [search, setSearch] =
    useState("");

  const [
    relationshipFilter,
    setRelationshipFilter,
  ] = useState("All");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    modalOpen,
    setModalOpen,
  ] = useState(false);

  const [
    selectedContact,
    setSelectedContact,
  ] = useState(null);

  const [form, setForm] =
    useState(emptyContactForm);

  const summary = useMemo(() => {
    const total = contacts.length;

    const active =
      contacts.filter(
        (item) =>
          item.status === "Active"
      ).length;

    const potential =
      contacts.filter(
        (item) =>
          item.status === "Potential"
      ).length;

    const inactive =
      contacts.filter(
        (item) =>
          item.status === "Inactive"
      ).length;

    return {
      total,
      active,
      potential,
      inactive,
    };
  }, [contacts]);

  const filteredContacts =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return contacts.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.company,
              item.primaryContact,
              item.designation,
              item.phone,
              item.email,
              item.city,
              item.gstin,
              item.status,
              item.notes,
              item.relationshipTypes.join(
                " "
              ),
              item.tags.join(" "),
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesRelationship =
            relationshipFilter ===
              "All" ||
            item.relationshipTypes.includes(
              relationshipFilter
            );

          const matchesStatus =
            statusFilter ===
              "All" ||
            item.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesRelationship &&
            matchesStatus
          );
        }
      );
    }, [
      contacts,
      search,
      relationshipFilter,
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

  const handleAddContact = () => {
    if (!form.company.trim()) {
      alert(
        "Please enter company or organization name."
      );
      return;
    }

    if (
      !form.primaryContact.trim()
    ) {
      alert(
        "Please enter primary contact person."
      );
      return;
    }

    const parsedTags =
      form.tags
        .split(",")
        .map((tag) =>
          tag.trim()
        )
        .filter(Boolean);

    const newContact = {
      id: `BC-${Date.now()}`,
      company:
        form.company.trim(),
      relationshipTypes: [
        form.relationshipType,
      ],
      primaryContact:
        form.primaryContact.trim(),
      designation:
        form.designation.trim() ||
        "-",
      phone:
        form.phone.trim() ||
        "-",
      email:
        form.email.trim() ||
        "-",
      city:
        form.city.trim() ||
        "-",
      gstin:
        form.gstin.trim(),
      address:
        form.address.trim() ||
        "-",
      status:
        form.status,
      lastInteraction:
        "Just now",
      nextFollowUp:
        form.nextFollowUp ||
        "-",
      tags:
        parsedTags,
      notes:
        form.notes.trim(),
      additionalContacts: [],
    };

    setContacts(
      (current) => [
        newContact,
        ...current,
      ]
    );

    setForm(
      emptyContactForm
    );

    setModalOpen(false);
  };

  return (
    <div className="business-contacts-page">
      <section className="business-contacts-header">
        <div>
          <p className="business-contacts-eyebrow">
            CRM
          </p>

          <h1>
            Business Contacts
          </h1>

          <p>
            Maintain a central directory
            of customers, prospects,
            suppliers, transporters,
            service providers and other
            external business
            relationships.
          </p>
        </div>

        <button
          type="button"
          className="business-contacts-primary-button"
          onClick={() =>
            setModalOpen(true)
          }
        >
          <Plus size={16} />
          Add Business Contact
        </button>
      </section>

      <section className="business-contacts-summary-grid">
        <SummaryCard
          icon={
            <Building2
              size={20}
            />
          }
          label="Total Contacts"
          value={summary.total}
          detail="External relationships"
          type="total"
        />

        <SummaryCard
          icon={
            <UserRound
              size={20}
            />
          }
          label="Active"
          value={summary.active}
          detail="Active relationships"
          type="active"
        />

        <SummaryCard
          icon={
            <Tags size={20} />
          }
          label="Potential"
          value={
            summary.potential
          }
          detail="Prospects and opportunities"
          type="potential"
        />

        <SummaryCard
          icon={
            <Building2
              size={20}
            />
          }
          label="Inactive"
          value={
            summary.inactive
          }
          detail="Inactive relationships"
          type="inactive"
        />
      </section>

      <section className="business-contacts-panel">
        <div className="business-contacts-panel-header">
          <div>
            <h2>
              External Relationship Directory
            </h2>

            <p>
              Search and manage business
              organizations and their
              contacts.
            </p>
          </div>

          <span>
            {filteredContacts.length}{" "}
            Records
          </span>
        </div>

        <div className="business-contacts-toolbar">
          <div className="business-contacts-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search company, person, phone, email, city, GSTIN, tag..."
            />
          </div>

          <select
            value={
              relationshipFilter
            }
            onChange={(event) =>
              setRelationshipFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Relationships
            </option>

            {relationshipOptions.map(
              (option) => (
                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>
              )
            )}
          </select>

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

            <option value="Potential">
              Potential
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>
        </div>

        <div className="business-contacts-table-wrapper">
          <table className="business-contacts-table">
            <thead>
              <tr>
                <th>Contact ID</th>
                <th>Company / Organization</th>
                <th>Relationship</th>
                <th>Primary Contact</th>
                <th>Designation</th>
                <th>Phone</th>
                <th>Email</th>
                <th>City</th>
                <th>GSTIN / Business ID</th>
                <th>Status</th>
                <th>Last Interaction</th>
                <th>Next Follow-up</th>
                <th>Tags</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredContacts.map(
                (item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.id}
                      </strong>
                    </td>

                    <td>
                      {
                        item.company
                      }
                    </td>

                    <td>
                      <div className="business-contact-tags">
                        {item.relationshipTypes.map(
                          (type) => (
                            <span
                              key={
                                type
                              }
                              className="business-contact-relationship-tag"
                            >
                              {type}
                            </span>
                          )
                        )}
                      </div>
                    </td>

                    <td>
                      {
                        item.primaryContact
                      }
                    </td>

                    <td>
                      {
                        item.designation
                      }
                    </td>

                    <td>
                      {item.phone}
                    </td>

                    <td>
                      {item.email}
                    </td>

                    <td>
                      {item.city}
                    </td>

                    <td>
                      {item.gstin ||
                        "-"}
                    </td>

                    <td>
                      <StatusBadge
                        value={
                          item.status
                        }
                      />
                    </td>

                    <td>
                      {
                        item.lastInteraction
                      }
                    </td>

                    <td>
                      {
                        item.nextFollowUp
                      }
                    </td>

                    <td>
                      <div className="business-contact-tags">
                        {item.tags
                          .slice(0, 2)
                          .map(
                            (tag) => (
                              <span
                                key={
                                  tag
                                }
                                className="business-contact-small-tag"
                              >
                                {tag}
                              </span>
                            )
                          )}

                        {item.tags
                          .length >
                          2 && (
                          <span className="business-contact-small-tag">
                            +
                            {item
                              .tags
                              .length -
                              2}
                          </span>
                        )}
                      </div>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="business-contacts-view-button"
                        onClick={() =>
                          setSelectedContact(
                            item
                          )
                        }
                      >
                        <Eye
                          size={14}
                        />
                        View
                      </button>
                    </td>
                  </tr>
                )
              )}

              {filteredContacts.length ===
                0 && (
                <tr>
                  <td
                    colSpan="14"
                    className="business-contacts-empty"
                  >
                    No business contacts
                    match your current
                    search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          ADD CONTACT MODAL
          ======================================== */}

      {modalOpen && (
        <div
          className="business-contacts-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setModalOpen(false);
            }
          }}
        >
          <div className="business-contacts-modal">
            <div className="business-contacts-modal-header">
              <div>
                <p>
                  EXTERNAL RELATIONSHIP
                </p>

                <h2>
                  Add Business Contact
                </h2>

                <span>
                  Add an organization or
                  external business
                  relationship.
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

            <div className="business-contacts-modal-body">
              <div className="business-contacts-form-grid">
                <FormField label="Company / Organization *">
                  <input
                    type="text"
                    value={form.company}
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "company",
                        event.target.value
                      )
                    }
                    placeholder="Company or organization name"
                  />
                </FormField>

                <FormField label="Relationship Type">
                  <select
                    value={
                      form.relationshipType
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "relationshipType",
                        event.target.value
                      )
                    }
                  >
                    {relationshipOptions.map(
                      (option) => (
                        <option
                          key={
                            option
                          }
                          value={
                            option
                          }
                        >
                          {option}
                        </option>
                      )
                    )}
                  </select>
                </FormField>

                <FormField label="Primary Contact *">
                  <input
                    type="text"
                    value={
                      form.primaryContact
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "primaryContact",
                        event.target.value
                      )
                    }
                    placeholder="Contact person"
                  />
                </FormField>

                <FormField label="Designation">
                  <input
                    type="text"
                    value={
                      form.designation
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "designation",
                        event.target.value
                      )
                    }
                    placeholder="Purchase Manager, Director..."
                  />
                </FormField>

                <FormField label="Phone">
                  <input
                    type="text"
                    value={
                      form.phone
                    }
                    onChange={(
                      event
                    ) =>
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
                    value={
                      form.email
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "email",
                        event.target.value
                      )
                    }
                    placeholder="contact@company.com"
                  />
                </FormField>

                <FormField label="City">
                  <input
                    type="text"
                    value={
                      form.city
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "city",
                        event.target.value
                      )
                    }
                    placeholder="City"
                  />
                </FormField>

                <FormField label="GSTIN / Business ID">
                  <input
                    type="text"
                    value={
                      form.gstin
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "gstin",
                        event.target.value
                      )
                    }
                    placeholder="GSTIN or business identification"
                  />
                </FormField>

                <FormField label="Relationship Status">
                  <select
                    value={
                      form.status
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "status",
                        event.target.value
                      )
                    }
                  >
                    <option value="Active">
                      Active
                    </option>

                    <option value="Potential">
                      Potential
                    </option>

                    <option value="Inactive">
                      Inactive
                    </option>
                  </select>
                </FormField>

                <FormField label="Next Follow-up">
                  <input
                    type="date"
                    value={
                      form.nextFollowUp
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "nextFollowUp",
                        event.target.value
                      )
                    }
                  />
                </FormField>

                <FormField
                  label="Address"
                  full
                >
                  <textarea
                    value={
                      form.address
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "address",
                        event.target.value
                      )
                    }
                    placeholder="Business address..."
                  />
                </FormField>

                <FormField
                  label="Tags"
                  full
                >
                  <input
                    type="text"
                    value={
                      form.tags
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "tags",
                        event.target.value
                      )
                    }
                    placeholder="Example: PP Rod, Priority, Gujarat"
                  />
                </FormField>

                <FormField
                  label="Notes"
                  full
                >
                  <textarea
                    value={
                      form.notes
                    }
                    onChange={(
                      event
                    ) =>
                      updateForm(
                        "notes",
                        event.target.value
                      )
                    }
                    placeholder="Relationship notes..."
                  />
                </FormField>
              </div>
            </div>

            <div className="business-contacts-modal-footer">
              <button
                type="button"
                className="business-contacts-cancel-button"
                onClick={() =>
                  setModalOpen(false)
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="business-contacts-save-button"
                onClick={
                  handleAddContact
                }
              >
                <Plus size={15} />
                Add Contact
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          DETAILS MODAL
          ======================================== */}

      {selectedContact && (
        <div
          className="business-contacts-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedContact(
                null
              );
            }
          }}
        >
          <div className="business-contacts-modal">
            <div className="business-contacts-modal-header">
              <div>
                <p>
                  BUSINESS RELATIONSHIP
                </p>

                <h2>
                  {
                    selectedContact.company
                  }
                </h2>

                <span>
                  {
                    selectedContact.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedContact(
                    null
                  )
                }
              >
                <X size={19} />
              </button>
            </div>

            <div className="business-contacts-modal-body">
              <div className="business-contact-profile">
                <div className="business-contact-profile-icon">
                  <Building2
                    size={23}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedContact.company
                    }
                  </h3>

                  <div className="business-contact-tags">
                    {selectedContact.relationshipTypes.map(
                      (type) => (
                        <span
                          key={type}
                          className="business-contact-relationship-tag"
                        >
                          {type}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="business-contacts-detail-grid">
                <Detail
                  icon={
                    <UserRound
                      size={15}
                    />
                  }
                  label="Primary Contact"
                  value={
                    selectedContact.primaryContact
                  }
                />

                <Detail
                  label="Designation"
                  value={
                    selectedContact.designation
                  }
                />

                <Detail
                  icon={
                    <Phone
                      size={15}
                    />
                  }
                  label="Phone"
                  value={
                    selectedContact.phone
                  }
                />

                <Detail
                  icon={
                    <Mail
                      size={15}
                    />
                  }
                  label="Email"
                  value={
                    selectedContact.email
                  }
                />

                <Detail
                  icon={
                    <MapPin
                      size={15}
                    />
                  }
                  label="City"
                  value={
                    selectedContact.city
                  }
                />

                <Detail
                  label="GSTIN / Business ID"
                  value={
                    selectedContact.gstin ||
                    "-"
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedContact.status
                  }
                />

                <Detail
                  label="Last Interaction"
                  value={
                    selectedContact.lastInteraction
                  }
                />

                <Detail
                  label="Next Follow-up"
                  value={
                    selectedContact.nextFollowUp
                  }
                />

                <Detail
                  label="Address"
                  value={
                    selectedContact.address
                  }
                  full
                />

                <Detail
                  label="Notes"
                  value={
                    selectedContact.notes ||
                    "-"
                  }
                  full
                />
              </div>

              <div className="business-contact-section">
                <div className="business-contact-section-header">
                  <div>
                    <h3>
                      Additional Contacts
                    </h3>

                    <p>
                      Other people
                      connected to this
                      organization.
                    </p>
                  </div>
                </div>

                {selectedContact
                  .additionalContacts
                  .length >
                0 ? (
                  <div className="business-contact-people-list">
                    {selectedContact.additionalContacts.map(
                      (
                        contact,
                        index
                      ) => (
                        <div
                          key={`${contact.name}-${index}`}
                          className="business-contact-person-card"
                        >
                          <div className="business-contact-person-avatar">
                            <UserRound
                              size={17}
                            />
                          </div>

                          <div>
                            <strong>
                              {
                                contact.name
                              }
                            </strong>

                            <span>
                              {
                                contact.designation
                              }
                            </span>

                            <p>
                              {
                                contact.phone
                              }
                              {" • "}
                              {
                                contact.email
                              }
                            </p>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div className="business-contact-empty-section">
                    No additional
                    contacts added yet.
                  </div>
                )}
              </div>

              <div className="business-contact-section">
                <div className="business-contact-section-header">
                  <div>
                    <h3>
                      Tags
                    </h3>

                    <p>
                      Business context and
                      relationship labels.
                    </p>
                  </div>
                </div>

                <div className="business-contact-tags business-contact-tags-large">
                  {selectedContact.tags
                    .length >
                  0 ? (
                    selectedContact.tags.map(
                      (tag) => (
                        <span
                          key={tag}
                          className="business-contact-small-tag"
                        >
                          {tag}
                        </span>
                      )
                    )
                  ) : (
                    <span className="business-contact-muted">
                      No tags
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="business-contacts-modal-footer">
              <button
                type="button"
                className="business-contacts-cancel-button"
                onClick={() =>
                  setSelectedContact(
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
      className={`business-contacts-summary-card ${type}`}
    >
      <div className="business-contacts-summary-icon">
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
  return (
    <span
      className={`business-contact-status ${value
        .toLowerCase()
        .replaceAll(
          " ",
          "-"
        )}`}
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
      className={`business-contacts-form-field ${
        full ? "full" : ""
      }`}
    >
      <span>{label}</span>
      {children}
    </label>
  );
}

function Detail({
  icon,
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={`business-contact-detail ${
        full ? "full" : ""
      }`}
    >
      <div className="business-contact-detail-label">
        {icon}
        <span>{label}</span>
      </div>

      <strong>{value}</strong>
    </div>
  );
}

export default BusinessContactsPage;