
import React, { useState } from "react";
import "./App.css";

function App() {
  const [courses] = useState([
    {
      id: 1,
      name: "Web Development",
      duration: "3 Months",
      instructor: "John Smith"
    },
    {
      id: 2,
      name: "Python Programming",
      duration: "2 Months",
      instructor: "David"
    },
    {
      id: 3,
      name: "Java Programming",
      duration: "3 Months",
      instructor: "Robert"
    },
    {
      id: 4,
      name: "Data Science",
      duration: "4 Months",
      instructor: "Sarah"
    },
    {
      id: 5,
      name: "Cloud Computing",
      duration: "3 Months",
      instructor: "James"
    }
  ]);

  const [enrolled, setEnrolled] = useState([]);

  const handleEnroll = (course) => {
    if (enrolled.some(item => item.id === course.id)) {
      alert("You are already enrolled in this course!");
      return;
    }

    setEnrolled([...enrolled, course]);
  };

  const handleRemove = (id) => {
    setEnrolled(enrolled.filter(course => course.id !== id));
  };

  return (
    <div className="course-container">

      <div className="course-header">
        <h1>Online Course Enrollment</h1>
        <p>Explore courses and build your skills</p>
      </div>

      <div className="course-content">

        <h2>Available Courses</h2>

        <div className="course-grid">

          {courses.map(course => (
            <div className="course-card" key={course.id}>

              <div className="course-icon">📚</div>

              <h3>{course.name}</h3>

              <p>Duration: {course.duration}</p>

              <p>Instructor: {course.instructor}</p>

              <button
                onClick={() => handleEnroll(course)}
                disabled={enrolled.some(
                  item => item.id === course.id
                )}
              >
                {enrolled.some(item => item.id === course.id)
                  ? "Enrolled"
                  : "Enroll Now"}
              </button>

            </div>
          ))}

        </div>

        <div className="enrolled-section">

          <h2>My Enrolled Courses</h2>

          <h3>Total Enrolled: {enrolled.length}</h3>

          {enrolled.length === 0 ? (
            <p className="empty-message">
              You have not enrolled in any courses yet.
            </p>
          ) : (

            enrolled.map(course => (
              <div className="enrolled-item" key={course.id}>

                <div>
                  <h3>{course.name}</h3>
                  <p>Duration: {course.duration}</p>
                  <p>Instructor: {course.instructor}</p>
                </div>

                <button onClick={() => handleRemove(course.id)}>
                  Remove
                </button>

              </div>
            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default App;
