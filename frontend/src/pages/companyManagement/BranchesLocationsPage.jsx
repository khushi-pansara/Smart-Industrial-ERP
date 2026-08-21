import {
  useMemo,
  useState,
} from "react";

import {
  Building2,
  Check,
  ChevronDown,
  CircleAlert,
  Edit3,
  Factory,
  Filter,
  MapPin,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/companyManagement/BranchesLocationsPage.css";

/* ========================================
   LOCATION DATA
   ======================================== */

const initialLocations = [
  {
    id: "LOC-001",
    code: "VD-FAC-01",
    name: "Vadodara Manufacturing Unit",
    type: "Factory",
    status: "Active",
    primary: true,

    addressLine1:
      "Unit 4, Industrial Manufacturing Zone",
    addressLine2:
      "Por Industrial Area",
    city: "Vadodara",
    state: "Gujarat",
    postalCode: "391243",
    country: "India",

    manager: "Production Manager",
    contact:
      "+91 98765 11111",

    machines: 17,
    employees: 42,
    warehouses: 1,

    departments: [
      "Production",
      "Quality",
      "Maintenance",
      "Dispatch",
    ],

    operations: [
      "Extrusion Production",
      "Quality Inspection",
      "Packing",
      "Dispatch",
    ],

    createdAt:
      "15 Jun 2020",
  },

  {
    id: "LOC-002",
    code: "VD-WH-01",
    name: "Central Warehouse",
    type: "Warehouse",
    status: "Active",
    primary: false,

    addressLine1:
      "Warehouse Plot 12",
    addressLine2:
      "Makarpura Industrial Estate",
    city: "Vadodara",
    state: "Gujarat",
    postalCode: "390010",
    country: "India",

    manager:
      "Warehouse Supervisor",
    contact:
      "+91 98765 22222",

    machines: 0,
    employees: 12,
    warehouses: 1,

    departments: [
      "Inventory",
      "Dispatch",
    ],

    operations: [
      "Raw Material Storage",
      "Finished Goods Storage",
      "Stock Transfer",
      "Dispatch Preparation",
    ],

    createdAt:
      "10 Jan 2022",
  },

  {
    id: "LOC-003",
    code: "VD-OFF-01",
    name: "Corporate Office",
    type: "Office",
    status: "Active",
    primary: false,

    addressLine1:
      "302 Business Centre",
    addressLine2:
      "Alkapuri",
    city: "Vadodara",
    state: "Gujarat",
    postalCode: "390007",
    country: "India",

    manager:
      "Administration Manager",
    contact:
      "+91 98765 33333",

    machines: 0,
    employees: 18,
    warehouses: 0,

    departments: [
      "Accounts",
      "Sales",
      "Purchase",
      "Administration",
    ],

    operations: [
      "Administration",
      "Sales Coordination",
      "Purchase Coordination",
      "Finance",
    ],

    createdAt:
      "20 Jul 2021",
  },

  {
    id: "LOC-004",
    code: "AH-OFF-01",
    name: "Ahmedabad Sales Office",
    type: "Branch Office",
    status: "Planned",
    primary: false,

    addressLine1:
      "Commercial Zone",
    addressLine2:
      "SG Highway",
    city: "Ahmedabad",
    state: "Gujarat",
    postalCode: "380054",
    country: "India",

    manager:
      "Not Assigned",
    contact: "-",

    machines: 0,
    employees: 0,
    warehouses: 0,

    departments: [
      "Sales",
    ],

    operations: [
      "Regional Sales",
      "Customer Support",
    ],

    createdAt:
      "Planned",
  },
];

/* ========================================
   EMPTY LOCATION
   ======================================== */

const emptyLocation = {
  name: "",
  code: "",
  type: "Factory",
  status: "Active",
  primary: false,

  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",

  manager: "",
  contact: "",

  machines: 0,
  employees: 0,
  warehouses: 0,

  departments: [],
  operations: [],
};

/* ========================================
   PAGE
   ======================================== */

function BranchesLocationsPage() {
  const [
    locations,
    setLocations,
  ] = useState(
    initialLocations
  );

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    typeFilter,
    setTypeFilter,
  ] = useState("All");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedLocation,
    setSelectedLocation,
  ] = useState(null);

  const [
    showAddModal,
    setShowAddModal,
  ] = useState(false);

  const [
    showEditModal,
    setShowEditModal,
  ] = useState(false);

  const [
    showDeleteModal,
    setShowDeleteModal,
  ] = useState(false);

  const [
    formData,
    setFormData,
  ] = useState(
    emptyLocation
  );

  const [
    showToast,
    setShowToast,
  ] = useState(false);

  const [
    toastMessage,
    setToastMessage,
  ] = useState("");

  /* ========================================
     FILTERED LOCATIONS
     ======================================== */

  const filteredLocations =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return locations.filter(
        (location) => {
          const matchesSearch =
            !query ||
            [
              location.name,
              location.code,
              location.type,
              location.city,
              location.state,
              location.manager,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesType =
            typeFilter === "All" ||
            location.type ===
              typeFilter;

          const matchesStatus =
            statusFilter === "All" ||
            location.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesType &&
            matchesStatus
          );
        }
      );
    }, [
      locations,
      search,
      typeFilter,
      statusFilter,
    ]);

  /* ========================================
     SUMMARY
     ======================================== */

  const activeLocations =
    locations.filter(
      (item) =>
        item.status ===
        "Active"
    ).length;

  const factoryCount =
    locations.filter(
      (item) =>
        item.type ===
        "Factory"
    ).length;

  const warehouseCount =
    locations.filter(
      (item) =>
        item.type ===
        "Warehouse"
    ).length;

  const totalEmployees =
    locations.reduce(
      (total, item) =>
        total +
        Number(
          item.employees || 0
        ),
      0
    );

  const totalMachines =
    locations.reduce(
      (total, item) =>
        total +
        Number(
          item.machines || 0
        ),
      0
    );

  /* ========================================
     HELPERS
     ======================================== */

  const showMessage = (
    message
  ) => {
    setToastMessage(
      message
    );

    setShowToast(true);

    window.setTimeout(
      () => {
        setShowToast(false);
      },
      2200
    );
  };

  const updateForm = (
    field,
    value
  ) => {
    setFormData(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  /* ========================================
     ADD LOCATION
     ======================================== */

  const openAddModal =
    () => {
      setFormData({
        ...emptyLocation,
      });

      setShowAddModal(
        true
      );
    };

  const addLocation =
    () => {
      if (
        !formData.name ||
        !formData.code ||
        !formData.city ||
        !formData.state
      ) {
        return;
      }

      const newLocation = {
        ...formData,

        id: `LOC-${String(
          locations.length + 1
        ).padStart(
          3,
          "0"
        )}`,

        machines:
          Number(
            formData.machines
          ) || 0,

        employees:
          Number(
            formData.employees
          ) || 0,

        warehouses:
          Number(
            formData.warehouses
          ) || 0,

        departments:
          formData.departments
            .length
            ? formData.departments
            : ["General"],

        operations:
          formData.operations
            .length
            ? formData.operations
            : [
                "General Operations",
              ],

        createdAt:
          "21 Aug 2026",
      };

      if (
        newLocation.primary
      ) {
        setLocations(
          (current) => [
            ...current.map(
              (item) => ({
                ...item,
                primary: false,
              })
            ),
            newLocation,
          ]
        );
      } else {
        setLocations(
          (current) => [
            ...current,
            newLocation,
          ]
        );
      }

      setShowAddModal(
        false
      );

      showMessage(
        "Company location added."
      );
    };

  /* ========================================
     EDIT LOCATION
     ======================================== */

  const openEditLocation = (
    location
  ) => {
    setSelectedLocation(
      location
    );

    setFormData({
      ...location,
    });

    setShowEditModal(
      true
    );
  };

  const saveEditedLocation =
    () => {
      if (
        !selectedLocation ||
        !formData.name ||
        !formData.code
      ) {
        return;
      }

      setLocations(
        (current) =>
          current.map(
            (item) => {
              if (
                formData.primary &&
                item.id !==
                  selectedLocation.id
              ) {
                return {
                  ...item,
                  primary: false,
                };
              }

              if (
                item.id ===
                selectedLocation.id
              ) {
                return {
                  ...item,
                  ...formData,

                  machines:
                    Number(
                      formData.machines
                    ) || 0,

                  employees:
                    Number(
                      formData.employees
                    ) || 0,

                  warehouses:
                    Number(
                      formData.warehouses
                    ) || 0,
                };
              }

              return item;
            }
          )
      );

      setSelectedLocation(
        null
      );

      setShowEditModal(
        false
      );

      showMessage(
        "Location updated."
      );
    };

  /* ========================================
     DELETE LOCATION
     ======================================== */

  const openDeleteModal = (
    location
  ) => {
    setSelectedLocation(
      location
    );

    setShowDeleteModal(
      true
    );
  };

  const deleteLocation =
    () => {
      if (
        !selectedLocation
      ) {
        return;
      }

      if (
        selectedLocation.primary
      ) {
        showMessage(
          "Primary location cannot be removed."
        );

        setShowDeleteModal(
          false
        );

        return;
      }

      setLocations(
        (current) =>
          current.filter(
            (item) =>
              item.id !==
              selectedLocation.id
          )
      );

      setShowDeleteModal(
        false
      );

      setSelectedLocation(
        null
      );

      showMessage(
        "Location removed."
      );
    };

  /* ========================================
     VIEW LOCATION
     ======================================== */

  const openLocation =
    (location) => {
      setSelectedLocation(
        location
      );
    };

  return (
    <div className="branches-locations-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="branches-locations-header">
        <div>
          <p className="branches-locations-eyebrow">
            Company Management
          </p>

          <h1>
            Branches, Units & Locations
          </h1>

          <p>
            Manage factories,
            warehouses, offices,
            branches and operational
            units connected to your
            organization, including
            location ownership,
            workforce, machinery and
            operational responsibilities.
          </p>
        </div>

        <button
          type="button"
          className="branches-locations-add-button"
          onClick={
            openAddModal
          }
        >
          <Plus size={15} />

          Add Location
        </button>
      </section>

      {/* ========================================
          KPI GRID
          ======================================== */}

      <section className="branches-locations-kpi-grid">
        <KpiCard
          icon={
            <Building2
              size={20}
            />
          }
          label="Total Locations"
          value={
            locations.length
          }
          detail="Company locations"
          type="locations"
        />

        <KpiCard
          icon={
            <Check
              size={20}
            />
          }
          label="Active Locations"
          value={
            activeLocations
          }
          detail="Currently operational"
          type="active"
        />

        <KpiCard
          icon={
            <Factory
              size={20}
            />
          }
          label="Factories"
          value={
            factoryCount
          }
          detail="Production units"
          type="factory"
        />

        <KpiCard
          icon={
            <Warehouse
              size={20}
            />
          }
          label="Warehouses"
          value={
            warehouseCount
          }
          detail="Storage locations"
          type="warehouse"
        />

        <KpiCard
          icon={
            <Users
              size={20}
            />
          }
          label="Employees"
          value={
            totalEmployees
          }
          detail="Across locations"
          type="employees"
        />

        <KpiCard
          icon={
            <Factory
              size={20}
            />
          }
          label="Machines"
          value={
            totalMachines
          }
          detail="Registered equipment"
          type="machines"
        />
      </section>

      {/* ========================================
          PRIMARY LOCATION
          ======================================== */}

      {locations
        .filter(
          (item) =>
            item.primary
        )
        .map(
          (location) => (
            <section
              key={
                location.id
              }
              className="branches-primary-location"
            >
              <div className="branches-primary-icon">
                <Factory
                  size={24}
                />
              </div>

              <div className="branches-primary-main">
                <div className="branches-primary-title">
                  <div>
                    <p>
                      PRIMARY LOCATION
                    </p>

                    <h2>
                      {
                        location.name
                      }
                    </h2>
                  </div>

                  <span>
                    {
                      location.status
                    }
                  </span>
                </div>

                <div className="branches-primary-meta">
                  <span>
                    <MapPin
                      size={13}
                    />

                    {
                      location.city
                    }
                    ,{" "}
                    {
                      location.state
                    }
                  </span>

                  <span>
                    <Factory
                      size={13}
                    />

                    {
                      location.machines
                    }{" "}
                    Machines
                  </span>

                  <span>
                    <Users
                      size={13}
                    />

                    {
                      location.employees
                    }{" "}
                    Employees
                  </span>

                  <span>
                    <Package
                      size={13}
                    />

                    {
                      location.departments.length
                    }{" "}
                    Departments
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openLocation(
                    location
                  )
                }
              >
                View Details
              </button>
            </section>
          )
        )}

      {/* ========================================
          LOCATION DIRECTORY
          ======================================== */}

      <section className="branches-locations-panel">
        <div className="branches-locations-panel-header">
          <div>
            <h2>
              Location Directory
            </h2>

            <p>
              Search, review and manage
              operational locations.
            </p>
          </div>

          <span>
            {
              filteredLocations.length
            }{" "}
            Locations
          </span>
        </div>

        {/* ========================================
            TOOLBAR
            ======================================== */}

        <div className="branches-locations-toolbar">
          <div className="branches-locations-search">
            <Search
              size={16}
            />

            <input
              type="text"
              value={
                search
              }
              onChange={(
                event
              ) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search location, city, code or manager..."
            />
          </div>

          <div className="branches-locations-filter">
            <Filter
              size={14}
            />

            <select
              value={
                typeFilter
              }
              onChange={(
                event
              ) =>
                setTypeFilter(
                  event.target.value
                )
              }
            >
              <option value="All">
                All Types
              </option>

              <option value="Factory">
                Factory
              </option>

              <option value="Warehouse">
                Warehouse
              </option>

              <option value="Office">
                Office
              </option>

              <option value="Branch Office">
                Branch Office
              </option>
            </select>

            <ChevronDown
              size={13}
            />
          </div>

          <div className="branches-locations-filter">
            <Filter
              size={14}
            />

            <select
              value={
                statusFilter
              }
              onChange={(
                event
              ) =>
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

              <option value="Planned">
                Planned
              </option>
            </select>

            <ChevronDown
              size={13}
            />
          </div>
        </div>

        {/* ========================================
            CARDS
            ======================================== */}

        <div className="branches-locations-grid">
          {filteredLocations.map(
            (location) => (
              <LocationCard
                key={
                  location.id
                }
                location={
                  location
                }
                onView={() =>
                  openLocation(
                    location
                  )
                }
                onEdit={() =>
                  openEditLocation(
                    location
                  )
                }
                onDelete={() =>
                  openDeleteModal(
                    location
                  )
                }
              />
            )
          )}
        </div>

        {filteredLocations.length ===
          0 && (
          <div className="branches-locations-empty">
            <MapPin
              size={30}
            />

            <strong>
              No locations found
            </strong>

            <p>
              Try changing your search
              or filters.
            </p>
          </div>
        )}
      </section>

      {/* ========================================
          OPERATION SUMMARY
          ======================================== */}

      <section className="branches-locations-double-grid">
        <div className="branches-locations-panel">
          <div className="branches-locations-panel-header">
            <div>
              <h2>
                Location Distribution
              </h2>

              <p>
                Current organization
                footprint by location
                type.
              </p>
            </div>
          </div>

          <div className="branches-distribution-list">
            <DistributionRow
              label="Factory"
              value={
                locations.filter(
                  (item) =>
                    item.type ===
                    "Factory"
                ).length
              }
              total={
                locations.length
              }
            />

            <DistributionRow
              label="Warehouse"
              value={
                locations.filter(
                  (item) =>
                    item.type ===
                    "Warehouse"
                ).length
              }
              total={
                locations.length
              }
            />

            <DistributionRow
              label="Office"
              value={
                locations.filter(
                  (item) =>
                    item.type ===
                    "Office"
                ).length
              }
              total={
                locations.length
              }
            />

            <DistributionRow
              label="Branch Office"
              value={
                locations.filter(
                  (item) =>
                    item.type ===
                    "Branch Office"
                ).length
              }
              total={
                locations.length
              }
            />
          </div>
        </div>

        <div className="branches-locations-panel">
          <div className="branches-locations-panel-header">
            <div>
              <h2>
                Operational Readiness
              </h2>

              <p>
                Quick location-management
                checks.
              </p>
            </div>
          </div>

          <div className="branches-readiness-list">
            <ReadinessRow
              label="Primary company location configured"
              completed={
                locations.some(
                  (item) =>
                    item.primary
                )
              }
            />

            <ReadinessRow
              label="Production factory configured"
              completed={
                factoryCount > 0
              }
            />

            <ReadinessRow
              label="Warehouse location configured"
              completed={
                warehouseCount > 0
              }
            />

            <ReadinessRow
              label="All active locations have managers"
              completed={
                locations
                  .filter(
                    (item) =>
                      item.status ===
                      "Active"
                  )
                  .every(
                    (item) =>
                      item.manager &&
                      item.manager !==
                        "Not Assigned"
                  )
              }
            />
          </div>
        </div>
      </section>

      {/* ========================================
          INFORMATION NOTE
          ======================================== */}

      <section className="branches-locations-info-note">
        <ShieldCheck
          size={19}
        />

        <div>
          <strong>
            Location-Level ERP Control
          </strong>

          <p>
            In the final integrated
            system, locations should
            connect with production,
            inventory, employee access,
            purchase, sales, dispatch and
            reporting so users can view
            company-wide data or filter
            activity by specific branch,
            factory or warehouse.
          </p>
        </div>

        <span>
          Multi-Location Ready
        </span>
      </section>

      {/* ========================================
          VIEW LOCATION MODAL
          ======================================== */}

      {selectedLocation &&
        !showEditModal &&
        !showDeleteModal && (
          <div
            className="branches-modal-backdrop"
            onClick={(
              event
            ) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                setSelectedLocation(
                  null
                );
              }
            }}
          >
            <div className="branches-modal">
              <ModalHeader
                eyebrow="COMPANY LOCATION"
                title={
                  selectedLocation.name
                }
                subtitle={
                  selectedLocation.code
                }
                onClose={() =>
                  setSelectedLocation(
                    null
                  )
                }
              />

              <div className="branches-modal-body">
                <div className="branches-location-profile">
                  <div className="branches-location-profile-icon">
                    <LocationTypeIcon
                      type={
                        selectedLocation.type
                      }
                      size={22}
                    />
                  </div>

                  <div>
                    <div className="branches-location-profile-title">
                      <h3>
                        {
                          selectedLocation.name
                        }
                      </h3>

                      {selectedLocation.primary && (
                        <span>
                          Primary
                        </span>
                      )}
                    </div>

                    <p>
                      {
                        selectedLocation.type
                      }
                    </p>

                    <StatusBadge
                      status={
                        selectedLocation.status
                      }
                    />
                  </div>
                </div>

                <div className="branches-detail-grid">
                  <Detail
                    label="Location Code"
                    value={
                      selectedLocation.code
                    }
                  />

                  <Detail
                    label="Location Type"
                    value={
                      selectedLocation.type
                    }
                  />

                  <Detail
                    label="Manager"
                    value={
                      selectedLocation.manager
                    }
                  />

                  <Detail
                    label="Contact"
                    value={
                      selectedLocation.contact
                    }
                  />

                  <Detail
                    label="Employees"
                    value={
                      selectedLocation.employees
                    }
                  />

                  <Detail
                    label="Machines"
                    value={
                      selectedLocation.machines
                    }
                  />
                </div>

                <div className="branches-modal-section">
                  <h3>
                    Address
                  </h3>

                  <div className="branches-address-detail">
                    <MapPin
                      size={17}
                    />

                    <div>
                      <strong>
                        {
                          selectedLocation.addressLine1
                        }
                      </strong>

                      <p>
                        {
                          selectedLocation.addressLine2
                        }
                      </p>

                      <span>
                        {
                          selectedLocation.city
                        }
                        ,{" "}
                        {
                          selectedLocation.state
                        }
                        {" - "}
                        {
                          selectedLocation.postalCode
                        }
                        ,{" "}
                        {
                          selectedLocation.country
                        }
                      </span>
                    </div>
                  </div>
                </div>

                <div className="branches-modal-section">
                  <h3>
                    Departments
                  </h3>

                  <div className="branches-tag-list">
                    {selectedLocation.departments.map(
                      (department) => (
                        <span
                          key={
                            department
                          }
                        >
                          {
                            department
                          }
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="branches-modal-section">
                  <h3>
                    Operations
                  </h3>

                  <div className="branches-operation-list">
                    {selectedLocation.operations.map(
                      (operation) => (
                        <div
                          key={
                            operation
                          }
                        >
                          <Check
                            size={13}
                          />

                          {
                            operation
                          }
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="branches-modal-footer">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedLocation(
                      null
                    )
                  }
                >
                  Close
                </button>

                <button
                  type="button"
                  className="primary"
                  onClick={() =>
                    openEditLocation(
                      selectedLocation
                    )
                  }
                >
                  <Edit3
                    size={14}
                  />

                  Edit Location
                </button>
              </div>
            </div>
          </div>
        )}

      {/* ========================================
          ADD LOCATION MODAL
          ======================================== */}

      {showAddModal && (
        <div className="branches-modal-backdrop">
          <div className="branches-modal large">
            <ModalHeader
              eyebrow="LOCATION MASTER"
              title="Add Company Location"
              subtitle="Create a factory, warehouse, office or branch."
              onClose={() =>
                setShowAddModal(
                  false
                )
              }
            />

            <div className="branches-modal-body">
              <LocationForm
                data={
                  formData
                }
                update={
                  updateForm
                }
              />
            </div>

            <div className="branches-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setShowAddModal(
                    false
                  )
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary"
                disabled={
                  !formData.name ||
                  !formData.code ||
                  !formData.city ||
                  !formData.state
                }
                onClick={
                  addLocation
                }
              >
                <Plus
                  size={14}
                />

                Add Location
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          EDIT LOCATION MODAL
          ======================================== */}

      {showEditModal &&
        selectedLocation && (
          <div className="branches-modal-backdrop">
            <div className="branches-modal large">
              <ModalHeader
                eyebrow="LOCATION MASTER"
                title="Edit Location"
                subtitle={
                  selectedLocation.code
                }
                onClose={() => {
                  setShowEditModal(
                    false
                  );

                  setSelectedLocation(
                    null
                  );
                }}
              />

              <div className="branches-modal-body">
                <LocationForm
                  data={
                    formData
                  }
                  update={
                    updateForm
                  }
                />
              </div>

              <div className="branches-modal-footer">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(
                      false
                    );

                    setSelectedLocation(
                      null
                    );
                  }}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="primary"
                  onClick={
                    saveEditedLocation
                  }
                >
                  <Check
                    size={14}
                  />

                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

      {/* ========================================
          DELETE MODAL
          ======================================== */}

      {showDeleteModal &&
        selectedLocation && (
          <div className="branches-modal-backdrop">
            <div className="branches-modal small">
              <ModalHeader
                eyebrow="REMOVE LOCATION"
                title="Delete Company Location?"
                subtitle={
                  selectedLocation.code
                }
                onClose={() => {
                  setShowDeleteModal(
                    false
                  );

                  setSelectedLocation(
                    null
                  );
                }}
              />

              <div className="branches-modal-body">
                <div className="branches-delete-warning">
                  <CircleAlert
                    size={21}
                  />

                  <div>
                    <strong>
                      {
                        selectedLocation.name
                      }
                    </strong>

                    <p>
                      Removing a location
                      should only be
                      allowed when no
                      active production,
                      stock, orders,
                      employees or
                      transactions are
                      linked to it.
                    </p>

                    {selectedLocation.primary && (
                      <span>
                        Primary locations
                        cannot be removed.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="branches-modal-footer">
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteModal(
                      false
                    );

                    setSelectedLocation(
                      null
                    );
                  }}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="danger"
                  disabled={
                    selectedLocation.primary
                  }
                  onClick={
                    deleteLocation
                  }
                >
                  <Trash2
                    size={14}
                  />

                  Delete Location
                </button>
              </div>
            </div>
          </div>
        )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="branches-toast">
          <div>
            <Check
              size={16}
            />
          </div>

          <span>
            {
              toastMessage
            }
          </span>
        </div>
      )}
    </div>
  );
}

/* ========================================
   LOCATION CARD
   ======================================== */

function LocationCard({
  location,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div
      className={`branches-location-card ${location.status.toLowerCase()}`}
    >
      <div className="branches-location-card-header">
        <div className="branches-location-icon">
          <LocationTypeIcon
            type={
              location.type
            }
            size={19}
          />
        </div>

        <div className="branches-location-card-badges">
          {location.primary && (
            <span className="primary">
              Primary
            </span>
          )}

          <StatusBadge
            status={
              location.status
            }
          />
        </div>
      </div>

      <div className="branches-location-card-title">
        <p>
          {
            location.code
          }
        </p>

        <h3>
          {
            location.name
          }
        </h3>

        <span>
          {
            location.type
          }
        </span>
      </div>

      <div className="branches-location-address">
        <MapPin
          size={14}
        />

        <span>
          {
            location.city
          }
          ,{" "}
          {
            location.state
          }
        </span>
      </div>

      <div className="branches-location-stats">
        <LocationStat
          label="Employees"
          value={
            location.employees
          }
        />

        <LocationStat
          label="Machines"
          value={
            location.machines
          }
        />

        <LocationStat
          label="Departments"
          value={
            location.departments.length
          }
        />
      </div>

      <div className="branches-location-manager">
        <span>
          Location Manager
        </span>

        <strong>
          {
            location.manager
          }
        </strong>
      </div>

      <div className="branches-location-card-actions">
        <button
          type="button"
          onClick={
            onView
          }
        >
          View
        </button>

        <button
          type="button"
          onClick={
            onEdit
          }
        >
          <Edit3
            size={13}
          />

          Edit
        </button>

        <button
          type="button"
          className="danger"
          onClick={
            onDelete
          }
        >
          <Trash2
            size={13}
          />
        </button>
      </div>
    </div>
  );
}

/* ========================================
   KPI CARD
   ======================================== */

function KpiCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`branches-kpi-card ${type}`}
    >
      <div className="branches-kpi-icon">
        {icon}
      </div>

      <div>
        <p>
          {label}
        </p>

        <h3>
          {value}
        </h3>

        <span>
          {detail}
        </span>
      </div>
    </div>
  );
}

/* ========================================
   LOCATION STAT
   ======================================== */

function LocationStat({
  label,
  value,
}) {
  return (
    <div className="branches-location-stat">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

/* ========================================
   STATUS BADGE
   ======================================== */

function StatusBadge({
  status,
}) {
  return (
    <span
      className={`branches-status-badge ${status
        .toLowerCase()
        .replace(
          " ",
          "-"
        )}`}
    >
      {status}
    </span>
  );
}

/* ========================================
   LOCATION ICON
   ======================================== */

function LocationTypeIcon({
  type,
  size = 18,
}) {
  if (
    type === "Factory"
  ) {
    return (
      <Factory
        size={size}
      />
    );
  }

  if (
    type === "Warehouse"
  ) {
    return (
      <Warehouse
        size={size}
      />
    );
  }

  return (
    <Building2
      size={size}
    />
  );
}

/* ========================================
   DISTRIBUTION ROW
   ======================================== */

function DistributionRow({
  label,
  value,
  total,
}) {
  const percentage =
    total > 0
      ? (value /
          total) *
        100
      : 0;

  return (
    <div className="branches-distribution-item">
      <div className="branches-distribution-top">
        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>
      </div>

      <div className="branches-distribution-track">
        <span
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

/* ========================================
   READINESS ROW
   ======================================== */

function ReadinessRow({
  label,
  completed,
}) {
  return (
    <div
      className={`branches-readiness-item ${
        completed
          ? "completed"
          : "pending"
      }`}
    >
      <div>
        {completed ? (
          <Check
            size={13}
          />
        ) : (
          <CircleAlert
            size={13}
          />
        )}
      </div>

      <span>
        {label}
      </span>

      <strong>
        {completed
          ? "Ready"
          : "Review"}
      </strong>
    </div>
  );
}

/* ========================================
   LOCATION FORM
   ======================================== */

function LocationForm({
  data,
  update,
}) {
  const updateList = (
    field,
    value
  ) => {
    const values =
      value
        .split(",")
        .map(
          (item) =>
            item.trim()
        )
        .filter(Boolean);

    update(
      field,
      values
    );
  };

  return (
    <div className="branches-location-form">
      <div className="branches-form-section">
        <div className="branches-form-section-heading">
          <Building2
            size={17}
          />

          <div>
            <h3>
              Location Identity
            </h3>

            <p>
              Basic company location
              information.
            </p>
          </div>
        </div>

        <div className="branches-form-grid">
          <FormField
            label="Location Name"
            value={
              data.name
            }
            onChange={(
              value
            ) =>
              update(
                "name",
                value
              )
            }
          />

          <FormField
            label="Location Code"
            value={
              data.code
            }
            onChange={(
              value
            ) =>
              update(
                "code",
                value
              )
            }
          />

          <SelectField
            label="Location Type"
            value={
              data.type
            }
            options={[
              "Factory",
              "Warehouse",
              "Office",
              "Branch Office",
            ]}
            onChange={(
              value
            ) =>
              update(
                "type",
                value
              )
            }
          />

          <SelectField
            label="Status"
            value={
              data.status
            }
            options={[
              "Active",
              "Inactive",
              "Planned",
            ]}
            onChange={(
              value
            ) =>
              update(
                "status",
                value
              )
            }
          />
        </div>

        <label className="branches-primary-toggle-row">
          <div>
            <strong>
              Primary Company Location
            </strong>

            <span>
              Use this as the default
              company operating location.
            </span>
          </div>

          <input
            type="checkbox"
            checked={
              data.primary
            }
            onChange={(
              event
            ) =>
              update(
                "primary",
                event.target.checked
              )
            }
          />
        </label>
      </div>

      <div className="branches-form-section">
        <div className="branches-form-section-heading">
          <MapPin
            size={17}
          />

          <div>
            <h3>
              Address
            </h3>

            <p>
              Registered operating
              location details.
            </p>
          </div>
        </div>

        <div className="branches-form-grid">
          <FormField
            label="Address Line 1"
            value={
              data.addressLine1
            }
            onChange={(
              value
            ) =>
              update(
                "addressLine1",
                value
              )
            }
            full
          />

          <FormField
            label="Address Line 2"
            value={
              data.addressLine2
            }
            onChange={(
              value
            ) =>
              update(
                "addressLine2",
                value
              )
            }
            full
          />

          <FormField
            label="City"
            value={
              data.city
            }
            onChange={(
              value
            ) =>
              update(
                "city",
                value
              )
            }
          />

          <FormField
            label="State"
            value={
              data.state
            }
            onChange={(
              value
            ) =>
              update(
                "state",
                value
              )
            }
          />

          <FormField
            label="Postal Code"
            value={
              data.postalCode
            }
            onChange={(
              value
            ) =>
              update(
                "postalCode",
                value
              )
            }
          />

          <FormField
            label="Country"
            value={
              data.country
            }
            onChange={(
              value
            ) =>
              update(
                "country",
                value
              )
            }
          />
        </div>
      </div>

      <div className="branches-form-section">
        <div className="branches-form-section-heading">
          <Users
            size={17}
          />

          <div>
            <h3>
              Management & Capacity
            </h3>

            <p>
              People and operational
              capacity linked to this
              location.
            </p>
          </div>
        </div>

        <div className="branches-form-grid">
          <FormField
            label="Location Manager"
            value={
              data.manager
            }
            onChange={(
              value
            ) =>
              update(
                "manager",
                value
              )
            }
          />

          <FormField
            label="Contact Number"
            value={
              data.contact
            }
            onChange={(
              value
            ) =>
              update(
                "contact",
                value
              )
            }
          />

          <NumberField
            label="Employees"
            value={
              data.employees
            }
            onChange={(
              value
            ) =>
              update(
                "employees",
                value
              )
            }
          />

          <NumberField
            label="Machines"
            value={
              data.machines
            }
            onChange={(
              value
            ) =>
              update(
                "machines",
                value
              )
            }
          />

          <NumberField
            label="Warehouses"
            value={
              data.warehouses
            }
            onChange={(
              value
            ) =>
              update(
                "warehouses",
                value
              )
            }
          />
        </div>
      </div>

      <div className="branches-form-section">
        <div className="branches-form-section-heading">
          <Factory
            size={17}
          />

          <div>
            <h3>
              Departments & Operations
            </h3>

            <p>
              Separate multiple entries
              with commas.
            </p>
          </div>
        </div>

        <div className="branches-form-grid">
          <FormField
            label="Departments"
            value={
              Array.isArray(
                data.departments
              )
                ? data.departments.join(
                    ", "
                  )
                : ""
            }
            onChange={(
              value
            ) =>
              updateList(
                "departments",
                value
              )
            }
            full
          />

          <FormField
            label="Operations"
            value={
              Array.isArray(
                data.operations
              )
                ? data.operations.join(
                    ", "
                  )
                : ""
            }
            onChange={(
              value
            ) =>
              updateList(
                "operations",
                value
              )
            }
            full
          />
        </div>
      </div>
    </div>
  );
}

/* ========================================
   FORM FIELD
   ======================================== */

function FormField({
  label,
  value,
  onChange,
  full = false,
}) {
  return (
    <div
      className={`branches-form-field ${
        full
          ? "full"
          : ""
      }`}
    >
      <label>
        {label}
      </label>

      <input
        type="text"
        value={
          value ?? ""
        }
        onChange={(
          event
        ) =>
          onChange(
            event.target.value
          )
        }
      />
    </div>
  );
}

/* ========================================
   NUMBER FIELD
   ======================================== */

function NumberField({
  label,
  value,
  onChange,
}) {
  return (
    <div className="branches-form-field">
      <label>
        {label}
      </label>

      <input
        type="number"
        min="0"
        value={
          value ?? 0
        }
        onChange={(
          event
        ) =>
          onChange(
            event.target.value
          )
        }
      />
    </div>
  );
}

/* ========================================
   SELECT FIELD
   ======================================== */

function SelectField({
  label,
  value,
  options,
  onChange,
}) {
  return (
    <div className="branches-form-field">
      <label>
        {label}
      </label>

      <div className="branches-select-wrapper">
        <select
          value={
            value
          }
          onChange={(
            event
          ) =>
            onChange(
              event.target.value
            )
          }
        >
          {options.map(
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

        <ChevronDown
          size={14}
        />
      </div>
    </div>
  );
}

/* ========================================
   MODAL HEADER
   ======================================== */

function ModalHeader({
  eyebrow,
  title,
  subtitle,
  onClose,
}) {
  return (
    <div className="branches-modal-header">
      <div>
        <p>
          {eyebrow}
        </p>

        <h2>
          {title}
        </h2>

        <span>
          {subtitle}
        </span>
      </div>

      <button
        type="button"
        onClick={
          onClose
        }
      >
        <X size={18} />
      </button>
    </div>
  );
}

/* ========================================
   DETAIL
   ======================================== */

function Detail({
  label,
  value,
}) {
  return (
    <div className="branches-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default BranchesLocationsPage;