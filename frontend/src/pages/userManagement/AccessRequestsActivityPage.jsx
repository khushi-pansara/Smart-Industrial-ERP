import {
  useMemo,
  useState,
} from "react";

import {
  Activity,
  AlertTriangle,
  Ban,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  Eye,
  Filter,
  History,
  KeyRound,
  Link2,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  TimerReset,
  UserCheck,
  UserPlus,
  UserRoundCheck,
  Users,
  UserX,
  X,
} from "lucide-react";

import "../../styles/userManagement/AccessRequestsActivityPage.css";

/* ========================================
   INITIAL ACCESS CODES
   ======================================== */

const initialAccessCodes = [
  {
    id: "AC-001",
    code: "CPPL-A7K9-X2M4",
    name: "General Employee Access",
    purpose:
      "Default onboarding code for approved new employees.",
    createdBy: "Administrator",
    createdAt: "21 Aug 2026, 09:30 AM",
    expiresAt: "28 Aug 2026",
    usageLimit: 10,
    usedCount: 3,
    status: "Active",
    department: "All Departments",
  },
  {
    id: "AC-002",
    code: "CPPL-P8R4-M6Q2",
    name: "Production Recruitment",
    purpose:
      "Temporary onboarding code for new production employees.",
    createdBy: "Administrator",
    createdAt: "18 Aug 2026, 11:15 AM",
    expiresAt: "25 Aug 2026",
    usageLimit: 5,
    usedCount: 4,
    status: "Active",
    department: "Production",
  },
  {
    id: "AC-003",
    code: "CPPL-S4N7-K9T5",
    name: "Sales Team Onboarding",
    purpose:
      "Previous access code used for sales department onboarding.",
    createdBy: "Administrator",
    createdAt: "05 Aug 2026, 02:20 PM",
    expiresAt: "12 Aug 2026",
    usageLimit: 4,
    usedCount: 4,
    status: "Expired",
    department: "Sales",
  },
];

/* ========================================
   ACCESS REQUESTS
   ======================================== */

const initialRequests = [
  {
    id: "AR-1028",
    name: "Ravi Shah",
    email:
      "ravi.shah@cpplindustries.com",
    phone: "+91 98765 10284",
    department: "Production",
    requestedRole:
      "Production Worker",
    reason:
      "Requires access for daily production entries and assigned machine updates.",
    requestedAt:
      "Today, 10:42 AM",
    priority: "Normal",
    status: "Pending",
    requestedBy:
      "Production Department",
    accessCode:
      "CPPL-P8R4-M6Q2",
    verification:
      "Code Verified",
  },
  {
    id: "AR-1027",
    name: "Mehul Patel",
    email:
      "mehul.patel@cpplindustries.com",
    phone: "+91 99244 22019",
    department: "Inventory",
    requestedRole:
      "Inventory Staff",
    reason:
      "New inventory employee requires stock entry and issue access.",
    requestedAt:
      "Today, 09:18 AM",
    priority: "Normal",
    status: "Pending",
    requestedBy:
      "Inventory Department",
    accessCode:
      "CPPL-A7K9-X2M4",
    verification:
      "Code Verified",
  },
  {
    id: "AR-1026",
    name: "Amit Desai",
    email:
      "amit.desai@cpplindustries.com",
    phone: "+91 98250 88124",
    department: "Sales",
    requestedRole:
      "Sales Executive",
    reason:
      "Requires access to quotations, customer records and sales orders.",
    requestedAt:
      "Yesterday, 04:35 PM",
    priority: "Review",
    status: "Pending",
    requestedBy:
      "Sales Department",
    accessCode:
      "CPPL-A7K9-X2M4",
    verification:
      "Code Verified",
  },
  {
    id: "AR-1025",
    name: "Jay Mehta",
    email:
      "jay.mehta@cpplindustries.com",
    phone: "+91 98982 11818",
    department: "Purchase",
    requestedRole:
      "Purchase Staff",
    reason:
      "Requested supplier, purchase order and GRN access.",
    requestedAt:
      "18 Aug, 02:15 PM",
    priority: "Normal",
    status: "Approved",
    requestedBy:
      "Purchase Department",
    accessCode:
      "CPPL-A7K9-X2M4",
    verification:
      "Code Verified",
  },
  {
    id: "AR-1024",
    name: "Karan Joshi",
    email:
      "karan.joshi@cpplindustries.com",
    phone: "+91 99791 20182",
    department: "Production",
    requestedRole:
      "Production Manager",
    reason:
      "Requested expanded production approval permissions.",
    requestedAt:
      "17 Aug, 11:20 AM",
    priority: "High",
    status: "Rejected",
    requestedBy:
      "Production Department",
    accessCode:
      "CPPL-A7K9-X2M4",
    verification:
      "Code Verified",
  },
];

/* ========================================
   USER ACTIVITY
   ======================================== */

