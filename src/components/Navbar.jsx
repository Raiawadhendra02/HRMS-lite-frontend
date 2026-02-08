import { FaBars } from "react-icons/fa";

function Navbar({ toggleSidebar }) {
  return (
    <div style={navStyle}>
      <FaBars size={20} style={{ cursor: "pointer" }} onClick={toggleSidebar} />
      <div style={profileCircle}>A</div>
    </div>
  );
}

const navStyle = {
  height: "60px",
  background: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
};

const profileCircle = {
  backgroundColor: "#14b8a6",
  color: "white",
  width: "35px",
  height: "35px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

export default Navbar;
