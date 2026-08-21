import {
  useMemo,
  useState,
} from "react";

import {
  AlertTriangle,
  Archive,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  CircleAlert,
  Clock3,
  Factory,
  Filter,
  Info,
  PackageSearch,
  Search,
  ShoppingCart,
  Trash2,
  Users,
  Warehouse,
  X,
} from "lucide-react";

import "../../styles/notifications/NotificationsPage.css";

const initialNotifications = [
  {
    id: "NT-001",
    title:
      "Machine EX-08 utilization is below target",
    message:
      "Machine EX-08 is operating below the preferred utilization level and requires production review.",
    module: "Production",
    priority: "Critical",
    type: "alert",
    time: "5 min ago",
    dateGroup: "Today",
    read: false,
    archived: false,
  },
  {
    id: "NT-002",
    title:
      "Nylon raw material approaching reorder level",
    message:
      "Available nylon stock is close to the configured reorder level. Review upcoming production requirements.",
    module: "Inventory",
    priority: "High",
    type: "warning",
    time: "18 min ago",
    dateGroup: "Today",
    read: false,
    archived: false,
  },
  {
    id: "NT-003",
    title:
      "Purchase order PO-1042 requires supplier follow-up",
    message:
      "The expected delivery date is approaching and supplier confirmation is still pending.",
    module: "Purchase",
    priority: "High",
    type: "warning",
    time: "31 min ago",
    dateGroup: "Today",
    read: false,
    archived: false,
  },
  {
    id: "NT-004",
    title:
      "New high-value order received",
    message:
      "Sales order SO-2087 has been created and requires production planning.",
    module: "Orders",
    priority: "Medium",
    type: "success",
    time: "46 min ago",
    dateGroup: "Today",
    read: true,
    archived: false,
  },
  {
    id: "NT-005",
    title:
      "Customer follow-up due today",
    message:
      "A scheduled CRM follow-up with Apex Polymer Solutions is due today.",
    module: "CRM",
    priority: "Medium",
    type: "info",
    time: "1 hr ago",
    dateGroup: "Today",
    read: false,
    archived: false,
  },
  {
    id: "NT-006",
    title:
      "Invoice INV-1187 payment received",
    message:
      "Payment has been recorded successfully against the customer invoice.",
    module: "Sales",
    priority: "Low",
    type: "success",
    time: "2 hrs ago",
    dateGroup: "Today",
    read: true,
    archived: false,
  },
  {
    id: "NT-007",
    title:
      "Production order completed",
    message:
      "Production order PR-1842 has completed quality verification and is ready for the next workflow stage.",
    module: "Production",
    priority: "Low",
    type: "success",
    time: "Yesterday",
    dateGroup: "Yesterday",
    read: true,
    archived: false,
  },
  {
    id: "NT-008",
    title:
      "Stock transfer completed",
    message:
      "Raw material transfer from Main Store to Production Store has been completed.",
    module: "Inventory",
    priority: "Low",
    type: "success",
    time: "Yesterday",
    dateGroup: "Yesterday",
    read: true,
    archived: false,
  },
  {
    id: "NT-009",
    title:
      "Supplier quotation requires review",
    message:
      "A new supplier quotation has been added against an open purchase requirement.",
    module: "Purchase",
    priority: "Medium",
    type: "info",
    time: "Yesterday",
    dateGroup: "Yesterday",
    read: false,
    archived: false,
  },
  {
    id: "NT-010",
    title:
      "System backup completed",
    message:
      "The scheduled ERP configuration backup completed successfully.",
    module: "System",
    priority: "Low",
    type: "info",
    time: "2 days ago",
    dateGroup: "Earlier",
    read: true,
    archived: false,
  },
  {
    id: "NT-011",
    title:
      "User access request pending approval",
    message:
      "A new user access request has been submitted and is waiting for administrator review.",
    module: "System",
    priority: "High",
    type: "warning",
    time: "2 days ago",
    dateGroup: "Earlier",
    read: false,
    archived: false,
  },
  {
    id: "NT-012",
    title:
      "Customer quotation expired",
    message:
      "Quotation QT-0874 has reached its validity date without conversion to a sales order.",
    module: "Sales",
    priority: "Medium",
    type: "alert",
    time: "3 days ago",
    dateGroup: "Earlier",
    read: false,
    archived: false,
  },
];

