import { useState } from "react";
import API from "../api/api";

function EmployeeForm({ refresh }) {
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    API.post("/employees", form)
      .then(() => {
        refresh();
        setForm({
          employee_id: "",
          full_name: "",
          email: "",
          department: ""
        });
      })
      .catch(err => alert(err.response?.data?.detail));
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input placeholder="Employee ID" value={form.employee_id}
        onChange={e => setForm({ ...form, employee_id: e.target.value })} />
      <input placeholder="Full Name" value={form.full_name}
        onChange={e => setForm({ ...form, full_name: e.target.value })} />
      <input placeholder="Email" value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Department" value={form.department}
        onChange={e => setForm({ ...form, department: e.target.value })} />
      <button type="submit">Add</button>
    </form>
  );
}

export default EmployeeForm;