const initialActivities = [
  {
    id: "UA-001",
    action: "User Login",
    user: "Production Manager",
    userCode: "PRD1024",
    department: "Production",
    detail:
      "Successful ERP login from an approved browser session.",
    time: "12 minutes ago",
    severity: "Normal",
    type: "login",
  },
  {
    id: "UA-002",
    action: "Permission Updated",
    user: "Inventory Operator",
    userCode: "INV3048",
    department: "Inventory",
    detail:
      "Inventory export permission was updated by an administrator.",
    time: "36 minutes ago",
    severity: "Important",
    type: "permission",
  },
  {
    id: "UA-003",
    action:
      "Access Request Submitted",
    user: "Ravi Shah",
    userCode: "Pending",
    department: "Production",
    detail:
      "New access request submitted using a valid company access code.",
    time: "1 hour ago",
    severity: "Normal",
    type: "request",
  },
  {
    id: "UA-004",
    action:
      "Account Deactivated",
    user: "Purchase Executive",
    userCode: "PUR4062",
    department: "Purchase",
    detail:
      "User account status changed from Active to Inactive.",
    time: "3 hours ago",
    severity: "Important",
    type: "status",
  },
  {
    id: "UA-005",
    action: "Role Assignment",
    user: "Machine Operator",
    userCode: "PRD5074",
    department: "Production",
    detail:
      "Production Worker role assigned after access approval.",
    time: "Yesterday, 05:42 PM",
    severity: "Normal",
    type: "permission",
  },
  {
    id: "UA-006",
    action:
      "Failed Login Attempt",
    user: "Unknown Session",
    userCode: "Unknown",
    department: "Unknown",
    detail:
      "Authentication attempt failed due to invalid credentials.",
    time: "Yesterday, 03:08 PM",
    severity: "Warning",
    type: "warning",
  },
  {
    id: "UA-007",
    action: "User Created",
    user: "CRM Executive",
    userCode: "CRM6112",
    department: "CRM",
    detail:
      "New ERP account created and assigned to CRM Executive role.",
    time: "20 Aug, 11:22 AM",
    severity: "Normal",
    type: "user",
  },
];

/* ========================================
   BLANK ACCESS CODE FORM
   ======================================== */

const blankAccessCodeForm = {
  name: "",
  purpose: "",
  department: "All Departments",
  expiry: "7 Days",
  usageLimit: "10",
};

/* ========================================
   PAGE
   ======================================== */

