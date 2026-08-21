import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  Check,
  ChevronDown,
  Edit3,
  Eye,
  Filter,
  KeyRound,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
  UserX,
  X,
} from "lucide-react";

import "../../styles/userManagement/UsersAccountsPage.css";

const initialUsers = [
  {
    id: "USR-001",
    userCode: "CPPL0104",
    name: "Administrator",
    email: "admin@cpplindustries.com",
    phone: "+91 98765 43210",
    department: "Management",
    role: "Administrator",
    status: "Active",
    accessLevel: "Full Access",
    lastActive: "Active now",
    joined: "12 Jan 2026",
  },
  {
    id: "USR-002",
    userCode: "PRD1024",
    name: "Production Manager",
    email: "production@cpplindustries.com",
    phone: "+91 99887 22331",
    department: "Production",
    role: "Production Manager",
    status: "Active",
    accessLevel: "Department Access",
    lastActive: "12 minutes ago",
    joined: "17 Jan 2026",
  },
  {
    id: "USR-003",
    userCode: "SAL2041",
    name: "Sales Manager",
    email: "sales@cpplindustries.com",
    phone: "+91 88776 12210",
    department: "Sales",
    role: "Sales Manager",
    status: "Active",
    accessLevel: "Department Access",
    lastActive: "38 minutes ago",
    joined: "20 Jan 2026",
  },
  {
    id: "USR-004",
    userCode: "INV3048",
    name: "Inventory Operator",
    email: "inventory@cpplindustries.com",
    phone: "+91 97654 44558",
    department: "Inventory",
    role: "Inventory Staff",
    status: "Active",
    accessLevel: "Limited Access",
    lastActive: "1 hour ago",
    joined: "28 Jan 2026",
  },
  {
    id: "USR-005",
    userCode: "PUR4062",
    name: "Purchase Executive",
    email: "purchase@cpplindustries.com",
    phone: "+91 90123 55661",
    department: "Purchase",
    role: "Purchase Staff",
    status: "Inactive",
    accessLevel: "Limited Access",
    lastActive: "3 days ago",
    joined: "04 Feb 2026",
  },
  {
    id: "USR-006",
    userCode: "PRD5074",
    name: "Machine Operator",
    email: "operator01@cpplindustries.com",
    phone: "+91 83201 55990",
    department: "Production",
    role: "Production Worker",
    status: "Active",
    accessLevel: "Restricted",
    lastActive: "2 hours ago",
    joined: "16 Feb 2026",
  },
  {
    id: "USR-007",
    userCode: "CRM6112",
    name: "CRM Executive",
    email: "crm@cpplindustries.com",
    phone: "+91 99090 13133",
    department: "CRM",
    role: "CRM Executive",
    status: "Active",
    accessLevel: "Department Access",
    lastActive: "45 minutes ago",
    joined: "02 Mar 2026",
  },
];

const blankUserForm = {
  name: "",
  email: "",
  phone: "",
  department: "Production",
  role: "Production Worker",
  accessLevel: "Restricted",
  status: "Active",
};

