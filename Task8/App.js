
import React, { useState } from "react";
import "./App.css";

function App() {
  const [taskName, setTaskName] = useState("");

  const [tasks, setTasks] = useState([
    { id: 1, name: "Complete Assignment", completed: false },
    { id: 2, name: "Study React JS", completed: false },
    { id: 3, name: "Prepare Project Report", completed: true }
  ]);

  const addTask = () => {
    if (taskName.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: taskName.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTaskName("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  const pendingCount = tasks.filter(
    task => !task.completed
  ).length;

  return (
    <div className="task-container">

      <div className="task-header">
        <h1>My Task Dashboard</h1>
        <p>Organize your daily activities</p>
      </div>

      <div className="task-card">

        <h2>Add New Task</h2>

        <div className="task-input-section">
          <input
            type="text"
            placeholder="Enter your task..."
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button onClick={addTask}>
            + Add Task
          </button>
        </div>

        <div className="task-summary">

          <div className="summary-box total">
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="summary-box completed">
            <h2>{completedCount}</h2>
            <p>Completed</p>
          </div>

          <div className="summary-box pending">
            <h2>{pendingCount}</h2>
            <p>Pending</p>
          </div>

        </div>

        <h2>My Tasks</h2>

        <div className="task-list">

          {tasks.length === 0 ? (
            <p className="empty-message">
              No tasks available. Add a new task!
            </p>
          ) : (

            tasks.map(task => (
              <div
                className={`task-item ${
                  task.completed ? "task-done" : ""
                }`}
                key={task.id}
              >

                <div className="task-details">

                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <span>{task.name}</span>

                  <span className={
                    task.completed
                      ? "completed-label"
                      : "pending-label"
                  }>
                    {task.completed ? "Completed" : "Pending"}
                  </span>

                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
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
