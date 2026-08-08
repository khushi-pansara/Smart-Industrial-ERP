import {
  Bell,
  Menu,
  Search,
} from "lucide-react";

import brandConfig from "../../config/brandConfig";

function Topbar() {
  const companyCode =
    brandConfig.client?.code || "CPPL0104";

  const userRole =
    brandConfig.currentUser?.role || "Admin";

  const userName =
    brandConfig.currentUser?.name || "Admin";

  const userInitial =
    userName.trim().charAt(0).toUpperCase() || "A";

  return (
    <header className="dashboard-topbar">
      <button
        type="button"
        className="menu-button"
        aria-label="Open navigation menu"
      >
        <Menu size={22} />
      </button>

      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search for anything..."
          aria-label="Search IndustryConnect"
        />

        <span>⌘ K</span>
      </div>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-button"
          aria-label="Open notifications"
        >
          <Bell size={20} />
          <span aria-hidden="true"></span>
        </button>

        <div className="profile-box">
          <div>
            <h5>{companyCode}</h5>
            <p>{userRole}</p>
          </div>

          <div
            className="profile-avatar"
            title={userName}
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