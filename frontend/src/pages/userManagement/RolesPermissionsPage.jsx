import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  Check,
  ChevronDown,
  Copy,
  Edit3,
  Eye,
  KeyRound,
  LockKeyhole,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserCog,
  Users,
  X,
} from "lucide-react";

import "../../styles/userManagement/RolesPermissionsPage.css";

const moduleDefinitions = [
  {
    key: "home",
    label: "Home Dashboard",
  },
  {
    key: "orders",
    label: "Orders",
  },
  {
    key: "production",
    label: "Production",
  },
  {
    key: "inventory",
    label: "Inventory",
  },
  {
    key: "sales",
    label: "Sales",
  },
  {
    key: "purchase",
    label: "Purchase",
  },
  {
    key: "crm",
    label: "CRM",
  },
  {
    key: "reports",
    label: "Reports & Analytics",
  },
  {
    key: "ai",
    label: "AI Business Assistant",
  },
  {
    key: "notifications",
    label: "Notifications",
  },
  {
    key: "settings",
    label: "Settings",
  },
  {
    key: "userManagement",
    label: "User Management",
  },
  {
    key: "companyManagement",
    label: "Company Management",
  },
];

const defaultPermissions = {
  home: {
    view: true,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  orders: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  production: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  inventory: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  sales: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  purchase: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  crm: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  reports: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  ai: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  notifications: {
    view: true,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  settings: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  userManagement: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
  companyManagement: {
    view: false,
    create: false,
    edit: false,
    delete: false,
    approve: false,
    export: false,
  },
};

const initialRoles = [
  {
    id: "ROLE-001",
    name: "Administrator",
    description:
      "Complete access to all ERP modules, configuration, users and company controls.",
    users: 1,
    type: "System",
    status: "Active",
    protected: true,
    permissions: Object.fromEntries(
      moduleDefinitions.map(
        (module) => [
          module.key,
          {
            view: true,
            create: true,
            edit: true,
            delete: true,
            approve: true,
            export: true,
          },
        ]
      )
    ),
  },
  {
    id: "ROLE-002",
    name: "Production Manager",
    description:
      "Manages production planning, machine allocation, entries, quality and supporting inventory visibility.",
    users: 2,
    type: "Management",
    status: "Active",
    protected: false,
    permissions: {
      ...defaultPermissions,
      production: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: true,
        export: true,
      },
      inventory: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: false,
        export: true,
      },
      orders: {
        view: true,
        create: false,
        edit: false,
        delete: false,
        approve: false,
        export: false,
      },
      reports: {
        view: true,
        create: false,
        edit: false,
        delete: false,
        approve: false,
        export: true,
      },
    },
  },
  {
    id: "ROLE-003",
    name: "Sales Manager",
    description:
      "Controls sales operations, quotations, customer activity, CRM and revenue reporting.",
    users: 2,
    type: "Management",
    status: "Active",
    protected: false,
    permissions: {
      ...defaultPermissions,
      sales: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: true,
        export: true,
      },
      crm: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: false,
        export: true,
      },
      orders: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: false,
        export: true,
      },
      reports: {
        view: true,
        create: false,
        edit: false,
        delete: false,
        approve: false,
        export: true,
      },
    },
  },
  {
    id: "ROLE-004",
    name: "Inventory Staff",
    description:
      "Handles stock entries, issues, transfers and inventory visibility.",
    users: 3,
    type: "Staff",
    status: "Active",
    protected: false,
    permissions: {
      ...defaultPermissions,
      inventory: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: false,
        export: false,
      },
      production: {
        view: true,
        create: false,
        edit: false,
        delete: false,
        approve: false,
        export: false,
      },
    },
  },
  {
    id: "ROLE-005",
    name: "Purchase Staff",
    description:
      "Manages purchase requests, supplier activity, purchase entries and payables visibility.",
    users: 2,
    type: "Staff",
    status: "Active",
    protected: false,
    permissions: {
      ...defaultPermissions,
      purchase: {
        view: true,
        create: true,
        edit: true,
        delete: false,
        approve: false,
        export: true,
      },
      inventory: {
        view: true,
        create: false,
        edit: false,
        delete: false,
        approve: false,
        export: false,
      },
    },
  },
  {
    id: "ROLE-006",
    name: "Production Worker",
    description:
      "Restricted production access for machine operators and shop-floor workers.",
    users: 9,
    type: "Restricted",
    status: "Active",
    protected: false,
    permissions: {
      ...defaultPermissions,
      production: {
        view: true,
        create: true,
        edit: false,
        delete: false,
        approve: false,
        export: false,
      },
    },
  },
];

