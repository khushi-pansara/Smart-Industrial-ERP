import {
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Eye,
  KeyRound,
  LockKeyhole,
  Mail,
  MoreHorizontal,
  Search,
  ShieldCheck,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
  UserX,
  X,
} from "lucide-react";

import "../../styles/userManagement/UserManagementOverviewPage.css";

/* ========================================
   USERS
   ======================================== */

const initialUsers = [
  {
    id: "USR-001",
    userCode: "CPPL0104",
    name: "Administrator",
    email: "admin@cpplindustries.com",
    department: "Management",
    role: "Administrator",
    status: "Active",
    lastActive: "Active now",
    accessLevel: "Full Access",
  },
  {
    id: "USR-002",
    userCode: "PRD1024",
    name: "Production Manager",
    email: "production@cpplindustries.com",
    department: "Production",
    role: "Production Manager",
    status: "Active",
    lastActive: "12 minutes ago",
    accessLevel: "Department Access",
  },
  {
    id: "USR-003",
    userCode: "SAL2041",
    name: "Sales Manager",
    email: "sales@cpplindustries.com",
    department: "Sales",
    role: "Sales Manager",
    status: "Active",
    lastActive: "38 minutes ago",
    accessLevel: "Department Access",
  },
  {
    id: "USR-004",
    userCode: "INV3048",
    name: "Inventory Operator",
    email: "inventory@cpplindustries.com",
    department: "Inventory",
    role: "Inventory Staff",
    status: "Active",
    lastActive: "1 hour ago",
    accessLevel: "Limited Access",
  },
  {
    id: "USR-005",
    userCode: "PUR4062",
    name: "Purchase Executive",
    email: "purchase@cpplindustries.com",
    department: "Purchase",
    role: "Purchase Staff",
    status: "Inactive",
    lastActive: "3 days ago",
    accessLevel: "Limited Access",
  },
  {
    id: "USR-006",
    userCode: "PRD5074",
    name: "Machine Operator",
    email: "operator01@cpplindustries.com",
    department: "Production",
    role: "Production Worker",
    status: "Active",
    lastActive: "2 hours ago",
    accessLevel: "Restricted",
  },
];

/* ========================================
   ROLES
   ======================================== */

const roleSummary = [
  {
    role: "Administrator",
    users: 1,
    permission: "Full ERP Access",
    type: "critical",
  },
  {
    role: "Production Manager",
    users: 2,
    permission: "Production + Inventory",
    type: "management",
  },
  {
    role: "Sales Manager",
    users: 2,
    permission: "Sales + CRM",
    type: "management",
  },
  {
    role: "Department Staff",
    users: 7,
    permission: "Assigned Modules",
    type: "standard",
  },
  {
    role: "Production Worker",
    users: 9,
    permission: "Restricted Operations",
    type: "restricted",
  },
];

/* ========================================
   ACCESS REQUESTS
   ======================================== */

const accessRequests = [
  {
    id: "AR-1028",
    name: "Ravi Shah",
    department: "Production",
    requestedRole: "Production Worker",
    requestedAt: "Today, 10:42 AM",
    priority: "Normal",
  },
  {
    id: "AR-1027",
    name: "Mehul Patel",
    department: "Inventory",
    requestedRole: "Inventory Staff",
    requestedAt: "Today, 09:18 AM",
    priority: "Normal",
  },
  {
    id: "AR-1026",
    name: "Amit Desai",
    department: "Sales",
    requestedRole: "Sales Executive",
    requestedAt: "Yesterday, 04:35 PM",
    priority: "Review",
  },
];

/* ========================================
   ACTIVITY
   ======================================== */

const userActivity = [
  {
    id: "ACT-001",
    title: "Production Manager signed in",
    detail:
      "Successful login from an approved device.",
    time: "12 min ago",
    type: "login",
  },
  {
    id: "ACT-002",
    title: "User permission updated",
    detail:
      "Inventory access modified for USR-004.",
    time: "36 min ago",
    type: "permission",
  },
  {
    id: "ACT-003",
    title: "New access request received",
    detail:
      "Ravi Shah requested Production Worker access.",
    time: "1 hr ago",
    type: "request",
  },
  {
    id: "ACT-004",
    title: "Inactive account detected",
    detail:
      "PUR4062 has not signed in during the recent period.",
    time: "3 hrs ago",
    type: "warning",
  },
  {
    id: "ACT-005",
    title: "Role assignment completed",
    detail:
      "Production Worker role assigned to an approved employee.",
    time: "Yesterday",
    type: "permission",
  },
];

