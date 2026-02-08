import { useEffect, useState } from "react";
import API from "../api/api";
import { FaPlus, FaTrash } from "react-icons/fa";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: ""
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddEmployee = async () => {
    try {
      await API.post("/employees", formData);
      setShowModal(false);
      setFormData({
        employee_id: "",
        full_name: "",
        email: "",
        department: ""
      });
      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px" }}>
        <div>
          <h1>Employees</h1>
          <p style={{ color: "#64748b" }}>Manage your team members</p>
        </div>

        <button style={addButton} onClick={() => setShowModal(true)}>
          <FaPlus /> Add Employee
        </button>
      </div>

      <div style={tableCard}>
        <div style={tableHeader}>
          <span>Name</span>
          <span>Email</span>
          <span>Department</span>
          <span>Actions</span>
        </div>

        {employees.map((emp) => (
          <div key={emp.id} style={row}>
            <span>{emp.full_name}</span>
            <span>{emp.email}</span>
            <span>{emp.department}</span>
            <button style={deleteBtn} onClick={() => handleDelete(emp.id)}>
              <FaTrash />
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={modalOverlay}>
          <div style={modal}>
            <h3>Add Employee</h3>

            <input
              placeholder="Employee ID"
              value={formData.employee_id}
              onChange={(e) =>
                setFormData({ ...formData, employee_id: e.target.value })
              }
              style={input}
            />

            <input
              placeholder="Full Name"
              value={formData.full_name}
              onChange={(e) =>
                setFormData({ ...formData, full_name: e.target.value })
              }
              style={input}
            />

            <input
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              style={input}
            />

            <input
              placeholder="Department"
              value={formData.department}
              onChange={(e) =>
                setFormData({ ...formData, department: e.target.value })
              }
              style={input}
            />

            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
              <button style={saveBtn} onClick={handleAddEmployee}>
                Save
              </button>
              <button style={cancelBtn} onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const addButton = {
  backgroundColor: "#14b8a6",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer"
};

const tableCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.05)"
};

const tableHeader = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr 100px",
  fontWeight: "600",
  marginBottom: "15px"
};

const row = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr 100px",
  padding: "12px 0",
  borderTop: "1px solid #e2e8f0"
};

const deleteBtn = {
  background: "#fee2e2",
  border: "none",
  padding: "6px",
  borderRadius: "6px",
  cursor: "pointer",
  color: "#dc2626"
};

const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modal = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "350px",
  display: "flex",
  flexDirection: "column"
};

const input = {
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #e2e8f0"
};

const saveBtn = {
  backgroundColor: "#14b8a6",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px"
};

const cancelBtn = {
  backgroundColor: "#e2e8f0",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px"
};

export default Employees;