const moduleOptions = [
  "All",
  "Orders",
  "Production",
  "Inventory",
  "Sales",
  "Purchase",
  "CRM",
  "System",
];

const priorityOptions = [
  "All",
  "Critical",
  "High",
  "Medium",
  "Low",
];

function NotificationsPage() {
  const [
    notifications,
    setNotifications,
  ] = useState(
    initialNotifications
  );

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    moduleFilter,
    setModuleFilter,
  ] = useState("All");

  const [
    priorityFilter,
    setPriorityFilter,
  ] = useState("All");

  const [
    viewFilter,
    setViewFilter,
  ] = useState("All");

  const [
    selectedNotification,
    setSelectedNotification,
  ] = useState(null);

  const [
    showArchived,
    setShowArchived,
  ] = useState(false);

  const unreadCount =
    notifications.filter(
      (item) =>
        !item.read &&
        !item.archived
    ).length;

  const criticalCount =
    notifications.filter(
      (item) =>
        item.priority ===
          "Critical" &&
        !item.archived
    ).length;

  const highPriorityCount =
    notifications.filter(
      (item) =>
        item.priority ===
          "High" &&
        !item.archived
    ).length;

  const archivedCount =
    notifications.filter(
      (item) =>
        item.archived
    ).length;

  const filteredNotifications =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      return notifications.filter(
        (item) => {
          const matchesArchived =
            showArchived
              ? item.archived
              : !item.archived;

          const matchesSearch =
            !query ||
            [
              item.title,
              item.message,
              item.module,
              item.priority,
              item.id,
            ].some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

          const matchesModule =
            moduleFilter === "All" ||
            item.module ===
              moduleFilter;

          const matchesPriority =
            priorityFilter ===
              "All" ||
            item.priority ===
              priorityFilter;

          const matchesView =
            viewFilter === "All" ||
            (viewFilter ===
              "Unread" &&
              !item.read) ||
            (viewFilter ===
              "Read" &&
              item.read);

          return (
            matchesArchived &&
            matchesSearch &&
            matchesModule &&
            matchesPriority &&
            matchesView
          );
        }
      );
    }, [
      notifications,
      search,
      moduleFilter,
      priorityFilter,
      viewFilter,
      showArchived,
    ]);

  const groupedNotifications =
    useMemo(() => {
      const groups = {
        Today: [],
        Yesterday: [],
        Earlier: [],
      };

      filteredNotifications.forEach(
        (item) => {
          if (
            groups[
              item.dateGroup
            ]
          ) {
            groups[
              item.dateGroup
            ].push(item);
          }
        }
      );

      return groups;
    }, [
      filteredNotifications,
    ]);

  const markAsRead = (
    notificationId
  ) => {
    setNotifications(
      (current) =>
        current.map((item) =>
          item.id ===
          notificationId
            ? {
                ...item,
                read: true,
              }
            : item
        )
    );
  };

  const markAsUnread = (
    notificationId
  ) => {
    setNotifications(
      (current) =>
        current.map((item) =>
          item.id ===
          notificationId
            ? {
                ...item,
                read: false,
              }
            : item
        )
    );
  };

  const markAllAsRead = () => {
    setNotifications(
      (current) =>
        current.map((item) =>
          item.archived
            ? item
            : {
                ...item,
                read: true,
              }
        )
    );
  };

  const toggleArchive = (
    notificationId
  ) => {
    setNotifications(
      (current) =>
        current.map((item) =>
          item.id ===
          notificationId
            ? {
                ...item,
                archived:
                  !item.archived,
              }
            : item
        )
    );

    if (
      selectedNotification?.id ===
      notificationId
    ) {
      setSelectedNotification(
        null
      );
    }
  };

  const deleteNotification = (
    notificationId
  ) => {
    setNotifications(
      (current) =>
        current.filter(
          (item) =>
            item.id !==
            notificationId
        )
    );

    if (
      selectedNotification?.id ===
      notificationId
    ) {
      setSelectedNotification(
        null
      );
    }
  };

  const openNotification = (
    item
  ) => {
    setSelectedNotification(
      item
    );

    if (!item.read) {
      markAsRead(
        item.id
      );
    }
  };

  return (
    <div className="notifications-page">
      {/* ========================================
          HEADER
          ======================================== */}

      <section className="notifications-header">
        <div>
          <p className="notifications-eyebrow">
            Activity & Alerts
          </p>

          <h1>
            Notifications
          </h1>

          <p>
            Monitor important ERP
            events, operational alerts,
            reminders, approvals and
            system activity from one
            notification center.
          </p>
        </div>

        <div className="notifications-header-status">
          <Bell size={18} />

          <div>
            <span>
              Unread Notifications
            </span>

            <strong>
              {unreadCount}
            </strong>
          </div>
        </div>
      </section>

      {/* ========================================
          SUMMARY
          ======================================== */}

      <section className="notifications-summary-grid">
        <SummaryCard
          icon={
            <Bell size={19} />
          }
          label="Unread"
          value={unreadCount}
          detail="Require review"
          type="unread"
        />

        <SummaryCard
          icon={
            <CircleAlert
              size={19}
            />
          }
          label="Critical"
          value={criticalCount}
          detail="Immediate attention"
          type="critical"
        />

        <SummaryCard
          icon={
            <AlertTriangle
              size={19}
            />
          }
          label="High Priority"
          value={
            highPriorityCount
          }
          detail="Important alerts"
          type="high"
        />

        <SummaryCard
          icon={
            <Archive size={19} />
          }
          label="Archived"
          value={archivedCount}
          detail="Stored notifications"
          type="archived"
        />
      </section>

      {/* ========================================
          MAIN PANEL
          ======================================== */}

      <section className="notifications-panel">
        <div className="notifications-panel-header">
          <div>
            <h2>
              Notification Center
            </h2>

            <p>
              Review activity across all
              ERP modules.
            </p>
          </div>

          <div className="notifications-header-actions">
            <button
              type="button"
              onClick={
                markAllAsRead
              }
            >
              <CheckCheck
                size={14}
              />
              Mark All Read
            </button>

            <button
              type="button"
              className={
                showArchived
                  ? "active"
                  : ""
              }
              onClick={() =>
                setShowArchived(
                  (current) =>
                    !current
                )
              }
            >
              <Archive
                size={14}
              />

              {showArchived
                ? "Active"
                : "Archived"}
            </button>
          </div>
        </div>

        {/* ========================================
            TOOLBAR
            ======================================== */}

        <div className="notifications-toolbar">
          <div className="notifications-search">
            <Search size={16} />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search notifications, module, priority or ID..."
            />
          </div>

          <div className="notifications-filter-select">
            <Filter size={14} />

            <select
              value={
                moduleFilter
              }
              onChange={(event) =>
                setModuleFilter(
                  event.target.value
                )
              }
            >
              {moduleOptions.map(
                (option) => (
                  <option
                    key={
                      option
                    }
                    value={
                      option
                    }
                  >
                    {option ===
                    "All"
                      ? "All Modules"
                      : option}
                  </option>
                )
              )}
            </select>
          </div>

          <select
            value={
              priorityFilter
            }
            onChange={(event) =>
              setPriorityFilter(
                event.target.value
              )
            }
          >
            {priorityOptions.map(
              (option) => (
                <option
                  key={option}
                  value={option}
                >
                  {option ===
                  "All"
                    ? "All Priority"
                    : option}
                </option>
              )
            )}
          </select>

          <select
            value={viewFilter}
            onChange={(event) =>
              setViewFilter(
                event.target.value
              )
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Unread">
              Unread
            </option>

            <option value="Read">
              Read
            </option>
          </select>
        </div>

        {/* ========================================
            NOTIFICATION GROUPS
            ======================================== */}

        <div className="notifications-list-area">
          {filteredNotifications.length ===
          0 ? (
            <EmptyState
              archived={
                showArchived
              }
            />
          ) : (
            Object.entries(
              groupedNotifications
            ).map(
              ([
                group,
                items,
              ]) =>
                items.length >
                  0 && (
                  <div
                    key={group}
                    className="notifications-group"
                  >
                    <div className="notifications-group-title">
                      <span>
                        {group}
                      </span>

                      <strong>
                        {
                          items.length
                        }
                      </strong>
                    </div>

                    <div className="notifications-list">
                      {items.map(
                        (item) => (
                          <NotificationItem
                            key={
                              item.id
                            }
                            item={
                              item
                            }
                            onOpen={() =>
                              openNotification(
                                item
                              )
                            }
                            onRead={() =>
                              item.read
                                ? markAsUnread(
                                    item.id
                                  )
                                : markAsRead(
                                    item.id
                                  )
                            }
                            onArchive={() =>
                              toggleArchive(
                                item.id
                              )
                            }
                            onDelete={() =>
                              deleteNotification(
                                item.id
                              )
                            }
                          />
                        )
                      )}
                    </div>
                  </div>
                )
            )
          )}
        </div>
      </section>

      {/* ========================================
          INFORMATION BAR
          ======================================== */}

      <section className="notifications-info-bar">
        <Info size={18} />

        <div>
          <strong>
            Notification Integration
          </strong>

          <p>
            Notification records are
            currently demonstrated with
            frontend data. Final
            notifications will be
            generated from backend
            events such as low stock,
            production issues, order
            updates, approvals, payment
            activity and system alerts.
          </p>
        </div>

        <span>
          Frontend Ready
        </span>
      </section>

      {/* ========================================
          DETAIL MODAL
          ======================================== */}

      {selectedNotification && (
        <div
          className="notifications-modal-backdrop"
          onClick={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedNotification(
                null
              );
            }
          }}
        >
          <div className="notifications-modal">
            <div className="notifications-modal-header">
              <div>
                <p>
                  NOTIFICATION
                </p>

                <h2>
                  {
                    selectedNotification.id
                  }
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedNotification(
                    null
                  )
                }
              >
                <X size={18} />
              </button>
            </div>

            <div className="notifications-modal-body">
              <div
                className={`notifications-modal-alert ${selectedNotification.type}`}
              >
                <NotificationIcon
                  item={
                    selectedNotification
                  }
                  size={21}
                />

                <div>
                  <div className="notifications-modal-badges">
                    <ModuleBadge
                      module={
                        selectedNotification.module
                      }
                    />

                    <PriorityBadge
                      priority={
                        selectedNotification.priority
                      }
                    />
                  </div>

                  <h3>
                    {
                      selectedNotification.title
                    }
                  </h3>

                  <p>
                    {
                      selectedNotification.message
                    }
                  </p>
                </div>
              </div>

              <div className="notifications-detail-grid">
                <Detail
                  label="Notification ID"
                  value={
                    selectedNotification.id
                  }
                />

                <Detail
                  label="Module"
                  value={
                    selectedNotification.module
                  }
                />

                <Detail
                  label="Priority"
                  value={
                    selectedNotification.priority
                  }
                />

                <Detail
                  label="Status"
                  value={
                    selectedNotification.read
                      ? "Read"
                      : "Unread"
                  }
                />

                <Detail
                  label="Received"
                  value={
                    selectedNotification.time
                  }
                />

                <Detail
                  label="Category"
                  value={
                    selectedNotification.type
                  }
                />
              </div>

              <div className="notifications-modal-guidance">
                <Info size={18} />

                <div>
                  <strong>
                    Recommended Action
                  </strong>

                  <p>
                    Review the related ERP
                    module and confirm
                    whether any operational
                    action or follow-up is
                    required before
                    dismissing this
                    notification.
                  </p>
                </div>
              </div>
            </div>

            <div className="notifications-modal-footer">
              <button
                type="button"
                onClick={() =>
                  toggleArchive(
                    selectedNotification.id
                  )
                }
              >
                <Archive
                  size={14}
                />

                {selectedNotification.archived
                  ? "Restore"
                  : "Archive"}
              </button>

              <button
                type="button"
                className="notifications-modal-primary"
                onClick={() =>
                  setSelectedNotification(
                    null
                  )
                }
              >
                <Check
                  size={14}
                />

                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ========================================
   SUMMARY CARD
   ======================================== */

function SummaryCard({
  icon,
  label,
  value,
  detail,
  type,
}) {
  return (
    <div
      className={`notifications-summary-card ${type}`}
    >
      <div className="notifications-summary-icon">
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
   NOTIFICATION ITEM
   ======================================== */

function NotificationItem({
  item,
  onOpen,
  onRead,
  onArchive,
  onDelete,
}) {
  return (
    <article
      className={`notification-item ${
        item.read
          ? "read"
          : "unread"
      }`}
    >
      <button
        type="button"
        className={`notification-item-icon ${item.type}`}
        onClick={onOpen}
      >
        <NotificationIcon
          item={item}
          size={17}
        />
      </button>

      <button
        type="button"
        className="notification-item-content"
        onClick={onOpen}
      >
        <div className="notification-item-top">
          <div className="notification-item-badges">
            <ModuleBadge
              module={
                item.module
              }
            />

            <PriorityBadge
              priority={
                item.priority
              }
            />
          </div>

          <span>
            <Clock3
              size={11}
            />

            {item.time}
          </span>
        </div>

        <strong>
          {item.title}
        </strong>

        <p>
          {item.message}
        </p>

        <span className="notification-reference">
          {item.id}

          <ChevronRight
            size={12}
          />
        </span>
      </button>

      <div className="notification-item-actions">
        <button
          type="button"
          title={
            item.read
              ? "Mark unread"
              : "Mark read"
          }
          onClick={onRead}
        >
          {item.read ? (
            <Bell
              size={14}
            />
          ) : (
            <Check
              size={14}
            />
          )}
        </button>

        <button
          type="button"
          title={
            item.archived
              ? "Restore"
              : "Archive"
          }
          onClick={
            onArchive
          }
        >
          <Archive
            size={14}
          />
        </button>

        <button
          type="button"
          className="danger"
          title="Delete"
          onClick={
            onDelete
          }
        >
          <Trash2
            size={14}
          />
        </button>
      </div>

      {!item.read && (
        <span className="notification-unread-dot" />
      )}
    </article>
  );
}

/* ========================================
   MODULE BADGE
   ======================================== */

function ModuleBadge({
  module,
}) {
  return (
    <span
      className={`notification-module-badge ${module
        .toLowerCase()
        .replaceAll(
          " ",
          "-"
        )}`}
    >
      {module}
    </span>
  );
}

/* ========================================
   PRIORITY BADGE
   ======================================== */

function PriorityBadge({
  priority,
}) {
  return (
    <span
      className={`notification-priority-badge ${priority.toLowerCase()}`}
    >
      {priority}
    </span>
  );
}

/* ========================================
   NOTIFICATION ICON
   ======================================== */

function NotificationIcon({
  item,
  size = 17,
}) {
  if (
    item.module ===
    "Production"
  ) {
    return (
      <Factory size={size} />
    );
  }

  if (
    item.module ===
    "Inventory"
  ) {
    return (
      <Warehouse
        size={size}
      />
    );
  }

  if (
    item.module ===
    "Purchase"
  ) {
    return (
      <PackageSearch
        size={size}
      />
    );
  }

  if (
    item.module ===
    "Sales" ||
    item.module ===
      "Orders"
  ) {
    return (
      <ShoppingCart
        size={size}
      />
    );
  }

  if (
    item.module ===
    "CRM"
  ) {
    return (
      <Users size={size} />
    );
  }

  if (
    item.type ===
    "warning"
  ) {
    return (
      <AlertTriangle
        size={size}
      />
    );
  }

  if (
    item.type ===
    "alert"
  ) {
    return (
      <CircleAlert
        size={size}
      />
    );
  }

  return (
    <Bell size={size} />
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
    <div className="notifications-detail">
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
   EMPTY STATE
   ======================================== */

function EmptyState({
  archived,
}) {
  return (
    <div className="notifications-empty">
      <div>
        <Bell size={25} />
      </div>

      <h3>
        {archived
          ? "No archived notifications"
          : "No notifications found"}
      </h3>

      <p>
        {archived
          ? "Archived notifications will appear here."
          : "Try changing your search or filters."}
      </p>
    </div>
  );
}

export default NotificationsPage;