const blankRole = {
  name: "",
  description: "",
  type: "Staff",
  status: "Active",
  permissions: defaultPermissions,
};

function clonePermissions(
  permissions
) {
  return JSON.parse(
    JSON.stringify(
      permissions
    )
  );
}

function RolesPermissionsPage() {
  const [
    roles,
    setRoles,
  ] = useState(
    initialRoles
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
    selectedRole,
    setSelectedRole,
  ] = useState(null);

  const [
    editingRole,
    setEditingRole,
  ] = useState(null);

  const [
    deleteRole,
    setDeleteRole,
  ] = useState(null);

  const [
    showCreateModal,
    setShowCreateModal,
  ] = useState(false);

  const [
    form,
    setForm,
  ] = useState({
    ...blankRole,
    permissions:
      clonePermissions(
        defaultPermissions
      ),
  });

  const [
    showToast,
    setShowToast,
  ] = useState(false);

  const [
    toastMessage,
    setToastMessage,
  ] = useState("");

  const filteredRoles =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return roles.filter(
        (role) => {
          const matchesSearch =
            !query ||
            [
              role.name,
              role.description,
              role.type,
              role.status,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesType =
            typeFilter ===
              "All" ||
            role.type ===
              typeFilter;

          const matchesStatus =
            statusFilter ===
              "All" ||
            role.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesType &&
            matchesStatus
          );
        }
      );
    }, [
      roles,
      search,
      typeFilter,
      statusFilter,
    ]);

  const activeRoles =
    roles.filter(
      (role) =>
        role.status ===
        "Active"
    ).length;

  const totalAssignedUsers =
    roles.reduce(
      (total, role) =>
        total + role.users,
      0
    );

  const privilegedRoles =
    roles.filter(
      (role) =>
        role.permissions
          .userManagement
          ?.view ||
        role.permissions
          .companyManagement
          ?.view
    ).length;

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

  const resetForm = () => {
    setForm({
      ...blankRole,
      permissions:
        clonePermissions(
          defaultPermissions
        ),
    });
  };

  const updateForm = (
    field,
    value
  ) => {
    setForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const updatePermission = (
    moduleKey,
    permissionKey,
    value
  ) => {
    setForm(
      (current) => ({
        ...current,
        permissions: {
          ...current.permissions,
          [moduleKey]: {
            ...current.permissions[
              moduleKey
            ],
            [permissionKey]:
              value,
          },
        },
      })
    );
  };

  const toggleModuleFullAccess = (
    moduleKey,
    value
  ) => {
    setForm(
      (current) => ({
        ...current,
        permissions: {
          ...current.permissions,
          [moduleKey]: {
            view: value,
            create: value,
            edit: value,
            delete: value,
            approve: value,
            export: value,
          },
        },
      })
    );
  };

  const createRole = () => {
    if (
      !form.name.trim()
    ) {
      return;
    }

    const newRole = {
      id: `ROLE-${String(
        roles.length + 1
      ).padStart(3, "0")}`,
      name:
        form.name.trim(),
      description:
        form.description.trim() ||
        "Custom ERP role.",
      users: 0,
      type: form.type,
      status: form.status,
      protected: false,
      permissions:
        clonePermissions(
          form.permissions
        ),
    };

    setRoles(
      (current) => [
        ...current,
        newRole,
      ]
    );

    setShowCreateModal(
      false
    );

    resetForm();

    showMessage(
      "New role created."
    );
  };

  const startEditing = (
    role
  ) => {
    setEditingRole(
      role
    );

    setForm({
      name: role.name,
      description:
        role.description,
      type: role.type,
      status:
        role.status,
      permissions:
        clonePermissions(
          role.permissions
        ),
    });
  };

  const saveEditedRole = () => {
    if (
      !editingRole ||
      !form.name.trim()
    ) {
      return;
    }

    setRoles(
      (current) =>
        current.map(
          (role) =>
            role.id ===
            editingRole.id
              ? {
                  ...role,
                  name:
                    form.name.trim(),
                  description:
                    form.description.trim(),
                  type:
                    form.type,
                  status:
                    form.status,
                  permissions:
                    clonePermissions(
                      form.permissions
                    ),
                }
              : role
        )
    );

    setEditingRole(
      null
    );

    resetForm();

    showMessage(
      "Role permissions updated."
    );
  };

  const duplicateRole = (
    role
  ) => {
    const duplicate = {
      ...role,
      id: `ROLE-${String(
        roles.length + 1
      ).padStart(3, "0")}`,
      name: `${role.name} Copy`,
      users: 0,
      protected: false,
      permissions:
        clonePermissions(
          role.permissions
        ),
    };

    setRoles(
      (current) => [
        ...current,
        duplicate,
      ]
    );

    showMessage(
      "Role duplicated."
    );
  };

  const confirmDelete = () => {
    if (
      !deleteRole ||
      deleteRole.protected
    ) {
      return;
    }

    setRoles(
      (current) =>
        current.filter(
          (role) =>
            role.id !==
            deleteRole.id
        )
    );

    setDeleteRole(null);

    showMessage(
      "Role removed."
    );
  };

  return (
    <div className="roles-permissions-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="roles-permissions-header">
        <div>
          <p className="roles-permissions-eyebrow">
            User Management
          </p>

          <h1>
            Roles & Permissions
          </h1>

          <p>
            Configure role-based access
            across ERP modules and define
            which users can view, create,
            edit, approve, delete or
            export operational data.
          </p>
        </div>

        <div className="roles-permissions-header-actions">
          <div className="roles-permissions-rbac-badge">
            <ShieldCheck
              size={16}
            />

            <div>
              <span>
                Access Model
              </span>

              <strong>
                Role-Based
              </strong>
            </div>
          </div>

          <button
            type="button"
            className="roles-permissions-primary-button"
            onClick={() => {
              resetForm();

              setShowCreateModal(
                true
              );
            }}
          >
            <Plus size={15} />
            Create Role
          </button>
        </div>
      </section>

      {/* ========================================
          KPIs
          ======================================== */}

      <section className="roles-permissions-kpi-grid">
        <KpiCard
          icon={
            <KeyRound size={20} />
          }
          label="Total Roles"
          value={roles.length}
          detail="Configured ERP roles"
          type="roles"
        />

        <KpiCard
          icon={
            <UserCheck
              size={20}
            />
          }
          label="Active Roles"
          value={activeRoles}
          detail="Available for assignment"
          type="active"
        />

        <KpiCard
          icon={
            <Users size={20} />
          }
          label="Assigned Users"
          value={
            totalAssignedUsers
          }
          detail="Role assignments"
          type="users"
        />

        <KpiCard
          icon={
            <LockKeyhole
              size={20}
            />
          }
          label="Privileged Roles"
          value={
            privilegedRoles
          }
          detail="Administrative access"
          type="privileged"
        />
      </section>

      {/* ========================================
          ROLE LIST
          ======================================== */}

      <section className="roles-permissions-panel">
        <div className="roles-permissions-panel-header">
          <div>
            <h2>
              Role Directory
            </h2>

            <p>
              Review role assignments,
              permission scope and
              account usage.
            </p>
          </div>

          <span>
            {
              filteredRoles.length
            }{" "}
            Roles
          </span>
        </div>

        <div className="roles-permissions-toolbar">
          <div className="roles-permissions-search">
            <Search
              size={16}
            />

            <input
              type="text"
              value={search}
              placeholder="Search role, type or description..."
              onChange={(
                event
              ) =>
                setSearch(
                  event.target.value
                )
              }
            />
          </div>

          <select
            value={typeFilter}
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

            <option value="System">
              System
            </option>

            <option value="Management">
              Management
            </option>

            <option value="Staff">
              Staff
            </option>

            <option value="Restricted">
              Restricted
            </option>
          </select>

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
          </select>
        </div>

        <div className="roles-permissions-role-grid">
          {filteredRoles.map(
            (role) => (
              <RoleCard
                key={role.id}
                role={role}
                onView={() =>
                  setSelectedRole(
                    role
                  )
                }
                onEdit={() =>
                  startEditing(
                    role
                  )
                }
                onDuplicate={() =>
                  duplicateRole(
                    role
                  )
                }
                onDelete={() =>
                  setDeleteRole(
                    role
                  )
                }
              />
            )
          )}
        </div>
      </section>

      {/* ========================================
          GOVERNANCE
          ======================================== */}

      <section className="roles-permissions-governance-grid">
        <GovernanceCard
          icon={
            <ShieldCheck
              size={18}
            />
          }
          title="Least Privilege"
          detail="Give users only the permissions required for their operational responsibility."
          type="good"
        />

        <GovernanceCard
          icon={
            <UserCog
              size={18}
            />
          }
          title="Role Assignment"
          detail="Assign permissions through roles instead of manually granting individual users unrelated access."
          type="good"
        />

        <GovernanceCard
          icon={
            <AlertTriangle
              size={18}
            />
          }
          title="Delete Permission"
          detail="Delete access should be restricted because ERP data normally requires traceability and audit history."
          type="warning"
        />

        <GovernanceCard
          icon={
            <LockKeyhole
              size={18}
            />
          }
          title="Backend Enforcement"
          detail="Every protected endpoint must verify the authenticated user's permissions server-side."
          type="information"
        />
      </section>

      {/* ========================================
          SECURITY NOTICE
          ======================================== */}

      <section className="roles-permissions-security-note">
        <ShieldCheck
          size={19}
        />

        <div>
          <strong>
            Permission Architecture
          </strong>

          <p>
            This page is currently a
            frontend permission model.
            Final authorization should
            store role-permission
            relationships in the
            database and verify them
            inside backend middleware
            before every protected API
            operation.
          </p>
        </div>

        <span>
          RBAC Ready
        </span>
      </section>

      {/* ========================================
          CREATE ROLE
          ======================================== */}

      {showCreateModal && (
        <RoleFormModal
          eyebrow="NEW ROLE"
          title="Create ERP Role"
          form={form}
          updateForm={
            updateForm
          }
          updatePermission={
            updatePermission
          }
          toggleModuleFullAccess={
            toggleModuleFullAccess
          }
          submitLabel="Create Role"
          submitIcon={
            <Plus size={14} />
          }
          onSubmit={
            createRole
          }
          onClose={() => {
            setShowCreateModal(
              false
            );

            resetForm();
          }}
        />
      )}

      {/* ========================================
          EDIT ROLE
          ======================================== */}

      {editingRole && (
        <RoleFormModal
          eyebrow="ROLE MANAGEMENT"
          title="Edit Role & Permissions"
          form={form}
          updateForm={
            updateForm
          }
          updatePermission={
            updatePermission
          }
          toggleModuleFullAccess={
            toggleModuleFullAccess
          }
          submitLabel="Save Changes"
          submitIcon={
            <Check size={14} />
          }
          onSubmit={
            saveEditedRole
          }
          onClose={() => {
            setEditingRole(
              null
            );

            resetForm();
          }}
        />
      )}

      {/* ========================================
          ROLE DETAILS
          ======================================== */}

      {selectedRole && (
        <div
          className="roles-permissions-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedRole(
                null
              );
            }
          }}
        >
          <div className="roles-permissions-modal large">
            <div className="roles-permissions-modal-header">
              <div>
                <p>
                  ROLE DETAILS
                </p>

                <h2>
                  {
                    selectedRole.name
                  }
                </h2>

                <span>
                  {
                    selectedRole.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedRole(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="roles-permissions-modal-body">
              <div className="roles-permissions-role-profile">
                <div
                  className={`roles-permissions-role-profile-icon ${selectedRole.type.toLowerCase()}`}
                >
                  <KeyRound
                    size={20}
                  />
                </div>

                <div>
                  <h3>
                    {
                      selectedRole.name
                    }
                  </h3>

                  <p>
                    {
                      selectedRole.description
                    }
                  </p>

                  <div className="roles-permissions-profile-badges">
                    <RoleTypeBadge
                      value={
                        selectedRole.type
                      }
                    />

                    <RoleStatus
                      value={
                        selectedRole.status
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="roles-permissions-detail-grid">
                <Detail
                  label="Assigned Users"
                  value={`${selectedRole.users} users`}
                />

                <Detail
                  label="Role Type"
                  value={
                    selectedRole.type
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedRole.status
                  }
                />

                <Detail
                  label="Protected Role"
                  value={
                    selectedRole.protected
                      ? "Yes"
                      : "No"
                  }
                />
              </div>

              <div className="roles-permissions-permission-preview">
                <div className="roles-permissions-permission-preview-header">
                  <div>
                    <h3>
                      Module Permissions
                    </h3>

                    <p>
                      Effective access for
                      this role.
                    </p>
                  </div>
                </div>

                <PermissionMatrix
                  permissions={
                    selectedRole.permissions
                  }
                  readOnly
                />
              </div>
            </div>

            <div className="roles-permissions-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedRole(
                    null
                  )
                }
              >
                Close
              </button>

              {!selectedRole.protected && (
                <button
                  type="button"
                  className="primary"
                  onClick={() => {
                    const role =
                      selectedRole;

                    setSelectedRole(
                      null
                    );

                    startEditing(
                      role
                    );
                  }}
                >
                  <Edit3
                    size={14}
                  />

                  Edit Role
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          DELETE ROLE
          ======================================== */}

      {deleteRole && (
        <div
          className="roles-permissions-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setDeleteRole(
                null
              );
            }
          }}
        >
          <div className="roles-permissions-modal small">
            <div className="roles-permissions-modal-header">
              <div>
                <p>
                  ROLE REMOVAL
                </p>

                <h2>
                  {deleteRole.protected
                    ? "Protected Role"
                    : "Remove Role?"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setDeleteRole(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="roles-permissions-modal-body">
              <div
                className={`roles-permissions-warning-box ${
                  deleteRole.protected
                    ? "protected"
                    : ""
                }`}
              >
                <AlertTriangle
                  size={20}
                />

                <div>
                  <strong>
                    {
                      deleteRole.name
                    }
                  </strong>

                  <p>
                    {deleteRole.protected
                      ? "This is a protected system role and should not be removed."
                      : deleteRole.users >
                        0
                      ? `This role currently has ${deleteRole.users} assigned users. Reassign those users before permanently removing the role in the final ERP.`
                      : "This custom role will be removed from the current frontend dataset."}
                  </p>
                </div>
              </div>
            </div>

            <div className="roles-permissions-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setDeleteRole(
                    null
                  )
                }
              >
                Cancel
              </button>

              {!deleteRole.protected && (
                <button
                  type="button"
                  className="danger"
                  onClick={
                    confirmDelete
                  }
                >
                  <Trash2
                    size={14}
                  />

                  Remove Role
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="roles-permissions-toast">
          <div>
            <Check size={16} />
          </div>

          <span>
            {toastMessage}
          </span>
        </div>
      )}
    </div>
  );
}