function UsersAccountsPage() {
  const [
    users,
    setUsers,
  ] = useState(
    initialUsers
  );

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    departmentFilter,
    setDepartmentFilter,
  ] = useState("All");

  const [
    roleFilter,
    setRoleFilter,
  ] = useState("All");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedUser,
    setSelectedUser,
  ] = useState(null);

  const [
    editingUser,
    setEditingUser,
  ] = useState(null);

  const [
    deleteUser,
    setDeleteUser,
  ] = useState(null);

  const [
    showCreateModal,
    setShowCreateModal,
  ] = useState(false);

  const [
    form,
    setForm,
  ] = useState(
    blankUserForm
  );

  const [
    showToast,
    setShowToast,
  ] = useState(false);

  const [
    toastMessage,
    setToastMessage,
  ] = useState("");

  const totalUsers =
    users.length;

  const activeUsers =
    users.filter(
      (user) =>
        user.status ===
        "Active"
    ).length;

  const inactiveUsers =
    users.filter(
      (user) =>
        user.status ===
        "Inactive"
    ).length;

  const fullAccessUsers =
    users.filter(
      (user) =>
        user.accessLevel ===
        "Full Access"
    ).length;

  const filteredUsers =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return users.filter(
        (user) => {
          const matchesSearch =
            !query ||
            [
              user.userCode,
              user.name,
              user.email,
              user.phone,
              user.department,
              user.role,
              user.status,
              user.accessLevel,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesDepartment =
            departmentFilter ===
              "All" ||
            user.department ===
              departmentFilter;

          const matchesRole =
            roleFilter === "All" ||
            user.role ===
              roleFilter;

          const matchesStatus =
            statusFilter ===
              "All" ||
            user.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesDepartment &&
            matchesRole &&
            matchesStatus
          );
        }
      );
    }, [
      users,
      search,
      departmentFilter,
      roleFilter,
      statusFilter,
    ]);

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
    setForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const resetForm = () => {
    setForm({
      ...blankUserForm,
    });
  };

  const generateUserCode = (
    department
  ) => {
    const prefixes = {
      Management: "MGT",
      Production: "PRD",
      Sales: "SAL",
      Inventory: "INV",
      Purchase: "PUR",
      CRM: "CRM",
      Accounts: "ACC",
      Dispatch: "DSP",
    };

    const prefix =
      prefixes[
        department
      ] || "USR";

    const number =
      String(
        Math.floor(
          1000 +
            Math.random() *
              8999
        )
      );

    return `${prefix}${number}`;
  };

  const createUser = () => {
    if (
      !form.name.trim() ||
      !form.email.trim()
    ) {
      return;
    }

    const newUser = {
      id: `USR-${String(
        users.length + 1
      ).padStart(3, "0")}`,
      userCode:
        generateUserCode(
          form.department
        ),
      name: form.name.trim(),
      email:
        form.email.trim(),
      phone:
        form.phone.trim() ||
        "Not added",
      department:
        form.department,
      role: form.role,
      status: form.status,
      accessLevel:
        form.accessLevel,
      lastActive:
        "Never signed in",
      joined:
        "21 Aug 2026",
    };

    setUsers(
      (current) => [
        newUser,
        ...current,
      ]
    );

    setShowCreateModal(
      false
    );

    resetForm();

    showMessage(
      "New ERP user created."
    );
  };

  const startEditing = (
    user
  ) => {
    setEditingUser(
      user
    );

    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      department:
        user.department,
      role: user.role,
      accessLevel:
        user.accessLevel,
      status: user.status,
    });
  };

  const saveEditedUser = () => {
    if (
      !editingUser ||
      !form.name.trim() ||
      !form.email.trim()
    ) {
      return;
    }

    setUsers(
      (current) =>
        current.map(
          (user) =>
            user.id ===
            editingUser.id
              ? {
                  ...user,
                  name:
                    form.name.trim(),
                  email:
                    form.email.trim(),
                  phone:
                    form.phone.trim() ||
                    "Not added",
                  department:
                    form.department,
                  role: form.role,
                  accessLevel:
                    form.accessLevel,
                  status:
                    form.status,
                }
              : user
        )
    );

    setEditingUser(
      null
    );

    resetForm();

    showMessage(
      "User account updated."
    );
  };

  const toggleUserStatus = (
    user
  ) => {
    const newStatus =
      user.status === "Active"
        ? "Inactive"
        : "Active";

    setUsers(
      (current) =>
        current.map(
          (item) =>
            item.id ===
            user.id
              ? {
                  ...item,
                  status:
                    newStatus,
                }
              : item
        )
    );

    showMessage(
      newStatus === "Active"
        ? "User account activated."
        : "User account deactivated."
    );
  };

  const confirmDelete = () => {
    if (!deleteUser) {
      return;
    }

    setUsers(
      (current) =>
        current.filter(
          (user) =>
            user.id !==
            deleteUser.id
        )
    );

    setDeleteUser(null);

    showMessage(
      "User account removed."
    );
  };

  return (
    <div className="users-accounts-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="users-accounts-header">
        <div>
          <p className="users-accounts-eyebrow">
            User Management
          </p>

          <h1>
            Users & Accounts
          </h1>

          <p>
            Create and manage ERP user
            accounts, departments,
            roles, account status,
            access levels and employee
            identity details.
          </p>
        </div>

        <div className="users-accounts-header-actions">
          <div className="users-accounts-access-indicator">
            <ShieldCheck
              size={16}
            />

            <div>
              <span>
                Account Control
              </span>

              <strong>
                Admin Managed
              </strong>
            </div>
          </div>

          <button
            type="button"
            className="users-accounts-primary-button"
            onClick={() => {
              resetForm();

              setShowCreateModal(
                true
              );
            }}
          >
            <UserPlus
              size={15}
            />

            Add User
          </button>
        </div>
      </section>

      {/* ========================================
          KPI GRID
          ======================================== */}

      <section className="users-accounts-kpi-grid">
        <KpiCard
          icon={
            <Users size={20} />
          }
          label="Total Accounts"
          value={
            totalUsers
          }
          detail="Registered ERP users"
          type="total"
        />

        <KpiCard
          icon={
            <UserCheck
              size={20}
            />
          }
          label="Active Accounts"
          value={
            activeUsers
          }
          detail="Currently enabled"
          type="active"
        />

        <KpiCard
          icon={
            <UserX size={20} />
          }
          label="Inactive Accounts"
          value={
            inactiveUsers
          }
          detail="Disabled or inactive"
          type="inactive"
        />

        <KpiCard
          icon={
            <KeyRound
              size={20}
            />
          }
          label="Full Access"
          value={
            fullAccessUsers
          }
          detail="Complete ERP permission"
          type="privileged"
        />
      </section>

      {/* ========================================
          USER DIRECTORY
          ======================================== */}

      <section className="users-accounts-panel">
        <div className="users-accounts-panel-header">
          <div>
            <h2>
              ERP User Accounts
            </h2>

            <p>
              Search, filter and manage
              all internal application
              users.
            </p>
          </div>

          <span>
            {
              filteredUsers.length
            }{" "}
            Results
          </span>
        </div>

        {/* ========================================
            FILTER TOOLBAR
            ======================================== */}

        <div className="users-accounts-toolbar">
          <div className="users-accounts-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              placeholder="Search name, user ID, email, role or department..."
              onChange={(
                event
              ) =>
                setSearch(
                  event.target.value
                )
              }
            />
          </div>

          <div className="users-accounts-filter-group">
            <div className="users-accounts-select-wrapper">
              <Filter
                size={14}
              />

              <select
                value={
                  departmentFilter
                }
                onChange={(
                  event
                ) =>
                  setDepartmentFilter(
                    event.target.value
                  )
                }
              >
                <option value="All">
                  All Departments
                </option>

                <option value="Management">
                  Management
                </option>

                <option value="Production">
                  Production
                </option>

                <option value="Sales">
                  Sales
                </option>

                <option value="Inventory">
                  Inventory
                </option>

                <option value="Purchase">
                  Purchase
                </option>

                <option value="CRM">
                  CRM
                </option>
              </select>
            </div>

            <select
              value={
                roleFilter
              }
              onChange={(
                event
              ) =>
                setRoleFilter(
                  event.target.value
                )
              }
            >
              <option value="All">
                All Roles
              </option>

              <option value="Administrator">
                Administrator
              </option>

              <option value="Production Manager">
                Production Manager
              </option>

              <option value="Production Worker">
                Production Worker
              </option>

              <option value="Sales Manager">
                Sales Manager
              </option>

              <option value="Inventory Staff">
                Inventory Staff
              </option>

              <option value="Purchase Staff">
                Purchase Staff
              </option>

              <option value="CRM Executive">
                CRM Executive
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
        </div>

        {/* ========================================
            TABLE
            ======================================== */}

        <div className="users-accounts-table-wrapper">
          <table className="users-accounts-table">
            <thead>
              <tr>
                <th>
                  User
                </th>

                <th>
                  User ID
                </th>

                <th>
                  Department
                </th>

                <th>
                  Role
                </th>

                <th>
                  Access
                </th>

                <th>
                  Status
                </th>

                <th>
                  Last Active
                </th>

                <th>
                  Joined
                </th>

                <th>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map(
                (user) => (
                  <tr
                    key={
                      user.id
                    }
                  >
                    <td>
                      <div className="users-accounts-user-cell">
                        <div className="users-accounts-avatar">
                          {getInitials(
                            user.name
                          )}
                        </div>

                        <div>
                          <strong>
                            {
                              user.name
                            }
                          </strong>

                          <span>
                            {
                              user.email
                            }
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <strong className="users-accounts-code">
                        {
                          user.userCode
                        }
                      </strong>
                    </td>

                    <td>
                      {
                        user.department
                      }
                    </td>

                    <td>
                      {
                        user.role
                      }
                    </td>

                    <td>
                      <AccessBadge
                        value={
                          user.accessLevel
                        }
                      />
                    </td>

                    <td>
                      <AccountStatus
                        value={
                          user.status
                        }
                      />
                    </td>

                    <td>
                      {
                        user.lastActive
                      }
                    </td>

                    <td>
                      {
                        user.joined
                      }
                    </td>

                    <td>
                      <div className="users-accounts-actions">
                        <button
                          type="button"
                          aria-label="View user"
                          onClick={() =>
                            setSelectedUser(
                              user
                            )
                          }
                        >
                          <Eye
                            size={14}
                          />
                        </button>

                        <button
                          type="button"
                          aria-label="Edit user"
                          onClick={() =>
                            startEditing(
                              user
                            )
                          }
                        >
                          <Edit3
                            size={14}
                          />
                        </button>

                        <button
                          type="button"
                          aria-label={
                            user.status ===
                            "Active"
                              ? "Deactivate user"
                              : "Activate user"
                          }
                          onClick={() =>
                            toggleUserStatus(
                              user
                            )
                          }
                        >
                          {user.status ===
                          "Active" ? (
                            <UserX
                              size={14}
                            />
                          ) : (
                            <UserCheck
                              size={14}
                            />
                          )}
                        </button>

                        <button
                          type="button"
                          className="danger"
                          aria-label="Delete user"
                          onClick={() =>
                            setDeleteUser(
                              user
                            )
                          }
                        >
                          <Trash2
                            size={14}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>

          {filteredUsers.length ===
            0 && (
            <div className="users-accounts-empty-state">
              <Search size={26} />

              <strong>
                No users found
              </strong>

              <p>
                Try changing your search
                text or account filters.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ========================================
          MANAGEMENT SUMMARY
          ======================================== */}

      <section className="users-accounts-bottom-grid">
        <div className="users-accounts-summary-card">
          <div className="users-accounts-summary-icon">
            <UserCog
              size={20}
            />
          </div>

          <div>
            <span>
              Account Administration
            </span>

            <strong>
              Centralized User Control
            </strong>

            <p>
              Administrators can create,
              update, activate and
              deactivate internal ERP
              users from one management
              area.
            </p>
          </div>
        </div>

        <div className="users-accounts-summary-card">
          <div className="users-accounts-summary-icon">
            <KeyRound
              size={20}
            />
          </div>

          <div>
            <span>
              Access Assignment
            </span>

            <strong>
              Role-Based Permission
            </strong>

            <p>
              User accounts should
              receive access from assigned
              roles and backend
              permissions rather than
              frontend-only controls.
            </p>
          </div>
        </div>

        <div className="users-accounts-summary-card">
          <div className="users-accounts-summary-icon">
            <ShieldCheck
              size={20}
            />
          </div>

          <div>
            <span>
              Security
            </span>

            <strong>
              Server-Side Enforcement
            </strong>

            <p>
              Authentication,
              authorization and
              privileged actions must be
              verified on every protected
              backend request.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          CREATE USER MODAL
          ======================================== */}

      {showCreateModal && (
        <UserFormModal
          title="Create User Account"
          eyebrow="NEW ERP USER"
          form={form}
          updateForm={
            updateForm
          }
          onClose={() => {
            setShowCreateModal(
              false
            );

            resetForm();
          }}
          submitLabel="Create User"
          submitIcon={
            <Plus size={14} />
          }
          onSubmit={
            createUser
          }
        />
      )}

      {/* ========================================
          EDIT USER MODAL
          ======================================== */}

      {editingUser && (
        <UserFormModal
          title="Edit User Account"
          eyebrow="ACCOUNT MANAGEMENT"
          form={form}
          updateForm={
            updateForm
          }
          onClose={() => {
            setEditingUser(
              null
            );

            resetForm();
          }}
          submitLabel="Save Changes"
          submitIcon={
            <Check size={14} />
          }
          onSubmit={
            saveEditedUser
          }
        />
      )}

      {/* ========================================
          USER DETAIL MODAL
          ======================================== */}

      {selectedUser && (
        <div
          className="users-accounts-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedUser(
                null
              );
            }
          }}
        >
          <div className="users-accounts-modal">
            <div className="users-accounts-modal-header">
              <div>
                <p>
                  USER ACCOUNT
                </p>

                <h2>
                  {
                    selectedUser.name
                  }
                </h2>

                <span>
                  {
                    selectedUser.userCode
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedUser(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="users-accounts-modal-body">
              <div className="users-accounts-profile">
                <div className="users-accounts-profile-avatar">
                  {getInitials(
                    selectedUser.name
                  )}
                </div>

                <div>
                  <h3>
                    {
                      selectedUser.name
                    }
                  </h3>

                  <p>
                    {
                      selectedUser.email
                    }
                  </p>

                  <AccountStatus
                    value={
                      selectedUser.status
                    }
                  />
                </div>
              </div>

              <div className="users-accounts-detail-grid">
                <Detail
                  label="User ID"
                  value={
                    selectedUser.userCode
                  }
                />

                <Detail
                  label="Email"
                  value={
                    selectedUser.email
                  }
                />

                <Detail
                  label="Phone"
                  value={
                    selectedUser.phone
                  }
                />

                <Detail
                  label="Department"
                  value={
                    selectedUser.department
                  }
                />

                <Detail
                  label="Role"
                  value={
                    selectedUser.role
                  }
                />

                <Detail
                  label="Access Level"
                  value={
                    selectedUser.accessLevel
                  }
                />

                <Detail
                  label="Last Active"
                  value={
                    selectedUser.lastActive
                  }
                />

                <Detail
                  label="Joined"
                  value={
                    selectedUser.joined
                  }
                />
              </div>

              <div className="users-accounts-security-note">
                <ShieldCheck
                  size={18}
                />

                <div>
                  <strong>
                    Account Security
                  </strong>

                  <p>
                    Passwords,
                    authentication,
                    sessions and
                    permissions should
                    eventually come from
                    the backend
                    authentication and
                    authorization system.
                  </p>
                </div>
              </div>
            </div>

            <div className="users-accounts-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedUser(
                    null
                  )
                }
              >
                Close
              </button>

              <button
                type="button"
                className="primary"
                onClick={() => {
                  const user =
                    selectedUser;

                  setSelectedUser(
                    null
                  );

                  startEditing(
                    user
                  );
                }}
              >
                <Edit3
                  size={14}
                />

                Edit Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          DELETE CONFIRMATION
          ======================================== */}

      {deleteUser && (
        <div
          className="users-accounts-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setDeleteUser(
                null
              );
            }
          }}
        >
          <div className="users-accounts-modal small">
            <div className="users-accounts-modal-header">
              <div>
                <p>
                  ACCOUNT REMOVAL
                </p>

                <h2>
                  Remove User?
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setDeleteUser(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="users-accounts-modal-body">
              <div className="users-accounts-danger-box">
                <AlertTriangle
                  size={20}
                />

                <div>
                  <strong>
                    {
                      deleteUser.name
                    }
                  </strong>

                  <p>
                    This action removes
                    the account from the
                    current frontend
                    dataset. In the final
                    ERP, deletion should
                    normally be replaced
                    by controlled
                    deactivation and
                    audit logging.
                  </p>
                </div>
              </div>
            </div>

            <div className="users-accounts-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setDeleteUser(
                    null
                  )
                }
              >
                Cancel
              </button>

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

                Remove User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="users-accounts-toast">
          <div>
            <Check
              size={16}
            />
          </div>

          <span>
            {toastMessage}
          </span>
        </div>
      )}
    </div>
  );
}