/* ========================================
   USER MANAGEMENT OVERVIEW
   ======================================== */

function UserManagementOverviewPage() {
  const [
    users,
  ] = useState(
    initialUsers
  );

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    statusFilter,
    setStatusFilter,
  ] = useState("All");

  const [
    selectedUser,
    setSelectedUser,
  ] = useState(null);

  const [
    selectedRequest,
    setSelectedRequest,
  ] = useState(null);

  const [
    showRequestModal,
    setShowRequestModal,
  ] = useState(false);

  const [
    requestStatus,
    setRequestStatus,
  ] = useState(
    accessRequests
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
     CALCULATIONS
     ======================================== */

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

  const totalRoles =
    roleSummary.length;

  const pendingRequests =
    requestStatus.length;

  const restrictedUsers =
    users.filter(
      (user) =>
        user.accessLevel ===
        "Restricted"
    ).length;

  /* ========================================
     FILTERING
     ======================================== */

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
              user.department,
              user.role,
              user.status,
              user.accessLevel,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            statusFilter ===
              "All" ||
            user.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      users,
      search,
      statusFilter,
    ]);

  /* ========================================
     REQUEST ACTIONS
     ======================================== */

  const openRequest = (
    request
  ) => {
    setSelectedRequest(
      request
    );

    setShowRequestModal(
      true
    );
  };

  const completeRequest = (
    action
  ) => {
    if (!selectedRequest) {
      return;
    }

    setRequestStatus(
      (current) =>
        current.filter(
          (request) =>
            request.id !==
            selectedRequest.id
        )
    );

    const message =
      action === "approve"
        ? `${selectedRequest.name}'s access request approved.`
        : `${selectedRequest.name}'s access request rejected.`;

    setToastMessage(
      message
    );

    setShowRequestModal(
      false
    );

    setSelectedRequest(
      null
    );

    setShowToast(true);

    window.setTimeout(
      () => {
        setShowToast(false);
      },
      2200
    );
  };

  return (
    <div className="user-management-overview-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="user-management-overview-header">
        <div>
          <p className="user-management-overview-eyebrow">
            User Management
          </p>

          <h1>
            User Overview
          </h1>

          <p>
            Monitor ERP users,
            roles, access levels,
            account status,
            pending access requests
            and important user
            activity across the
            organization.
          </p>
        </div>

        <div className="user-management-overview-header-actions">
          <div className="user-management-overview-security-badge">
            <ShieldCheck
              size={16}
            />

            <div>
              <span>
                Access Security
              </span>

              <strong>
                Protected
              </strong>
            </div>
          </div>

          <button
            type="button"
            className="user-management-primary-button"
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

      <section className="user-management-kpi-grid">
        <KpiCard
          icon={
            <Users size={20} />
          }
          label="Total Users"
          value={
            totalUsers
          }
          detail="Registered ERP accounts"
          type="users"
        />

        <KpiCard
          icon={
            <UserCheck
              size={20}
            />
          }
          label="Active Users"
          value={
            activeUsers
          }
          detail="Currently enabled accounts"
          type="active"
        />

        <KpiCard
          icon={
            <UserX size={20} />
          }
          label="Inactive Users"
          value={
            inactiveUsers
          }
          detail="Disabled or inactive accounts"
          type="inactive"
        />

        <KpiCard
          icon={
            <UserCog size={20} />
          }
          label="Defined Roles"
          value={
            totalRoles
          }
          detail="Configured access roles"
          type="roles"
        />

        <KpiCard
          icon={
            <Clock3 size={20} />
          }
          label="Pending Requests"
          value={
            pendingRequests
          }
          detail="Waiting for administrator review"
          type="requests"
        />

        <KpiCard
          icon={
            <LockKeyhole
              size={20}
            />
          }
          label="Restricted Users"
          value={
            restrictedUsers
          }
          detail="Limited operational access"
          type="restricted"
        />
      </section>

      {/* ========================================
          USER DIRECTORY
          ======================================== */}

      <section className="user-management-panel">
        <div className="user-management-panel-header">
          <div>
            <h2>
              User Directory
            </h2>

            <p>
              Review recently configured
              users, departments, roles
              and account access.
            </p>
          </div>

          <span>
            {
              filteredUsers.length
            }{" "}
            Users
          </span>
        </div>

        <div className="user-management-toolbar">
          <div className="user-management-search">
            <Search
              size={16}
            />

            <input
              type="text"
              value={search}
              placeholder="Search user, ID, role, department or access..."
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

        <div className="user-management-table-wrapper">
          <table className="user-management-table">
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
                  Access Level
                </th>

                <th>
                  Status
                </th>

                <th>
                  Last Active
                </th>

                <th>
                  Action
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
                      <div className="user-management-user-cell">
                        <div className="user-management-user-avatar">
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
                      <strong className="user-management-code">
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
                      <button
                        type="button"
                        className="user-management-view-button"
                        onClick={() =>
                          setSelectedUser(
                            user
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
            </tbody>
          </table>
        </div>
      </section>

      {/* ========================================
          ROLES + ACCESS REQUESTS
          ======================================== */}

      <section className="user-management-double-grid">
        {/* ========================================
            ROLES
            ======================================== */}

        <div className="user-management-panel">
          <div className="user-management-panel-header">
            <div>
              <h2>
                Roles & Access
              </h2>

              <p>
                Current role distribution
                and authorization scope.
              </p>
            </div>

            <span>
              {
                roleSummary.length
              }{" "}
              Roles
            </span>
          </div>

          <div className="user-management-role-list">
            {roleSummary.map(
              (role) => (
                <div
                  key={
                    role.role
                  }
                  className="user-management-role-item"
                >
                  <div
                    className={`user-management-role-icon ${role.type}`}
                  >
                    <KeyRound
                      size={16}
                    />
                  </div>

                  <div className="user-management-role-content">
                    <div className="user-management-role-top">
                      <div>
                        <strong>
                          {
                            role.role
                          }
                        </strong>

                        <span>
                          {
                            role.permission
                          }
                        </span>
                      </div>

                      <div className="user-management-role-count">
                        {
                          role.users
                        }
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          <button
            type="button"
            className="user-management-panel-link"
          >
            Manage Roles & Permissions

            <ChevronRight
              size={14}
            />
          </button>
        </div>

        {/* ========================================
            REQUESTS
            ======================================== */}

        <div className="user-management-panel">
          <div className="user-management-panel-header">
            <div>
              <h2>
                Access Requests
              </h2>

              <p>
                Requests awaiting
                administrator review.
              </p>
            </div>

            <span>
              {
                requestStatus.length
              }{" "}
              Pending
            </span>
          </div>

          {requestStatus.length >
          0 ? (
            <div className="user-management-request-list">
              {requestStatus.map(
                (request) => (
                  <button
                    type="button"
                    key={
                      request.id
                    }
                    className="user-management-request-item"
                    onClick={() =>
                      openRequest(
                        request
                      )
                    }
                  >
                    <div className="user-management-request-avatar">
                      {getInitials(
                        request.name
                      )}
                    </div>

                    <div className="user-management-request-content">
                      <div className="user-management-request-top">
                        <strong>
                          {
                            request.name
                          }
                        </strong>

                        <span
                          className={
                            request.priority ===
                            "Review"
                              ? "review"
                              : ""
                          }
                        >
                          {
                            request.priority
                          }
                        </span>
                      </div>

                      <p>
                        {
                          request.department
                        }
                        {" • "}
                        {
                          request.requestedRole
                        }
                      </p>

                      <small>
                        {
                          request.requestedAt
                        }
                      </small>
                    </div>

                    <ChevronRight
                      size={15}
                    />
                  </button>
                )
              )}
            </div>
          ) : (
            <div className="user-management-empty-state">
              <CheckCircle2
                size={25}
              />

              <strong>
                All caught up
              </strong>

              <p>
                No pending access
                requests require review.
              </p>
            </div>
          )}

          <button
            type="button"
            className="user-management-panel-link"
          >
            View All Access Requests

            <ChevronRight
              size={14}
            />
          </button>
        </div>
      </section>

      {/* ========================================
          ACCESS HEALTH
          ======================================== */}

      <section className="user-management-panel">
        <div className="user-management-panel-header">
          <div>
            <h2>
              Access Governance
            </h2>

            <p>
              Quick checks for common
              authorization and account
              management risks.
            </p>
          </div>

          <ShieldCheck
            size={18}
          />
        </div>

        <div className="user-management-governance-grid">
          <GovernanceCard
            icon={
              <ShieldCheck
                size={18}
              />
            }
            title="Administrative Access"
            value="1 Account"
            description="Only designated administrators currently have complete ERP access."
            type="good"
          />

          <GovernanceCard
            icon={
              <UserCheck
                size={18}
              />
            }
            title="Role Assignment"
            value="Configured"
            description="Active accounts have an assigned operational role."
            type="good"
          />

          <GovernanceCard
            icon={
              <UserX
                size={18}
              />
            }
            title="Inactive Account"
            value={`${inactiveUsers} Review`}
            description="Inactive accounts should periodically be reviewed and disabled when no longer required."
            type={
              inactiveUsers > 0
                ? "warning"
                : "good"
            }
          />

          <GovernanceCard
            icon={
              <AlertTriangle
                size={18}
              />
            }
            title="Pending Requests"
            value={
              pendingRequests
            }
            description="Access should be granted only after role and department verification."
            type={
              pendingRequests > 0
                ? "warning"
                : "good"
            }
          />
        </div>
      </section>

      {/* ========================================
          USER ACTIVITY
          ======================================== */}

      <section className="user-management-panel">
        <div className="user-management-panel-header">
          <div>
            <h2>
              Recent User Activity
            </h2>

            <p>
              Important user,
              authorization and access
              events.
            </p>
          </div>

          <span>
            Recent
          </span>
        </div>

        <div className="user-management-activity-list">
          {userActivity.map(
            (activity) => (
              <ActivityItem
                key={
                  activity.id
                }
                activity={
                  activity
                }
              />
            )
          )}
        </div>
      </section>

      {/* ========================================
          SECURITY NOTICE
          ======================================== */}

      <section className="user-management-security-note">
        <ShieldCheck
          size={19}
        />

        <div>
          <strong>
            Role-Based Access Control
          </strong>

          <p>
            Frontend visibility alone
            must never determine ERP
            permissions. The backend
            must verify the authenticated
            user's role and permissions
            for every protected API
            request and sensitive action.
          </p>
        </div>

        <span>
          Backend Enforced
        </span>
      </section>

      {/* ========================================
          USER DETAIL MODAL
          ======================================== */}

      {selectedUser && (
        <div
          className="user-management-modal-backdrop"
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
          <div className="user-management-modal">
            <div className="user-management-modal-header">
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

            <div className="user-management-modal-body">
              <div className="user-management-profile-card">
                <div className="user-management-profile-avatar">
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

              <div className="user-management-detail-grid">
                <Detail
                  label="User ID"
                  value={
                    selectedUser.userCode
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
                  label="Account Status"
                  value={
                    selectedUser.status
                  }
                />

                <Detail
                  label="Last Activity"
                  value={
                    selectedUser.lastActive
                  }
                />
              </div>

              <div className="user-management-modal-info">
                <LockKeyhole
                  size={18}
                />

                <div>
                  <strong>
                    Authorization
                  </strong>

                  <p>
                    This user's final
                    access should be
                    calculated from
                    backend role and
                    permission data
                    rather than hardcoded
                    frontend values.
                  </p>
                </div>
              </div>
            </div>

            <div className="user-management-modal-footer">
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
              >
                <UserCog
                  size={14}
                />

                Manage User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          REQUEST MODAL
          ======================================== */}

      {showRequestModal &&
        selectedRequest && (
          <div
            className="user-management-modal-backdrop"
            onClick={(
              event
            ) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                setShowRequestModal(
                  false
                );
              }
            }}
          >
            <div className="user-management-modal small">
              <div className="user-management-modal-header">
                <div>
                  <p>
                    ACCESS REQUEST
                  </p>

                  <h2>
                    Review Request
                  </h2>

                  <span>
                    {
                      selectedRequest.id
                    }
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowRequestModal(
                      false
                    )
                  }
                >
                  <X
                    size={18}
                  />
                </button>
              </div>

              <div className="user-management-modal-body">
                <div className="user-management-request-review">
                  <div className="user-management-request-review-avatar">
                    {getInitials(
                      selectedRequest.name
                    )}
                  </div>

                  <div>
                    <strong>
                      {
                        selectedRequest.name
                      }
                    </strong>

                    <p>
                      {
                        selectedRequest.department
                      }
                    </p>
                  </div>
                </div>

                <div className="user-management-detail-grid">
                  <Detail
                    label="Requested Role"
                    value={
                      selectedRequest.requestedRole
                    }
                  />

                  <Detail
                    label="Requested"
                    value={
                      selectedRequest.requestedAt
                    }
                  />
                </div>

                <div className="user-management-request-warning">
                  <AlertTriangle
                    size={18}
                  />

                  <div>
                    <strong>
                      Review Required
                    </strong>

                    <p>
                      Confirm the
                      employee's identity,
                      department and
                      required role before
                      granting ERP access.
                    </p>
                  </div>
                </div>
              </div>

              <div className="user-management-modal-footer">
                <button
                  type="button"
                  onClick={() =>
                    completeRequest(
                      "reject"
                    )
                  }
                  className="danger"
                >
                  Reject
                </button>

                <button
                  type="button"
                  className="primary"
                  onClick={() =>
                    completeRequest(
                      "approve"
                    )
                  }
                >
                  <Check
                    size={14}
                  />

                  Approve Access
                </button>
              </div>
            </div>
          </div>
        )}

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="user-management-toast">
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
      className={`user-management-kpi-card ${type}`}
    >
      <div className="user-management-kpi-icon">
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
   ACCOUNT STATUS
   ======================================== */

function AccountStatus({
  value,
}) {
  return (
    <span
      className={`user-management-account-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   ACCESS BADGE
   ======================================== */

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
      className={`user-management-access-badge ${className}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   GOVERNANCE CARD
   ======================================== */

function GovernanceCard({
  icon,
  title,
  value,
  description,
  type,
}) {
  return (
    <div
      className={`user-management-governance-card ${type}`}
    >
      <div className="user-management-governance-icon">
        {icon}
      </div>

      <div>
        <span>
          {title}
        </span>

        <strong>
          {value}
        </strong>

        <p>
          {description}
        </p>
      </div>
    </div>
  );
}

/* ========================================
   ACTIVITY
   ======================================== */

function ActivityItem({
  activity,
}) {
  const getIcon = () => {
    if (
      activity.type ===
      "login"
    ) {
      return (
        <UserCheck
          size={16}
        />
      );
    }

    if (
      activity.type ===
      "permission"
    ) {
      return (
        <KeyRound
          size={16}
        />
      );
    }

    if (
      activity.type ===
      "request"
    ) {
      return (
        <UserPlus
          size={16}
        />
      );
    }

    if (
      activity.type ===
      "warning"
    ) {
      return (
        <AlertTriangle
          size={16}
        />
      );
    }

    return (
      <Activity
        size={16}
      />
    );
  };

  return (
    <div className="user-management-activity-item">
      <div
        className={`user-management-activity-icon ${activity.type}`}
      >
        {getIcon()}
      </div>

      <div>
        <strong>
          {activity.title}
        </strong>

        <p>
          {activity.detail}
        </p>
      </div>

      <span>
        {activity.time}
      </span>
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
    <div className="user-management-detail">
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
   INITIALS
   ======================================== */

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

export default UserManagementOverviewPage;