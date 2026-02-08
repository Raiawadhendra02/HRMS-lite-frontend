import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaUsers,
  FaCalendarCheck,
  FaUserCheck,
  FaUserTimes
} from "react-icons/fa";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchEmployees();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard");
      setSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!summary) return <p>Loading...</p>;

  return (
    <div style={{ width: "100%" }}>
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <h1 style={title}>Dashboard</h1>
        <p style={subtitle}>Overview of your HR operations</p>
      </div>

      {/* KPI Cards */}
      <div style={grid}>
        <Card
          icon={<FaUsers />}
          title="Total Employees"
          value={summary.total_employees}
          iconBg="#e0f2fe"
          iconColor="#0284c7"
        />

        <Card
          icon={<FaCalendarCheck />}
          title="Today's Attendance"
          value={summary.total_attendance_records}
          iconBg="#ecfdf5"
          iconColor="#059669"
        />

        <Card
          icon={<FaUserCheck />}
          title="Present Today"
          value="0"
          iconBg="#f0fdf4"
          iconColor="#16a34a"
        />

        <Card
          icon={<FaUserTimes />}
          title="Absent Today"
          value="0"
          iconBg="#fef2f2"
          iconColor="#dc2626"
        />
      </div>

      {/* Recent Employees */}
      <div style={recentCard}>
        <div style={recentHeader}>
          <h3>Recent Employees</h3>
          <span style={viewAll}>View all →</span>
        </div>

        {employees.slice(0, 5).map((emp) => (
          <div key={emp.id} style={employeeRow}>
            <div style={leftSection}>
              <div style={avatar}>{emp.full_name?.charAt(0)}</div>
              <div>
                <strong>{emp.full_name}</strong>
                <div style={email}>{emp.email}</div>
              </div>
            </div>

            <div style={department}>{emp.department}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========================= */
/* CARD COMPONENT */
/* ========================= */

function Card({ icon, title, value, iconBg, iconColor }) {
  return (
    <div className="dashboard-card" style={card}>
      <div style={{ ...iconBox, backgroundColor: iconBg }}>
        <div style={{ color: iconColor, fontSize: "22px" }}>
          {icon}
        </div>
      </div>

      <div>
        <p style={cardTitle}>{title}</p>
        <h2 style={cardValue}>{value}</h2>
      </div>
    </div>
  );
}

/* ========================= */
/* STYLES */
/* ========================= */

const title = {
  fontSize: "32px",
  fontWeight: "600",
  margin: 0
};

const subtitle = {
  color: "#64748b",
  marginTop: "6px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "30px",
  width: "100%",
  marginBottom: "50px"
};

const card = {
  background: "#ffffff",
  padding: "32px",
  borderRadius: "18px",
  display: "flex",
  alignItems: "center",
  gap: "22px",
  boxShadow: "0 8px 28px rgba(0,0,0,0.05)",
  width: "100%"
};

const iconBox = {
  width: "70px",
  height: "70px",
  borderRadius: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};


const cardTitle = {
  color: "#64748b",
  fontSize: "14px",
  marginBottom: "8px"
};

const cardValue = {
  margin: 0,
  fontSize: "30px",
  fontWeight: "600"
};

const recentCard = {
  background: "#ffffff",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)",
  width: "100%"
};

const recentHeader = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px"
};

const viewAll = {
  color: "#14b8a6",
  cursor: "pointer"
};

const employeeRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "18px 0",
  borderBottom: "1px solid #e2e8f0"
};

const leftSection = {
  display: "flex",
  alignItems: "center",
  gap: "15px"
};

const avatar = {
  width: "45px",
  height: "45px",
  borderRadius: "50%",
  backgroundColor: "#e2e8f0",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "600"
};

const email = {
  fontSize: "14px",
  color: "#64748b"
};

const department = {
  backgroundColor: "#e2e8f0",
  padding: "6px 14px",
  borderRadius: "20px",
  fontSize: "13px"
};

export default Dashboard;