function UserFormModal({
  title,
  eyebrow,
  form,
  updateForm,
  onClose,
  submitLabel,
  submitIcon,
  onSubmit,
}) {
  return (
    <div
      className="users-accounts-modal-backdrop"
      onClick={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      <div className="users-accounts-modal large">
        <div className="users-accounts-modal-header">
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

        <div className="users-accounts-modal-body">
          <div className="users-accounts-form-grid">
            <FormField
              label="Full Name"
              value={
                form.name
              }
              placeholder="Enter employee name"
              onChange={(
                value
              ) =>
                updateForm(
                  "name",
                  value
                )
              }
            />

            <FormField
              label="Email Address"
              value={
                form.email
              }
              placeholder="employee@company.com"
              onChange={(
                value
              ) =>
                updateForm(
                  "email",
                  value
                )
              }
              icon={
                <Mail
                  size={14}
                />
              }
            />

            <FormField
              label="Phone Number"
              value={
                form.phone
              }
              placeholder="+91 ..."
              onChange={(
                value
              ) =>
                updateForm(
                  "phone",
                  value
                )
              }
            />

            <SelectField
              label="Department"
              value={
                form.department
              }
              onChange={(
                value
              ) =>
                updateForm(
                  "department",
                  value
                )
              }
              options={[
                "Management",
                "Production",
                "Sales",
                "Inventory",
                "Purchase",
                "CRM",
                "Accounts",
                "Dispatch",
              ]}
            />

            <SelectField
              label="Role"
              value={
                form.role
              }
              onChange={(
                value
              ) =>
                updateForm(
                  "role",
                  value
                )
              }
              options={[
                "Administrator",
                "Production Manager",
                "Production Worker",
                "Sales Manager",
                "Sales Executive",
                "Inventory Staff",
                "Purchase Staff",
                "CRM Executive",
                "Accounts Staff",
                "Dispatch Staff",
              ]}
            />

            <SelectField
              label="Access Level"
              value={
                form.accessLevel
              }
              onChange={(
                value
              ) =>
                updateForm(
                  "accessLevel",
                  value
                )
              }
              options={[
                "Full Access",
                "Department Access",
                "Limited Access",
                "Restricted",
              ]}
            />

            <SelectField
              label="Account Status"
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
          </div>

          <div className="users-accounts-form-info">
            <ShieldCheck
              size={18}
            />

            <div>
              <strong>
                Access Assignment
              </strong>

              <p>
                The selected role and
                access level are temporary
                frontend values. Final
                module permissions should
                be resolved from backend
                role-permission records.
              </p>
            </div>
          </div>
        </div>

        <div className="users-accounts-modal-footer">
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
              !form.name.trim() ||
              !form.email.trim()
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

function FormField({
  label,
  value,
  placeholder,
  onChange,
  icon,
}) {
  return (
    <div className="users-accounts-form-field">
      <label>
        {label}
      </label>

      <div
        className={`users-accounts-input ${
          icon ? "with-icon" : ""
        }`}
      >
        {icon}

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
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div className="users-accounts-form-field">
      <label>
        {label}
      </label>

      <div className="users-accounts-select-field">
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

function KpiCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`users-accounts-kpi-card ${type}`}
    >
      <div className="users-accounts-kpi-icon">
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

function AccountStatus({
  value,
}) {
  return (
    <span
      className={`users-accounts-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

function AccessBadge({
  value,
}) {
  const className =
    value
      .toLowerCase()
      .replaceAll(
        " ",
        "-"
      );

  return (
    <span
      className={`users-accounts-access ${className}`}
    >
      {value}
    </span>
  );
}

function Detail({
  label,
  value,
}) {
  return (
    <div className="users-accounts-detail">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}

function getInitials(
  name
) {
  if (!name) {
    return "U";
  }

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) =>
      word
        .charAt(0)
        .toUpperCase()
    )
    .join("");
}

export default UsersAccountsPage;