function AccessRequestsActivityPage() {
  /* ========================================
     STATE
     ======================================== */

  const [
    accessCodes,
    setAccessCodes,
  ] = useState(
    initialAccessCodes
  );

  const [
    requests,
    setRequests,
  ] = useState(
    initialRequests
  );

  const [
    activities,
    setActivities,
  ] = useState(
    initialActivities
  );

  const [
    requestSearch,
    setRequestSearch,
  ] = useState("");

  const [
    requestStatusFilter,
    setRequestStatusFilter,
  ] = useState("All");

  const [
    priorityFilter,
    setPriorityFilter,
  ] = useState("All");

  const [
    activitySearch,
    setActivitySearch,
  ] = useState("");

  const [
    activityTypeFilter,
    setActivityTypeFilter,
  ] = useState("All");

  const [
    codeSearch,
    setCodeSearch,
  ] = useState("");

  const [
    codeStatusFilter,
    setCodeStatusFilter,
  ] = useState("All");

  const [
    selectedRequest,
    setSelectedRequest,
  ] = useState(null);

  const [
    selectedActivity,
    setSelectedActivity,
  ] = useState(null);

  const [
    selectedCode,
    setSelectedCode,
  ] = useState(null);

  const [
    codeToRevoke,
    setCodeToRevoke,
  ] = useState(null);

  const [
    showCreateCodeModal,
    setShowCreateCodeModal,
  ] = useState(false);

  const [
    codeForm,
    setCodeForm,
  ] = useState(
    blankAccessCodeForm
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
     KPI VALUES
     ======================================== */

  const activeCodes =
    accessCodes.filter(
      (item) =>
        item.status === "Active"
    ).length;

  const pendingRequests =
    requests.filter(
      (item) =>
        item.status === "Pending"
    ).length;

  const approvedRequests =
    requests.filter(
      (item) =>
        item.status === "Approved"
    ).length;

  const rejectedRequests =
    requests.filter(
      (item) =>
        item.status === "Rejected"
    ).length;

  const warningActivities =
    activities.filter(
      (item) =>
        item.severity === "Warning"
    ).length;

  /* ========================================
     FILTERED CODES
     ======================================== */

  const filteredAccessCodes =
    useMemo(() => {
      const query =
        codeSearch
          .trim()
          .toLowerCase();

      return accessCodes.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.code,
              item.name,
              item.purpose,
              item.department,
              item.createdBy,
              item.status,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            codeStatusFilter ===
              "All" ||
            item.status ===
              codeStatusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );
    }, [
      accessCodes,
      codeSearch,
      codeStatusFilter,
    ]);

  /* ========================================
     FILTERED REQUESTS
     ======================================== */

  const filteredRequests =
    useMemo(() => {
      const query =
        requestSearch
          .trim()
          .toLowerCase();

      return requests.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.id,
              item.name,
              item.email,
              item.department,
              item.requestedRole,
              item.requestedBy,
              item.priority,
              item.status,
              item.accessCode,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesStatus =
            requestStatusFilter ===
              "All" ||
            item.status ===
              requestStatusFilter;

          const matchesPriority =
            priorityFilter ===
              "All" ||
            item.priority ===
              priorityFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority
          );
        }
      );
    }, [
      requests,
      requestSearch,
      requestStatusFilter,
      priorityFilter,
    ]);

  /* ========================================
     FILTERED ACTIVITY
     ======================================== */

  const filteredActivities =
    useMemo(() => {
      const query =
        activitySearch
          .trim()
          .toLowerCase();

      return activities.filter(
        (item) => {
          const matchesSearch =
            !query ||
            [
              item.action,
              item.user,
              item.userCode,
              item.department,
              item.detail,
              item.severity,
              item.type,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesType =
            activityTypeFilter ===
              "All" ||
            item.type ===
              activityTypeFilter;

          return (
            matchesSearch &&
            matchesType
          );
        }
      );
    }, [
      activities,
      activitySearch,
      activityTypeFilter,
    ]);

  /* ========================================
     TOAST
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

  /* ========================================
     ACCESS CODE FORM
     ======================================== */

  const updateCodeForm = (
    field,
    value
  ) => {
    setCodeForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );
  };

  const resetCodeForm =
    () => {
      setCodeForm({
        ...blankAccessCodeForm,
      });
    };

  /* ========================================
     RANDOM CODE GENERATOR
     ======================================== */

  const createRandomBlock =
    (length = 4) => {
      const characters =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

      let result = "";

      if (
        window.crypto &&
        window.crypto
          .getRandomValues
      ) {
        const values =
          new Uint32Array(
            length
          );

        window.crypto.getRandomValues(
          values
        );

        for (
          let index = 0;
          index < length;
          index += 1
        ) {
          result +=
            characters[
              values[index] %
                characters.length
            ];
        }

        return result;
      }

      for (
        let index = 0;
        index < length;
        index += 1
      ) {
        result +=
          characters[
            Math.floor(
              Math.random() *
                characters.length
            )
          ];
      }

      return result;
    };

  const generateAccessCodeValue =
    () => {
      return `CPPL-${createRandomBlock(
        4
      )}-${createRandomBlock(
        4
      )}`;
    };

  /* ========================================
     EXPIRY
     ======================================== */

  const getExpiryDate = (
    expiryOption
  ) => {
    const date =
      new Date();

    if (
      expiryOption ===
      "24 Hours"
    ) {
      date.setDate(
        date.getDate() + 1
      );
    }

    if (
      expiryOption ===
      "3 Days"
    ) {
      date.setDate(
        date.getDate() + 3
      );
    }

    if (
      expiryOption ===
      "7 Days"
    ) {
      date.setDate(
        date.getDate() + 7
      );
    }

    if (
      expiryOption ===
      "14 Days"
    ) {
      date.setDate(
        date.getDate() + 14
      );
    }

    if (
      expiryOption ===
      "30 Days"
    ) {
      date.setDate(
        date.getDate() + 30
      );
    }

    if (
      expiryOption ===
      "No Expiry"
    ) {
      return "No Expiry";
    }

    return date.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* ========================================
     CREATE ACCESS CODE
     ======================================== */

  const createAccessCode =
    () => {
      if (
        !codeForm.name.trim()
      ) {
        return;
      }

      const code =
        generateAccessCodeValue();

      const newCode = {
        id: `AC-${String(
          accessCodes.length + 1
        ).padStart(3, "0")}`,
        code,
        name:
          codeForm.name.trim(),
        purpose:
          codeForm.purpose.trim() ||
          "Employee onboarding access.",
        createdBy:
          "Administrator",
        createdAt:
          "21 Aug 2026, 10:52 PM",
        expiresAt:
          getExpiryDate(
            codeForm.expiry
          ),
        usageLimit:
          Number(
            codeForm.usageLimit
          ) || 1,
        usedCount: 0,
        status: "Active",
        department:
          codeForm.department,
      };

      setAccessCodes(
        (current) => [
          newCode,
          ...current,
        ]
      );

      setActivities(
        (current) => [
          {
            id: `UA-${String(
              current.length + 1
            ).padStart(
              3,
              "0"
            )}`,
            action:
              "Company Access Code Created",
            user:
              "Administrator",
            userCode:
              "Admin",
            department:
              "Management",
            detail: `${newCode.name} was generated for ${newCode.department}.`,
            time: "Just now",
            severity:
              "Important",
            type: "access-code",
          },
          ...current,
        ]
      );

      setShowCreateCodeModal(
        false
      );

      resetCodeForm();

      showMessage(
        "Company access code generated."
      );
    };

  /* ========================================
     COPY CODE
     ======================================== */

  const copyAccessCode =
    async (code) => {
      try {
        await navigator.clipboard.writeText(
          code
        );

        showMessage(
          "Access code copied."
        );
      } catch {
        showMessage(
          `Access code: ${code}`
        );
      }
    };

  /* ========================================
     REVOKE CODE
     ======================================== */

  const revokeAccessCode =
    () => {
      if (!codeToRevoke) {
        return;
      }

      setAccessCodes(
        (current) =>
          current.map(
            (item) =>
              item.id ===
              codeToRevoke.id
                ? {
                    ...item,
                    status:
                      "Revoked",
                  }
                : item
          )
      );

      setActivities(
        (current) => [
          {
            id: `UA-${String(
              current.length + 1
            ).padStart(
              3,
              "0"
            )}`,
            action:
              "Company Access Code Revoked",
            user:
              "Administrator",
            userCode:
              "Admin",
            department:
              "Management",
            detail: `${codeToRevoke.code} was revoked and can no longer be used for access requests.`,
            time: "Just now",
            severity:
              "Important",
            type: "access-code",
          },
          ...current,
        ]
      );

      setCodeToRevoke(
        null
      );

      showMessage(
        "Access code revoked."
      );
    };

  /* ========================================
     REQUEST APPROVAL
     ======================================== */

  const updateRequestStatus = (
    request,
    status
  ) => {
    setRequests(
      (current) =>
        current.map(
          (item) =>
            item.id ===
            request.id
              ? {
                  ...item,
                  status,
                }
              : item
        )
    );

    setActivities(
      (current) => [
        {
          id: `UA-${String(
            current.length + 1
          ).padStart(
            3,
            "0"
          )}`,
          action:
            status ===
            "Approved"
              ? "Access Request Approved"
              : "Access Request Rejected",
          user: request.name,
          userCode: "Pending",
          department:
            request.department,
          detail:
            status ===
            "Approved"
              ? `${request.name}'s request for ${request.requestedRole} access was approved.`
              : `${request.name}'s request for ${request.requestedRole} access was rejected.`,
          time: "Just now",
          severity:
            status ===
            "Approved"
              ? "Normal"
              : "Important",
          type: "request",
        },
        ...current,
      ]
    );

    setSelectedRequest(
      null
    );

    showMessage(
      status === "Approved"
        ? `${request.name}'s access request approved.`
        : `${request.name}'s access request rejected.`
    );
  };

  return (
    <div className="access-activity-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="access-activity-header">
        <div>
          <p className="access-activity-eyebrow">
            User Management
          </p>

          <h1>
            Access Requests & Activity
          </h1>

          <p>
            Create controlled company
            access codes, review employee
            access requests and monitor
            important account,
            authorization and login
            activity across the ERP.
          </p>
        </div>

        <div className="access-activity-header-badge">
          <ShieldCheck
            size={17}
          />

          <div>
            <span>
              Access Governance
            </span>

            <strong>
              Administrator Review
            </strong>
          </div>
        </div>
      </section>

      {/* ========================================
          KPI GRID
          ======================================== */}

      <section className="access-activity-kpi-grid">
        <KpiCard
          icon={
            <KeyRound
              size={20}
            />
          }
          label="Active Access Codes"
          value={
            activeCodes
          }
          detail="Available for onboarding"
          type="codes"
        />

        <KpiCard
          icon={
            <Clock3
              size={20}
            />
          }
          label="Pending Requests"
          value={
            pendingRequests
          }
          detail="Awaiting review"
          type="pending"
        />

        <KpiCard
          icon={
            <UserCheck
              size={20}
            />
          }
          label="Approved"
          value={
            approvedRequests
          }
          detail="Approved requests"
          type="approved"
        />

        <KpiCard
          icon={
            <UserX
              size={20}
            />
          }
          label="Rejected"
          value={
            rejectedRequests
          }
          detail="Rejected requests"
          type="rejected"
        />

        <KpiCard
          icon={
            <AlertTriangle
              size={20}
            />
          }
          label="Security Warnings"
          value={
            warningActivities
          }
          detail="Requires attention"
          type="warning"
        />
      </section>

      {/* ========================================
          COMPANY ACCESS CODE
          ======================================== */}

      <section className="access-activity-panel">
        <div className="access-activity-panel-header">
          <div>
            <h2>
              Company Access Codes
            </h2>

            <p>
              Generate temporary company
              codes that approved new
              employees can use on the
              Request Access page.
            </p>
          </div>

          <button
            type="button"
            className="access-activity-primary-button"
            onClick={() => {
              resetCodeForm();

              setShowCreateCodeModal(
                true
              );
            }}
          >
            <Plus size={14} />
            Generate Code
          </button>
        </div>

        {/* ========================================
            ACCESS CODE EXPLANATION
            ======================================== */}

        <div className="access-code-flow-card">
          <div className="access-code-flow-icon">
            <Link2 size={20} />
          </div>

          <div className="access-code-flow-content">
            <strong>
              Employee onboarding flow
            </strong>

            <p>
              A company access code only
              allows a person to submit an
              access request. It does not
              automatically create an ERP
              account or provide system
              access.
            </p>
          </div>

          <div className="access-code-flow-steps">
            <span>
              1. Generate Code
            </span>

            <span>
              2. Employee Requests Access
            </span>

            <span>
              3. Admin Reviews
            </span>

            <span>
              4. Account Approved
            </span>
          </div>
        </div>

        {/* ========================================
            ACCESS CODE TOOLBAR
            ======================================== */}

        <div className="access-code-toolbar">
          <div className="access-activity-search">
            <Search size={16} />

            <input
              type="text"
              value={codeSearch}
              placeholder="Search access code, purpose, department or status..."
              onChange={(
                event
              ) =>
                setCodeSearch(
                  event.target.value
                )
              }
            />
          </div>

          <select
            value={
              codeStatusFilter
            }
            onChange={(
              event
            ) =>
              setCodeStatusFilter(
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

            <option value="Expired">
              Expired
            </option>

            <option value="Revoked">
              Revoked
            </option>
          </select>
        </div>

        {/* ========================================
            ACCESS CODE GRID
            ======================================== */}

        <div className="access-code-grid">
          {filteredAccessCodes.map(
            (item) => (
              <AccessCodeCard
                key={item.id}
                item={item}
                onCopy={() =>
                  copyAccessCode(
                    item.code
                  )
                }
                onView={() =>
                  setSelectedCode(
                    item
                  )
                }
                onRevoke={() =>
                  setCodeToRevoke(
                    item
                  )
                }
              />
            )
          )}

          {filteredAccessCodes.length ===
            0 && (
            <div className="access-code-empty">
              <KeyRound
                size={28}
              />

              <strong>
                No access codes found
              </strong>

              <p>
                Change the search or
                status filter to see
                other access codes.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ========================================
          ACCESS REQUESTS
          ======================================== */}

      <section className="access-activity-panel">
        <div className="access-activity-panel-header">
          <div>
            <h2>
              Employee Access Requests
            </h2>

            <p>
              Review requests submitted
              after a valid company access
              code has been verified.
            </p>
          </div>

          <span>
            {
              filteredRequests.length
            }{" "}
            Requests
          </span>
        </div>

        <div className="access-activity-toolbar">
          <div className="access-activity-search">
            <Search size={16} />

            <input
              type="text"
              value={
                requestSearch
              }
              placeholder="Search requester, department, role, access code or status..."
              onChange={(
                event
              ) =>
                setRequestSearch(
                  event.target.value
                )
              }
            />
          </div>

          <div className="access-activity-filter">
            <Filter size={14} />

            <select
              value={
                requestStatusFilter
              }
              onChange={(
                event
              ) =>
                setRequestStatusFilter(
                  event.target.value
                )
              }
            >
              <option value="All">
                All Status
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Approved">
                Approved
              </option>

              <option value="Rejected">
                Rejected
              </option>
            </select>
          </div>

          <select
            value={
              priorityFilter
            }
            onChange={(
              event
            ) =>
              setPriorityFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Priority
            </option>

            <option value="Normal">
              Normal
            </option>

            <option value="Review">
              Review
            </option>

            <option value="High">
              High
            </option>
          </select>
        </div>

        <div className="access-activity-table-wrapper">
          <table className="access-activity-table">
            <thead>
              <tr>
                <th>
                  Request ID
                </th>

                <th>
                  Requester
                </th>

                <th>
                  Department
                </th>

                <th>
                  Requested Role
                </th>

                <th>
                  Access Code
                </th>

                <th>
                  Priority
                </th>

                <th>
                  Status
                </th>

                <th>
                  Requested
                </th>

                <th>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map(
                (request) => (
                  <tr
                    key={
                      request.id
                    }
                  >
                    <td>
                      <strong className="access-activity-code">
                        {
                          request.id
                        }
                      </strong>
                    </td>

                    <td>
                      <div className="access-activity-requester">
                        <div className="access-activity-avatar">
                          {getInitials(
                            request.name
                          )}
                        </div>

                        <div>
                          <strong>
                            {
                              request.name
                            }
                          </strong>

                          <span>
                            {
                              request.email
                            }
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      {
                        request.department
                      }
                    </td>

                    <td>
                      {
                        request.requestedRole
                      }
                    </td>

                    <td>
                      <div className="access-request-code-cell">
                        <strong>
                          {
                            request.accessCode
                          }
                        </strong>

                        <span>
                          {
                            request.verification
                          }
                        </span>
                      </div>
                    </td>

                    <td>
                      <PriorityBadge
                        value={
                          request.priority
                        }
                      />
                    </td>

                    <td>
                      <RequestStatus
                        value={
                          request.status
                        }
                      />
                    </td>

                    <td>
                      {
                        request.requestedAt
                      }
                    </td>

                    <td>
                      <button
                        type="button"
                        className="access-activity-view-button"
                        onClick={() =>
                          setSelectedRequest(
                            request
                          )
                        }
                      >
                        <Eye
                          size={14}
                        />

                        Review
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>

          {filteredRequests.length ===
            0 && (
            <div className="access-activity-empty">
              <CheckCircle2
                size={27}
              />

              <strong>
                No matching requests
              </strong>

              <p>
                Change the search or
                filters to view additional
                access requests.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ========================================
          USER ACTIVITY
          ======================================== */}

      <section className="access-activity-panel">
        <div className="access-activity-panel-header">
          <div>
            <h2>
              User & Access Activity
            </h2>

            <p>
              Audit access codes, user
              requests, permissions,
              account status and
              authentication events.
            </p>
          </div>

          <span>
            {
              filteredActivities.length
            }{" "}
            Events
          </span>
        </div>

        <div className="access-activity-activity-toolbar">
          <div className="access-activity-search">
            <Search size={16} />

            <input
              type="text"
              value={
                activitySearch
              }
              placeholder="Search activity, user, department or event details..."
              onChange={(
                event
              ) =>
                setActivitySearch(
                  event.target.value
                )
              }
            />
          </div>

          <select
            value={
              activityTypeFilter
            }
            onChange={(
              event
            ) =>
              setActivityTypeFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Activity
            </option>

            <option value="access-code">
              Access Code
            </option>

            <option value="login">
              Login
            </option>

            <option value="permission">
              Permission
            </option>

            <option value="request">
              Access Request
            </option>

            <option value="status">
              Account Status
            </option>

            <option value="warning">
              Security Warning
            </option>

            <option value="user">
              User Account
            </option>
          </select>
        </div>

        <div className="access-activity-list">
          {filteredActivities.map(
            (activity) => (
              <button
                type="button"
                key={
                  activity.id
                }
                className="access-activity-item"
                onClick={() =>
                  setSelectedActivity(
                    activity
                  )
                }
              >
                <ActivityIcon
                  type={
                    activity.type
                  }
                />

                <div className="access-activity-item-main">
                  <div className="access-activity-item-top">
                    <strong>
                      {
                        activity.action
                      }
                    </strong>

                    <SeverityBadge
                      value={
                        activity.severity
                      }
                    />
                  </div>

                  <p>
                    {
                      activity.detail
                    }
                  </p>

                  <div className="access-activity-item-meta">
                    <span>
                      {
                        activity.user
                      }
                    </span>

                    <span>
                      {
                        activity.userCode
                      }
                    </span>

                    <span>
                      {
                        activity.department
                      }
                    </span>
                  </div>
                </div>

                <div className="access-activity-item-time">
                  {
                    activity.time
                  }
                </div>
              </button>
            )
          )}
        </div>
      </section>

      {/* ========================================
          GOVERNANCE
          ======================================== */}

      <section className="access-activity-governance-grid">
        <GovernanceCard
          icon={
            <KeyRound
              size={18}
            />
          }
          title="Temporary Access Codes"
          detail="Use short-lived or usage-limited codes instead of permanent company invitation passwords."
          type="good"
        />

        <GovernanceCard
          icon={
            <UserRoundCheck
              size={18}
            />
          }
          title="Identity Verification"
          detail="Verify the requester before approving an ERP user account."
          type="good"
        />

        <GovernanceCard
          icon={
            <AlertTriangle
              size={18}
            />
          }
          title="Privileged Access"
          detail="Administrative, approval and management roles require additional review."
          type="warning"
        />

        <GovernanceCard
          icon={
            <ShieldCheck
              size={18}
            />
          }
          title="Audit Trail"
          detail="Access-code creation, use, revocation and approval decisions should be permanently audited."
          type="information"
        />
      </section>

      {/* ========================================
          SECURITY NOTICE
          ======================================== */}

      <section className="access-activity-security-note">
        <ShieldCheck
          size={19}
        />

        <div>
          <strong>
            Backend Security Requirement
          </strong>

          <p>
            The final backend must
            generate and validate access
            codes, enforce expiration and
            usage limits, rate-limit
            invalid attempts, prevent
            replay abuse and record every
            sensitive onboarding event in
            the audit log.
          </p>
        </div>

        <span>
          Backend Enforced
        </span>
      </section>

      {/* ========================================
          CREATE ACCESS CODE MODAL
          ======================================== */}

      {showCreateCodeModal && (
        <div
          className="access-activity-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setShowCreateCodeModal(
                false
              );
            }
          }}
        >
          <div className="access-activity-modal">
            <div className="access-activity-modal-header">
              <div>
                <p>
                  COMPANY ACCESS
                </p>

                <h2>
                  Generate Access Code
                </h2>

                <span>
                  Employee onboarding
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowCreateCodeModal(
                    false
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="access-activity-modal-body">
              <div className="access-code-form-grid">
                <FormField
                  label="Code Name"
                  value={
                    codeForm.name
                  }
                  placeholder="Example: Production Hiring August"
                  onChange={(
                    value
                  ) =>
                    updateCodeForm(
                      "name",
                      value
                    )
                  }
                />

                <SelectField
                  label="Department"
                  value={
                    codeForm.department
                  }
                  onChange={(
                    value
                  ) =>
                    updateCodeForm(
                      "department",
                      value
                    )
                  }
                  options={[
                    "All Departments",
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
                  label="Expiry"
                  value={
                    codeForm.expiry
                  }
                  onChange={(
                    value
                  ) =>
                    updateCodeForm(
                      "expiry",
                      value
                    )
                  }
                  options={[
                    "24 Hours",
                    "3 Days",
                    "7 Days",
                    "14 Days",
                    "30 Days",
                    "No Expiry",
                  ]}
                />

                <SelectField
                  label="Usage Limit"
                  value={
                    codeForm.usageLimit
                  }
                  onChange={(
                    value
                  ) =>
                    updateCodeForm(
                      "usageLimit",
                      value
                    )
                  }
                  options={[
                    "1",
                    "3",
                    "5",
                    "10",
                    "20",
                    "50",
                  ]}
                />

                <div className="access-code-form-field full">
                  <label>
                    Purpose / Note
                  </label>

                  <textarea
                    value={
                      codeForm.purpose
                    }
                    placeholder="Explain why this code is being created..."
                    onChange={(
                      event
                    ) =>
                      updateCodeForm(
                        "purpose",
                        event.target.value
                      )
                    }
                  />
                </div>
              </div>

              <div className="access-code-generator-info">
                <RefreshCw
                  size={18}
                />

                <div>
                  <strong>
                    Automatic Secure Code
                  </strong>

                  <p>
                    The system will
                    automatically generate
                    the access code after
                    you click Generate
                    Code. Employees should
                    only receive the code
                    through an approved
                    company communication
                    channel.
                  </p>
                </div>
              </div>

              <div className="access-code-security-warning">
                <ShieldCheck
                  size={18}
                />

                <div>
                  <strong>
                    Important
                  </strong>

                  <p>
                    Possessing this code
                    does not grant ERP
                    access. It only proves
                    that the person was
                    invited to submit an
                    access request.
                  </p>
                </div>
              </div>
            </div>

            <div className="access-activity-modal-footer">
              <button
                type="button"
                onClick={() => {
                  setShowCreateCodeModal(
                    false
                  );

                  resetCodeForm();
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="primary"
                disabled={
                  !codeForm.name.trim()
                }
                onClick={
                  createAccessCode
                }
              >
                <KeyRound
                  size={14}
                />

                Generate Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          ACCESS CODE DETAIL MODAL
          ======================================== */}

      {selectedCode && (
        <div
          className="access-activity-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedCode(
                null
              );
            }
          }}
        >
          <div className="access-activity-modal">
            <div className="access-activity-modal-header">
              <div>
                <p>
                  COMPANY ACCESS CODE
                </p>

                <h2>
                  {
                    selectedCode.name
                  }
                </h2>

                <span>
                  {
                    selectedCode.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedCode(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="access-activity-modal-body">
              <div className="access-code-large-display">
                <div>
                  <span>
                    Company Access Code
                  </span>

                  <strong>
                    {
                      selectedCode.code
                    }
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    copyAccessCode(
                      selectedCode.code
                    )
                  }
                >
                  <Copy
                    size={15}
                  />

                  Copy
                </button>
              </div>

              <div className="access-activity-detail-grid">
                <Detail
                  label="Department"
                  value={
                    selectedCode.department
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedCode.status
                  }
                />

                <Detail
                  label="Created By"
                  value={
                    selectedCode.createdBy
                  }
                />

                <Detail
                  label="Created At"
                  value={
                    selectedCode.createdAt
                  }
                />

                <Detail
                  label="Expires"
                  value={
                    selectedCode.expiresAt
                  }
                />

                <Detail
                  label="Usage"
                  value={`${selectedCode.usedCount} / ${selectedCode.usageLimit}`}
                />
              </div>

              <div className="access-activity-event-detail">
                <strong>
                  Purpose
                </strong>

                <p>
                  {
                    selectedCode.purpose
                  }
                </p>
              </div>
            </div>

            <div className="access-activity-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedCode(
                    null
                  )
                }
              >
                Close
              </button>

              {selectedCode.status ===
                "Active" && (
                <button
                  type="button"
                  className="danger"
                  onClick={() => {
                    setCodeToRevoke(
                      selectedCode
                    );

                    setSelectedCode(
                      null
                    );
                  }}
                >
                  <Ban
                    size={14}
                  />

                  Revoke Code
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          REVOKE CODE MODAL
          ======================================== */}

      {codeToRevoke && (
        <div
          className="access-activity-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setCodeToRevoke(
                null
              );
            }
          }}
        >
          <div className="access-activity-modal small">
            <div className="access-activity-modal-header">
              <div>
                <p>
                  ACCESS SECURITY
                </p>

                <h2>
                  Revoke Access Code?
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setCodeToRevoke(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="access-activity-modal-body">
              <div className="access-code-revoke-warning">
                <AlertTriangle
                  size={20}
                />

                <div>
                  <strong>
                    {
                      codeToRevoke.code
                    }
                  </strong>

                  <p>
                    New employees will no
                    longer be able to use
                    this code to submit an
                    access request. Any
                    requests already
                    submitted will remain
                    available for review.
                  </p>
                </div>
              </div>
            </div>

            <div className="access-activity-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setCodeToRevoke(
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
                  revokeAccessCode
                }
              >
                <Ban size={14} />
                Revoke Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          REQUEST DETAIL MODAL
          ======================================== */}

      {selectedRequest && (
        <div
          className="access-activity-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedRequest(
                null
              );
            }
          }}
        >
          <div className="access-activity-modal">
            <div className="access-activity-modal-header">
              <div>
                <p>
                  EMPLOYEE ACCESS REQUEST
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
                  setSelectedRequest(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="access-activity-modal-body">
              <div className="access-activity-request-profile">
                <div className="access-activity-request-profile-avatar">
                  {getInitials(
                    selectedRequest.name
                  )}
                </div>

                <div>
                  <h3>
                    {
                      selectedRequest.name
                    }
                  </h3>

                  <p>
                    {
                      selectedRequest.email
                    }
                  </p>

                  <RequestStatus
                    value={
                      selectedRequest.status
                    }
                  />
                </div>
              </div>

              <div className="access-request-verification-card">
                <ShieldCheck
                  size={18}
                />

                <div>
                  <span>
                    Company Access Verification
                  </span>

                  <strong>
                    {
                      selectedRequest.accessCode
                    }
                  </strong>

                  <p>
                    {
                      selectedRequest.verification
                    }
                  </p>
                </div>
              </div>

              <div className="access-activity-detail-grid">
                <Detail
                  label="Department"
                  value={
                    selectedRequest.department
                  }
                />

                <Detail
                  label="Requested Role"
                  value={
                    selectedRequest.requestedRole
                  }
                />

                <Detail
                  label="Email"
                  value={
                    selectedRequest.email
                  }
                />

                <Detail
                  label="Phone"
                  value={
                    selectedRequest.phone
                  }
                />

                <Detail
                  label="Requested By"
                  value={
                    selectedRequest.requestedBy
                  }
                />

                <Detail
                  label="Requested At"
                  value={
                    selectedRequest.requestedAt
                  }
                />

                <Detail
                  label="Priority"
                  value={
                    selectedRequest.priority
                  }
                />

                <Detail
                  label="Current Status"
                  value={
                    selectedRequest.status
                  }
                />
              </div>

              <div className="access-activity-reason">
                <strong>
                  Access Reason
                </strong>

                <p>
                  {
                    selectedRequest.reason
                  }
                </p>
              </div>

              {selectedRequest.status ===
                "Pending" && (
                <div className="access-activity-review-warning">
                  <AlertTriangle
                    size={18}
                  />

                  <div>
                    <strong>
                      Administrator Review Required
                    </strong>

                    <p>
                      Confirm the
                      employee's identity,
                      department,
                      requested role and
                      business requirement
                      before approving ERP
                      access.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="access-activity-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedRequest(
                    null
                  )
                }
              >
                Close
              </button>

              {selectedRequest.status ===
                "Pending" && (
                <>
                  <button
                    type="button"
                    className="danger"
                    onClick={() =>
                      updateRequestStatus(
                        selectedRequest,
                        "Rejected"
                      )
                    }
                  >
                    <UserX
                      size={14}
                    />

                    Reject
                  </button>

                  <button
                    type="button"
                    className="primary"
                    onClick={() =>
                      updateRequestStatus(
                        selectedRequest,
                        "Approved"
                      )
                    }
                  >
                    <Check
                      size={14}
                    />

                    Approve Access
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================
          ACTIVITY DETAIL MODAL
          ======================================== */}

      {selectedActivity && (
        <div
          className="access-activity-modal-backdrop"
          onClick={(
            event
          ) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedActivity(
                null
              );
            }
          }}
        >
          <div className="access-activity-modal small">
            <div className="access-activity-modal-header">
              <div>
                <p>
                  USER ACTIVITY
                </p>

                <h2>
                  {
                    selectedActivity.action
                  }
                </h2>

                <span>
                  {
                    selectedActivity.id
                  }
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedActivity(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="access-activity-modal-body">
              <div className="access-activity-event-profile">
                <ActivityIcon
                  type={
                    selectedActivity.type
                  }
                />

                <div>
                  <strong>
                    {
                      selectedActivity.user
                    }
                  </strong>

                  <p>
                    {
                      selectedActivity.userCode
                    }
                    {" • "}
                    {
                      selectedActivity.department
                    }
                  </p>

                  <SeverityBadge
                    value={
                      selectedActivity.severity
                    }
                  />
                </div>
              </div>

              <div className="access-activity-detail-grid">
                <Detail
                  label="Event"
                  value={
                    selectedActivity.action
                  }
                />

                <Detail
                  label="User"
                  value={
                    selectedActivity.user
                  }
                />

                <Detail
                  label="User ID"
                  value={
                    selectedActivity.userCode
                  }
                />

                <Detail
                  label="Department"
                  value={
                    selectedActivity.department
                  }
                />

                <Detail
                  label="Time"
                  value={
                    selectedActivity.time
                  }
                />

                <Detail
                  label="Severity"
                  value={
                    selectedActivity.severity
                  }
                />
              </div>

              <div className="access-activity-event-detail">
                <strong>
                  Activity Detail
                </strong>

                <p>
                  {
                    selectedActivity.detail
                  }
                </p>
              </div>
            </div>

            <div className="access-activity-modal-footer">
              <button
                type="button"
                onClick={() =>
                  setSelectedActivity(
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

      {/* ========================================
          TOAST
          ======================================== */}

      {showToast && (
        <div className="access-activity-toast">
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
   ACCESS CODE CARD
   ======================================== */

function AccessCodeCard({
  item,
  onCopy,
  onView,
  onRevoke,
}) {
  const remaining =
    Math.max(
      item.usageLimit -
        item.usedCount,
      0
    );

  const progress =
    item.usageLimit > 0
      ? Math.min(
          (item.usedCount /
            item.usageLimit) *
            100,
          100
        )
      : 0;

  return (
    <div
      className={`access-code-card ${item.status.toLowerCase()}`}
    >
      <div className="access-code-card-header">
        <div className="access-code-card-icon">
          <KeyRound
            size={18}
          />
        </div>

        <AccessCodeStatus
          value={
            item.status
          }
        />
      </div>

      <div className="access-code-card-title">
        <span>
          {item.name}
        </span>

        <h3>
          {item.code}
        </h3>

        <p>
          {item.purpose}
        </p>
      </div>

      <div className="access-code-meta-grid">
        <div>
          <span>
            Department
          </span>

          <strong>
            {
              item.department
            }
          </strong>
        </div>

        <div>
          <span>
            Expires
          </span>

          <strong>
            {
              item.expiresAt
            }
          </strong>
        </div>
      </div>

      <div className="access-code-usage">
        <div className="access-code-usage-top">
          <span>
            Usage
          </span>

          <strong>
            {item.usedCount} /{" "}
            {item.usageLimit}
          </strong>
        </div>

        <div className="access-code-usage-track">
          <span
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <small>
          {remaining} uses remaining
        </small>
      </div>

      <div className="access-code-card-actions">
        <button
          type="button"
          onClick={onCopy}
          disabled={
            item.status !==
            "Active"
          }
        >
          <Copy size={13} />
          Copy
        </button>

        <button
          type="button"
          onClick={onView}
        >
          <Eye size={13} />
          Details
        </button>

        {item.status ===
          "Active" && (
          <button
            type="button"
            className="danger"
            onClick={onRevoke}
          >
            <Ban size={13} />
          </button>
        )}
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
      className={`access-activity-kpi-card ${type}`}
    >
      <div className="access-activity-kpi-icon">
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
   REQUEST STATUS
   ======================================== */

function RequestStatus({
  value,
}) {
  return (
    <span
      className={`access-activity-request-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   ACCESS CODE STATUS
   ======================================== */

function AccessCodeStatus({
  value,
}) {
  return (
    <span
      className={`access-code-status ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   PRIORITY
   ======================================== */

function PriorityBadge({
  value,
}) {
  return (
    <span
      className={`access-activity-priority ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   SEVERITY
   ======================================== */

function SeverityBadge({
  value,
}) {
  return (
    <span
      className={`access-activity-severity ${value.toLowerCase()}`}
    >
      {value}
    </span>
  );
}

/* ========================================
   ACTIVITY ICON
   ======================================== */

function ActivityIcon({
  type,
}) {
  let icon = (
    <Activity size={16} />
  );

  if (
    type === "access-code"
  ) {
    icon = (
      <KeyRound size={16} />
    );
  }

  if (type === "login") {
    icon = (
      <UserCheck size={16} />
    );
  }

  if (
    type === "permission"
  ) {
    icon = (
      <KeyRound size={16} />
    );
  }

  if (
    type === "request"
  ) {
    icon = (
      <UserPlus size={16} />
    );
  }

  if (
    type === "status"
  ) {
    icon = (
      <UserX size={16} />
    );
  }

  if (
    type === "warning"
  ) {
    icon = (
      <AlertTriangle
        size={16}
      />
    );
  }

  if (type === "user") {
    icon = (
      <UserRoundCheck
        size={16}
      />
    );
  }

  return (
    <div
      className={`access-activity-event-icon ${type}`}
    >
      {icon}
    </div>
  );
}

/* ========================================
   GOVERNANCE CARD
   ======================================== */

function GovernanceCard({
  icon,
  title,
  detail,
  type,
}) {
  return (
    <div
      className={`access-activity-governance-card ${type}`}
    >
      <div className="access-activity-governance-icon">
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
   FORM FIELD
   ======================================== */

function FormField({
  label,
  value,
  placeholder,
  onChange,
}) {
  return (
    <div className="access-code-form-field">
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
   SELECT FIELD
   ======================================== */

function SelectField({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div className="access-code-form-field">
      <label>
        {label}
      </label>

      <div className="access-code-select">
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

/* ========================================
   DETAIL
   ======================================== */

function Detail({
  label,
  value,
}) {
  return (
    <div className="access-activity-detail">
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

export default AccessRequestsActivityPage;