
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [booking, setBooking] = useState(null);

  const handleBooking = (e) => {
    e.preventDefault();

    if (from === to) {
      alert("Departure and destination cannot be the same!");
      return;
    }

    setBooking({
      name,
      email,
      from,
      to,
      date,
      passengers
    });
  };

  const closeDialog = () => {
    setBooking(null);
    setName("");
    setEmail("");
    setFrom("");
    setTo("");
    setDate("");
    setPassengers("1");
  };

  return (
    <div className="flight-container">

      <div className="flight-card">

        <div className="flight-icon">✈️</div>

        <h1>Flight Ticket Booking</h1>

        <p className="flight-subtitle">
          Book your journey easily!
        </p>

        <form onSubmit={handleBooking}>

          <label>Passenger Name</label>
          <input
            type="text"
            placeholder="Enter passenger name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="city-row">

            <div>
              <label>From</label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                required
              >
                <option value="">Select departure</option>
                <option value="Chennai">Chennai</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
              </select>
            </div>

            <div>
              <label>To</label>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value)}
                required
              >
                <option value="">Select destination</option>
                <option value="Chennai">Chennai</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
              </select>
            </div>

          </div>

          <label>Travel Date</label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Number of Passengers</label>
          <select
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
          >
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="3">3 Passengers</option>
            <option value="4">4 Passengers</option>
            <option value="5">5 Passengers</option>
          </select>

          <button type="submit">
            Book Flight
          </button>

        </form>

      </div>

      {booking && (
        <div className="dialog-overlay">

          <div className="dialog-box">

            <div className="success-icon">✓</div>

            <h2>Booking Confirmed!</h2>

            <p>Your flight booking details:</p>

            <div className="booking-details">

              <p><strong>Name:</strong> {booking.name}</p>

              <p><strong>Email:</strong> {booking.email}</p>

              <p>
                <strong>Journey:</strong> {booking.from} → {booking.to}
              </p>

              <p><strong>Date:</strong> {booking.date}</p>

              <p>
                <strong>Passengers:</strong> {booking.passengers}
              </p>

            </div>

            <button onClick={closeDialog}>
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;
