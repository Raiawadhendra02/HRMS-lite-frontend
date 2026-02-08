import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Backdrop from "../components/Backdrop";

function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <div style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sidebar isOpen={isOpen} closeSidebar={closeSidebar} />
      <Backdrop isOpen={isOpen} closeSidebar={closeSidebar} />

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          marginLeft: "260px",   // match sidebar width
          background: "#f1f5f9",
          minHeight: "100vh"
        }}
      >
        <Topbar toggleSidebar={toggleSidebar} />

        <div
          style={{
            padding: "40px",
            width: "100%"
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;



