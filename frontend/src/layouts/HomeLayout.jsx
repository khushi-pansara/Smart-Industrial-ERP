import { Outlet } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import Topbar from "../components/common/Topbar";
import PageContainer from "../components/common/PageContainer";

function HomeLayout() {
  return (
    <main className="dashboard-page">
      <Sidebar />

      <section className="dashboard-main">
        <Topbar />

        <PageContainer>
          <Outlet />
        </PageContainer>
      </section>
    </main>
  );
}

export default HomeLayout;