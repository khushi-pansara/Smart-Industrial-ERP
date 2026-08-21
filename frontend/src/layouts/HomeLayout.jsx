import {
  useState,
} from "react";

import {
  Outlet,
} from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import Topbar from "../components/common/Topbar";
import PageContainer from "../components/common/PageContainer";

function HomeLayout() {
  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(true);

  const toggleSidebar =
    () => {
      setSidebarOpen(
        (currentState) =>
          !currentState
      );
    };

  return (
    <main
      className={`dashboard-page ${
        sidebarOpen
          ? "sidebar-open"
          : "sidebar-hidden"
      }`}
    >
      <Sidebar />

      <section className="dashboard-main">
        <Topbar
          sidebarOpen={
            sidebarOpen
          }
          onMenuClick={
            toggleSidebar
          }
        />

        <PageContainer>
          <Outlet />
        </PageContainer>
      </section>
    </main>
  );
}

export default HomeLayout;