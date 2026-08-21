import {
  Bell,
  Menu,
  Search,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import brandConfig from "../../config/brandConfig";

function Topbar({
  sidebarOpen,
  onMenuClick,
}) {
  const navigate =
    useNavigate();

  const companyCode =
    brandConfig.client?.code ||
    "CPPL0104";

  const userRole =
    brandConfig.currentUser?.role ||
    "Administrator";

  const userName =
    brandConfig.currentUser?.name ||
    "Administrator";

  const userInitial =
    userName
      .trim()
      .charAt(0)
      .toUpperCase() ||
    "A";

  /*
    TEMPORARY FRONTEND VALUE

    Backend can later replace this
    with the real unread count.
  */
  const unreadNotifications =
    12;

  const openNotifications =
    () => {
      navigate(
        "/home/notifications"
      );
    };

  return (
    <header className="dashboard-topbar">
      {/* MENU BUTTON */}

      <button
        type="button"
        className={`menu-button ${
          sidebarOpen
            ? ""
            : "menu-button-sidebar-hidden"
        }`}
        aria-label={
          sidebarOpen
            ? "Hide navigation menu"
            : "Show navigation menu"
        }
        aria-expanded={
          sidebarOpen
        }
        title={
          sidebarOpen
            ? "Hide sidebar"
            : "Show sidebar"
        }
        onClick={
          onMenuClick
        }
      >
        <Menu size={22} />
      </button>

      {/* SEARCH */}

      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search for anything..."
          aria-label="Search PlantAura"
        />

        <span>
          ⌘ K
        </span>
      </div>

      {/* RIGHT SIDE */}

      <div className="topbar-actions">
        {/* NOTIFICATIONS */}

        <button
          type="button"
          className="topbar-notification-button"
          aria-label={`Open notifications. ${unreadNotifications} unread notifications.`}
          title="Notifications"
          onClick={
            openNotifications
          }
        >
          <Bell size={20} />

          {unreadNotifications >
            0 && (
            <span
              className="topbar-notification-dot"
              aria-hidden="true"
            />
          )}
        </button>

        {/* PROFILE */}

        <div
          className="profile-box"
          title={`${userName} - ${userRole}`}
        >
          <div className="profile-text">
            <h5>
              {companyCode}
            </h5>

            <p>
              {userRole}
            </p>
          </div>

          <div
            className="profile-avatar"
            aria-label={`${userName} profile`}
          >
            {userInitial}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;