
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [hotel, setHotel] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");

  const [reservation, setReservation] = useState(null);

  const today = new Date().toISOString().split("T")[0];

  const handleReservation = (e) => {
    e.preventDefault();

    if (checkOut <= checkIn) {
      alert("Check-out date must be after check-in date!");
      return;
    }

    setReservation({
      name,
      email,
      hotel,
      checkIn,
      checkOut,
      guests
    });
  };

  const closeDialog = () => {
    setReservation(null);
    setName("");
    setEmail("");
    setHotel("");
    setCheckIn("");
    setCheckOut("");
    setGuests("1");
  };

  return (
    <div className="hotel-container">

      <div className="hotel-card">

        <div className="hotel-icon">🏨</div>

        <h1>Hotel Reservation</h1>

        <p className="hotel-subtitle">
          Book your comfortable stay with us!
        </p>

        <form onSubmit={handleReservation}>

          <label>Guest Name</label>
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

          <label>Select Hotel</label>
          <select
            value={hotel}
            onChange={(e) => setHotel(e.target.value)}
            required
          >
            <option value="">Choose a hotel</option>
            <option value="Grand Palace Hotel">
              Grand Palace Hotel
            </option>
            <option value="Royal Comfort Hotel">
              Royal Comfort Hotel
            </option>
            <option value="Green Valley Resort">
              Green Valley Resort
            </option>
            <option value="City View Hotel">
              City View Hotel
            </option>
          </select>

          <div className="date-row">

            <div>
              <label>Check-in Date</label>
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  if (checkOut && e.target.value >= checkOut) {
                    setCheckOut("");
                  }
                }}
                required
              />
            </div>

            <div>
              <label>Check-out Date</label>
              <input
                type="date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>

          </div>

          <label>Number of Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5 Guests</option>
          </select>

          <button type="submit">
            Confirm Reservation
          </button>

        </form>

      </div>

      {reservation && (
        <div className="hotel-overlay">

          <div className="hotel-dialog">

            <div className="success-icon">✓</div>

            <h2>Reservation Successful!</h2>

            <p>Your reservation details:</p>

            <div className="reservation-details">

              <p>
                <strong>Guest:</strong> {reservation.name}
              </p>

              <p>
                <strong>Email:</strong> {reservation.email}
              </p>

              <p>
                <strong>Hotel:</strong> {reservation.hotel}
              </p>

              <p>
                <strong>Check-in:</strong> {reservation.checkIn}
              </p>

              <p>
                <strong>Check-out:</strong> {reservation.checkOut}
              </p>

              <p>
                <strong>Guests:</strong> {reservation.guests}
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
