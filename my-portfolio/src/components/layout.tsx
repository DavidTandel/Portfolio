
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
// import Navbar from "./navbar";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-wrapper">
        {/* <Navbar onMenuClick={() => setIsSidebarOpen(true)} /> */}

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
