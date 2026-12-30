import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import "./App.css";
function App() {
  const students = [
    {
      name: "Dhatri",
      regNo: "30452",
      department: "Computer Science",
      cgpa: 9.8,
      status: "Excellent"
    },
    {
      name: "Priya",
      regNo: "32901",
      department: "Information Technology",
      cgpa: 9.1,
      status: "Excellent"
    },
    {
      name: "Arjun",
      regNo: "3805",
      department: "Electronics",
      cgpa: 7.8,
      status: "Good"
    },
    {
      name: "Samhitha",
      regNo: "30024",
      department: "Mechanical",
      cgpa: 8.9,
      status: "Very Good"
    }
  ];
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  function viewStudent(student) {
    setSelectedStudent(student);
    setIsOpen(true);
  }
  function closeModal() {
    setIsOpen(false);
    setSelectedStudent(null);
  }
  return (
    <div>
      <Header />
      <h2 className="heading">Student Records</h2>
      <StudentList
        students={students}
        onView={viewStudent}
      />
      <Modal
        open={isOpen}
        onClose={closeModal}
      >
        {selectedStudent && (
          <StudentDetails student={selectedStudent} />
        )}
      </Modal>
    </div>
  );
}
export default App;
