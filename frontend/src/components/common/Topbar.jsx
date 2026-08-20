import {
  Bell,
  Menu,
  Search,
  LogOut,
} from "lucide-react";

import brandConfig from "../../config/brandConfig";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const { user, logout } = useAuth();
  
  const companyCode = brandConfig.client?.code || "CPPL0104";

  const userRole = user?.role || "User";
  const userName = user?.name || "User";
  const userInitial = userName.trim().charAt(0).toUpperCase() || "U";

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
            <p className="capitalize">{userRole}</p>
          </div>

          <div
            className="profile-avatar"
            title={userName}
            aria-label={`${userName} profile`}
          >
            {userInitial}
          </div>
          
          <button 
            type="button" 
            className="icon-button" 
            onClick={logout}
            title="Logout"
            style={{ marginLeft: '10px' }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;