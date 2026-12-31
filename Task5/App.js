
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !rating || !comments) {
      alert("Please fill all fields!");
      return;
    }

    const newFeedback = {
      name,
      email,
      rating,
      comments
    };

    setFeedbackList([...feedbackList, newFeedback]);

    setName("");
    setEmail("");
    setRating("");
    setComments("");

    alert("Feedback submitted successfully!");
  };

  return (
    <div className="feedback-container">
      <div className="feedback-card">

        <h1>Student Feedback Form</h1>
        <p>We value your feedback!</p>

        <form onSubmit={handleSubmit}>

          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Rate Our Course</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          >
            <option value="">Select Rating</option>
            <option value="Excellent">Excellent ⭐⭐⭐⭐⭐</option>
            <option value="Very Good">Very Good ⭐⭐⭐⭐</option>
            <option value="Good">Good ⭐⭐⭐</option>
            <option value="Average">Average ⭐⭐</option>
            <option value="Poor">Poor ⭐</option>
          </select>

          <label>Your Comments</label>
          <textarea
            placeholder="Write your feedback here..."
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            required
          />

          <button type="submit">Submit Feedback</button>

        </form>

        <div className="feedback-display">
          <h2>Submitted Feedback</h2>

          {feedbackList.length === 0 ? (
            <p>No feedback submitted yet.</p>
          ) : (
            feedbackList.map((feedback, index) => (
              <div className="feedback-item" key={index}>
                <h3>{feedback.name}</h3>
                <p>Email: {feedback.email}</p>
                <p>Rating: {feedback.rating}</p>
                <p>Comments: {feedback.comments}</p>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
