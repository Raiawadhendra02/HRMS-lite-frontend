import { FaBars } from "react-icons/fa";

function Topbar({ toggleSidebar }) {
  return (
    <div style={topbarStyle}>
      <FaBars style={{ cursor: "pointer" }} onClick={toggleSidebar} />
      <div style={profileCircle}>A</div>
    </div>
  );
}

const topbarStyle = {
  height: "60px",
  backgroundColor: "white",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 20px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
};

const profileCircle = {
  backgroundColor: "#14b8a6",
  width: "35px",
  height: "35px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white"
};

export default Topbar;
