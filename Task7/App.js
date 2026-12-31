
import React, { useState } from "react";
import "./App.css";

function App() {
  const [studentName, setStudentName] = useState("");

  const [students, setStudents] = useState([
    { id: 1, name: "Arun", status: "Not Marked" },
    { id: 2, name: "Priya", status: "Not Marked" },
    { id: 3, name: "Kavin", status: "Not Marked" },
    { id: 4, name: "Divya", status: "Not Marked" },
    { id: 5, name: "Rahul", status: "Not Marked" }
  ]);

  const addStudent = () => {
    if (studentName.trim() === "") {
      alert("Please enter student name!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: studentName.trim(),
      status: "Not Marked"
    };

    setStudents([...students, newStudent]);
    setStudentName("");
  };

  const markAttendance = (id, status) => {
    setStudents(
      students.map(student =>
        student.id === id
          ? { ...student, status }
          : student
      )
    );
  };

  const presentCount = students.filter(
    student => student.status === "Present"
  ).length;

  const absentCount = students.filter(
    student => student.status === "Absent"
  ).length;

  const notMarkedCount = students.filter(
    student => student.status === "Not Marked"
  ).length;

  return (
    <div className="attendance-container">

      <div className="attendance-header">
        <h1>Student Attendance Tracker</h1>
        <p>Manage daily student attendance easily</p>
      </div>

      <div className="attendance-card">

        <h2>Add Student</h2>

        <div className="add-student">
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />

          <button onClick={addStudent}>
            Add Student
          </button>
        </div>

        <h2>Attendance Details</h2>

        <div className="attendance-summary">

          <div className="summary-box present">
            <h3>{presentCount}</h3>
            <p>Present</p>
          </div>

          <div className="summary-box absent">
            <h3>{absentCount}</h3>
            <p>Absent</p>
          </div>

          <div className="summary-box pending">
            <h3>{notMarkedCount}</h3>
            <p>Not Marked</p>
          </div>

        </div>

        <div className="student-list">

          {students.map(student => (
            <div className="student-item" key={student.id}>

              <div className="student-info">
                <h3>{student.name}</h3>
                <span className={`status ${student.status
                  .toLowerCase().replace(" ", "-")}`}>
                  {student.status}
                </span>
              </div>

              <div className="attendance-buttons">

                <button
                  className="present-btn"
                  onClick={() =>
                    markAttendance(student.id, "Present")
                  }
                >
                  Present
                </button>

                <button
                  className="absent-btn"
                  onClick={() =>
                    markAttendance(student.id, "Absent")
                  }
                >
                  Absent
                </button>

              </div>

            </div>
          ))}

        </div>

        <div className="total-students">
          Total Students: {students.length}
        </div>

      </div>

    </div>
  );
}

export default App;
