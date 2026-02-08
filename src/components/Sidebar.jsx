import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaUsers, FaCalendarCheck } from "react-icons/fa";

function Sidebar({ isOpen, closeSidebar }) {
  return (
    <div
      style={{
        ...sidebarStyle,
        transform: isOpen ? "translateX(0)" : "translateX(-100%)"
      }}
    >
      <div style={logoSection}>
        <div style={logoCircle}>HR</div>
        <div>
          <h3 style={{ margin: 0 }}>HRMS Lite</h3>
          <small style={{ color: "#94a3b8" }}>Admin Panel</small>
        </div>
      </div>

      <nav style={{ marginTop: "40px" }}>
        <MenuItem to="/" icon={<FaTachometerAlt />} label="Dashboard" closeSidebar={closeSidebar} />
        <MenuItem to="/employees" icon={<FaUsers />} label="Employees" closeSidebar={closeSidebar} />
        <MenuItem to="/attendance" icon={<FaCalendarCheck />} label="Attendance" closeSidebar={closeSidebar} />
      </nav>
    </div>
  );
}

function MenuItem({ to, icon, label, closeSidebar }) {
  return (
    <NavLink
      to={to}
      onClick={closeSidebar}
      style={({ isActive }) => ({
        ...menuItem,
        backgroundColor: isActive ? "#1e293b" : "transparent"
      })}
    >
      <span style={{ marginRight: "12px" }}>{icon}</span>
      {label}
    </NavLink>
  );
}

const sidebarStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "260px",
  height: "100vh",
  backgroundColor: "#0b1220",
  color: "white",
  padding: "25px",
  transition: "transform 0.3s ease-in-out",
  zIndex: 1001
};

const logoSection = {
  display: "flex",
  alignItems: "center",
  gap: "12px"
};

const logoCircle = {
  backgroundColor: "#14b8a6",
  padding: "12px",
  borderRadius: "8px"
};

const menuItem = {
  display: "flex",
  alignItems: "center",
  padding: "14px",
  borderRadius: "10px",
  color: "white",
  textDecoration: "none",
  marginBottom: "10px"
};

export default Sidebar;


