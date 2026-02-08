import { useState } from "react";
import API from "../api/api";

function AttendanceForm() {
  const [data, setData] = useState({
    employee_id: "",
    date: "",
    status: "Present"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    API.post("/attendance", data)
      .then(() => alert("Attendance Marked"))
      .catch(err => alert(err.response?.data?.detail));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Employee ID"
        onChange={e => setData({ ...data, employee_id: e.target.value })} />
      <input type="date"
        onChange={e => setData({ ...data, date: e.target.value })} />
      <select onChange={e => setData({ ...data, status: e.target.value })}>
        <option>Present</option>
        <option>Absent</option>
      </select>
      <button type="submit">Mark Attendance</button>
    </form>
  );
}

export default AttendanceForm;
