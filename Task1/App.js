
import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    department: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.phone ||
      !formData.gender ||
      !formData.department
    ) {
      alert("Please fill all the fields!");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="registration-container">
      <div className="registration-card">
        <h1>Student Registration</h1>
        <p>Fill in your details to register</p>

        {submitted ? (
          <div className="success-message">
            <h2>Registration Successful!</h2>
            <p>Welcome, {formData.name}!</p>
            <p>Email: {formData.email}</p>
            <p>Phone: {formData.phone}</p>
            <p>Gender: {formData.gender}</p>
            <p>Department: {formData.department}</p>

            <button onClick={() => {
              setSubmitted(false);
              setFormData({
                name: "",
                email: "",
                password: "",
                phone: "",
                gender: "",
                department: ""
              });
            }}>
              Register Another Student
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <label>Department</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Commerce">Commerce</option>
              <option value="Mathematics">Mathematics</option>
            </select>

            <button type="submit">Register Now</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