/* ========================================
   ROLE FORM MODAL
   ======================================== */

function RoleFormModal({
  eyebrow,
  title,
  form,
  updateForm,
  updatePermission,
  toggleModuleFullAccess,
  submitLabel,
  submitIcon,
  onSubmit,
  onClose,
}) {
  return (
    <div
      className="roles-permissions-modal-backdrop"
      onClick={(
        event
      ) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="roles-permissions-modal extra-large">
        <div className="roles-permissions-modal-header">
          <div>
            <p>
              {eyebrow}
            </p>

            <h2>
              {title}
            </h2>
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

        <div className="roles-permissions-modal-body">
          <div className="roles-permissions-form-grid">
            <FormField
              label="Role Name"
              value={
                form.name
              }
              placeholder="Enter role name"
              onChange={(
                value
              ) =>
                updateForm(
                  "name",
                  value
                )
              }
            />

            <SelectField
              label="Role Type"
              value={
                form.type
              }
              onChange={(
                value
              ) =>
                updateForm(
                  "type",
                  value
                )
              }
              options={[
                "Management",
                "Staff",
                "Restricted",
              ]}
            />

            <SelectField
              label="Role Status"
              value={
                form.status
              }
              onChange={(
                value
              ) =>
                updateForm(
                  "status",
                  value
                )
              }
              options={[
                "Active",
                "Inactive",
              ]}
            />

            <div className="roles-permissions-form-field full">
              <label>
                Description
              </label>

              <textarea
                value={
                  form.description
                }
                placeholder="Describe the responsibilities and purpose of this role..."
                onChange={(
                  event
                ) =>
                  updateForm(
                    "description",
                    event.target.value
                  )
                }
              />
            </div>
          </div>

          <div className="roles-permissions-form-section">
            <div className="roles-permissions-form-section-header">
              <div>
                <h3>
                  Module Permissions
                </h3>

                <p>
                  Configure exactly what
                  this role can perform
                  inside each ERP module.
                </p>
              </div>

              <ShieldCheck
                size={18}
              />
            </div>

            <PermissionMatrix
              permissions={
                form.permissions
              }
              updatePermission={
                updatePermission
              }
              toggleModuleFullAccess={
                toggleModuleFullAccess
              }
            />
          </div>

          <div className="roles-permissions-form-note">
            <LockKeyhole
              size={18}
            />

            <div>
              <strong>
                Permission Dependency
              </strong>

              <p>
                Actions such as create,
                edit, delete, approve and
                export should normally
                require View permission
                for the same module.
                Final validation must
                happen in backend
                authorization middleware.
              </p>
            </div>
          </div>
        </div>

        <div className="roles-permissions-modal-footer">
          <button
            type="button"
            onClick={
              onClose
            }
          >
            Cancel
          </button>

          <button
            type="button"
            className="primary"
            disabled={
              !form.name.trim()
            }
            onClick={
              onSubmit
            }
          >
            {submitIcon}
            {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ========================================
   PERMISSION MATRIX
   ======================================== */

function PermissionMatrix({
  permissions,
  updatePermission,
  toggleModuleFullAccess,
  readOnly = false,
}) {
  const permissionColumns = [
    {
      key: "view",
      label: "View",
    },
    {
      key: "create",
      label: "Create",
    },
    {
      key: "edit",
      label: "Edit",
    },
    {
      key: "delete",
      label: "Delete",
    },
    {
      key: "approve",
      label: "Approve",
    },
    {
      key: "export",
      label: "Export",
    },
  ];

  return (
    <div className="roles-permissions-matrix-wrapper">
      <table className="roles-permissions-matrix">
        <thead>
          <tr>
            <th>
              Module
            </th>

            {permissionColumns.map(
              (column) => (
                <th
                  key={
                    column.key
                  }
                >
                  {column.label}
                </th>
              )
            )}

            {!readOnly && (
              <th>
                Full
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {moduleDefinitions.map(
            (module) => {
              const modulePermissions =
                permissions[
                  module.key
                ] ||
                defaultPermissions[
                  module.key
                ];

              const allEnabled =
                permissionColumns.every(
                  (column) =>
                    Boolean(
                      modulePermissions[
                        column.key
                      ]
                    )
                );

              return (
                <tr
                  key={
                    module.key
                  }
                >
                  <td>
                    <div className="roles-permissions-module-cell">
                      <span className="roles-permissions-module-icon">
                        <KeyRound
                          size={13}
                        />
                      </span>

                      <strong>
                        {
                          module.label
                        }
                      </strong>
                    </div>
                  </td>

                  {permissionColumns.map(
                    (column) => (
                      <td
                        key={
                          column.key
                        }
                      >
                        {readOnly ? (
                          <PermissionIndicator
                            enabled={
                              modulePermissions[
                                column.key
                              ]
                            }
                          />
                        ) : (
                          <PermissionToggle
                            checked={
                              modulePermissions[
                                column.key
                              ]
                            }
                            onChange={(
                              value
                            ) =>
                              updatePermission(
                                module.key,
                                column.key,
                                value
                              )
                            }
                          />
                        )}
                      </td>
                    )
                  )}

                  {!readOnly && (
                    <td>
                      <PermissionToggle
                        checked={
                          allEnabled
                        }
                        onChange={(
                          value
                        ) =>
                          toggleModuleFullAccess(
                            module.key,
                            value
                          )
                        }
                        strong
                      />
                    </td>
                  )}
                </tr>
              );
            }
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ========================================
   ROLE CARD
   ======================================== */

function RoleCard({
  role,
  onView,
  onEdit,
  onDuplicate,
  onDelete,
}) {
  const enabledModules =
    moduleDefinitions.filter(
      (module) =>
        role.permissions[
          module.key
        ]?.view
    ).length;

  return (
    <div
      className={`roles-permissions-role-card ${role.type.toLowerCase()}`}
    >
      <div className="roles-permissions-role-card-top">
        <div className="roles-permissions-role-card-title">
          <div className="roles-permissions-role-icon">
            <KeyRound
              size={17}
            />
          </div>

          <div>
            <div className="roles-permissions-role-name-row">
              <h3>
                {role.name}
              </h3>

              {role.protected && (
                <span className="roles-permissions-protected-badge">
                  Protected
                </span>
              )}
            </div>

            <p>
              {role.id}
            </p>
          </div>
        </div>

        <RoleStatus
          value={role.status}
        />
      </div>

      <p className="roles-permissions-role-description">
        {role.description}
      </p>

      <div className="roles-permissions-role-stats">
        <div>
          <span>
            Assigned Users
          </span>

          <strong>
            {role.users}
          </strong>
        </div>

        <div>
          <span>
            Modules
          </span>

          <strong>
            {enabledModules}/
            {
              moduleDefinitions.length
            }
          </strong>
        </div>

        <div>
          <span>
            Type
          </span>

          <RoleTypeBadge
            value={role.type}
          />
        </div>
      </div>

      <div className="roles-permissions-role-actions">
        <button
          type="button"
          onClick={onView}
        >
          <Eye size={14} />
          View
        </button>

        {!role.protected && (
          <button
            type="button"
            onClick={onEdit}
          >
            <Edit3 size={14} />
            Edit
          </button>
        )}

        <button
          type="button"
          onClick={
            onDuplicate
          }
        >
          <Copy size={14} />
          Duplicate
        </button>

        {!role.protected && (
          <button
            type="button"
            className="danger"
            onClick={onDelete}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

/* ========================================
   PERMISSION TOGGLE
   ======================================== */

function PermissionToggle({
  checked,
  onChange,
  strong = false,
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`roles-permissions-toggle ${
        checked
          ? "active"
          : ""
      } ${
        strong
          ? "strong"
          : ""
      }`}
      onClick={() =>
        onChange(
          !checked
        )
      }
    >
      <span />
    </button>
  );
}

/* ========================================
   PERMISSION INDICATOR
   ======================================== */

function PermissionIndicator({
  enabled,
}) {
  return (
    <span
      className={`roles-permissions-indicator ${
        enabled
          ? "enabled"
          : "disabled"
      }`}
    >
      {enabled ? (
        <Check size={12} />
      ) : (
        <X size={12} />
      )}
    </span>
  );
}

/* ========================================
   KPI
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
      className={`roles-permissions-kpi-card ${type}`}
    >
      <div className="roles-permissions-kpi-icon">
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
   GOVERNANCE
   ======================================== */

function GovernanceCard({
  icon,
  title,
  detail,
  type,
}) {
  return (
    <div
      className={`roles-permissions-governance-card ${type}`}
    >
      <div className="roles-permissions-governance-icon">
        {icon}
      </div>

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {detail}
        </p>
      </div>
    </div>
  );
}

/* ========================================
   ROLE STATUS
   ======================================== */

function RoleStatus({
  value,
}) {
  return (
    <span
      className={`roles-permissions-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   ROLE TYPE
   ======================================== */

function RoleTypeBadge({
  value,
}) {
  return (
    <span
      className={`roles-permissions-type ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   FIELD
   ======================================== */

function FormField({
  label,
  value,
  placeholder,
  onChange,
}) {
  return (
    <div className="roles-permissions-form-field">
      <label>
        {label}
      </label>

      <input
        type="text"
        value={value}
        placeholder={
          placeholder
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
   SELECT
   ======================================== */

function SelectField({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div className="roles-permissions-form-field">
      <label>
        {label}
      </label>

      <div className="roles-permissions-select-field">
        <select
          value={value}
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
                key={option}
                value={option}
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
   DETAIL
   ======================================== */

function Detail({
  label,
  value,
}) {
  return (
    <div className="roles-permissions-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

export default RolesPermissionsPage;