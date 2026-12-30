import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("http://localhost:3001/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);
  if (loading) {
    return <h2>Loading student data...</h2>;
  }
  return (
    <div className="container">
      <h1>KL University</h1>
      <h2>Student Performance Analytics Dashboard</h2>
      <div className="summary">
        <h3>Total Students: {students.length}</h3>
        <h3>
          Passed: {students.filter(s => s.marks >= 40).length}
        </h3>
        <h3>
          Failed: {students.filter(s => s.marks < 40).length}
        </h3>
      </div>
      <h3>Student Details</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Marks</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.semester}</td>
              <td>{student.marks}</td>
              <td>
                {student.marks >= 40 ? "Pass" : "Fail"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default App;
