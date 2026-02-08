import { useEffect, useState } from "react";
import API from "../api/api";

function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [records, setRecords] = useState([]);

  /* ================= FETCH EMPLOYEES ================= */
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  /* ================= MARK ATTENDANCE ================= */
  const markAttendance = async (employeeId, status) => {
    if (!selectedDate) {
      alert("Please select date first");
      return;
    }

    try {
      await API.post("/attendance/", {
        employee_id: employeeId,
        date: selectedDate,
        status: status
      });

      alert("Attendance saved ✅");

      // Refresh records if same employee selected
      if (selectedEmployee === employeeId) {
        fetchRecords(employeeId, selectedDate);
      }

    } catch (error) {
      console.error("Save error:", error.response?.data);
    }
  };

  /* ================= FETCH RECORDS ================= */
  const fetchRecords = async (employeeId, date) => {
    if (!employeeId) {
      setRecords([]);
      return;
    }

    try {
      const res = await API.get(
        `/attendance/${employeeId}`,
        {
          params: { date: date }
        }
      );

      setRecords(res.data);
    } catch (error) {
      console.error(error);
      setRecords([]);
    }
  };

  /* AUTO REFRESH WHEN FILTER CHANGES */
  useEffect(() => {
    if (selectedEmployee) {
      fetchRecords(selectedEmployee, selectedDate);
    }
  }, [selectedEmployee, selectedDate]);

  return (
    <div style={{ width: "100%" }}>
      <div style={{ marginBottom: "40px" }}>
        <h1 style={title}>Attendance</h1>
        <p style={subtitle}>Mark and track daily attendance</p>
      </div>

      {/* ================= MARK ATTENDANCE ================= */}
      <div style={card}>
        <h3 style={{ marginBottom: "20px" }}>Mark Attendance</h3>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          style={dateInput}
        />

        {employees.map((emp) => (
          <div key={emp.id} style={employeeRow}>
            <div style={left}>
              <div style={avatar}>
                {emp.full_name?.charAt(0)}
              </div>
              <div>
                <strong>{emp.full_name}</strong>
                <div style={{ color: "#64748b" }}>
                  {emp.department}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                style={presentBtn}
                onClick={() => markAttendance(emp.employee_id, "Present")}
              >
                Present
              </button>

              <button
                style={absentBtn}
                onClick={() => markAttendance(emp.employee_id, "Absent")}
              >
                Absent
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ================= VIEW RECORDS ================= */}
      <div style={{ ...card, marginTop: "40px" }}>
        <h3 style={{ marginBottom: "20px" }}>
          View Attendance Records
        </h3>

        <div style={{ display: "flex", gap: "20px", marginBottom: "25px" }}>
          <select
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
            style={selectStyle}
          >
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.employee_id}>
                {emp.full_name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={dateInput}
          />
        </div>

        {records.length === 0 ? (
          <div style={{ textAlign: "center", color: "#64748b" }}>
            No records found
          </div>
        ) : (
          records.map((rec) => (
            <div key={rec.id} style={recordRow}>
              <span>{rec.date}</span>
              <span
                style={{
                  fontWeight: 600,
                  color:
                    rec.status === "Present"
                      ? "#16a34a"
                      : "#dc2626"
                }}
              >
                {rec.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const title = { fontSize: "32px", fontWeight: 600 };
const subtitle = { color: "#64748b" };

const card = {
  background: "#ffffff",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)"
};

const employeeRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "18px",
  borderRadius: "14px",
  background: "#f8fafc",
  marginTop: "15px"
};

const left = {
  display: "flex",
  alignItems: "center",
  gap: "15px"
};

const avatar = {
  width: "45px",
  height: "45px",
  borderRadius: "50%",
  background: "#e2e8f0",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 600
};

const presentBtn = {
  background: "#16a34a",
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  borderRadius: "10px",
  cursor: "pointer"
};

const absentBtn = {
  background: "#dc2626",
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  borderRadius: "10px",
  cursor: "pointer"
};

const selectStyle = {
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  background: "#fff",
  color: "#000"
};

/* 🔥 FORCE CALENDAR ICON BLACK */
const dateInput = {
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  background: "#ffffff",
  color: "#000",
  WebkitAppearance: "auto"
};

const recordRow = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px 0",
  borderBottom: "1px solid #e2e8f0"
};

export default Attendance;



