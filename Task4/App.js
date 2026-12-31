
import React, { useState } from "react";
import "./App.css";

function App() {
  const [question, setQuestion] = useState(
    "Which programming language do you like the most?"
  );

  const [options, setOptions] = useState([
    { name: "Java", votes: 0 },
    { name: "Python", votes: 0 },
    { name: "JavaScript", votes: 0 },
    { name: "C++", votes: 0 }
  ]);

  const [selected, setSelected] = useState("");
  const [voted, setVoted] = useState(false);

  const totalVotes = options.reduce(
    (total, option) => total + option.votes, 0
  );

  const handleVote = () => {
    if (!selected) {
      alert("Please select an option!");
      return;
    }

    setOptions(options.map(option =>
      option.name === selected
        ? { ...option, votes: option.votes + 1 }
        : option
    ));

    setVoted(true);
  };

  const resetPoll = () => {
    setOptions(options.map(option => ({
      ...option,
      votes: 0
    })));
    setSelected("");
    setVoted(false);
  };

  const getPercentage = (votes) => {
    return totalVotes === 0
      ? 0
      : Math.round((votes / totalVotes) * 100);
  };

  return (
    <div className="poll-container">
      <div className="poll-card">

        <div className="poll-icon">📊</div>

        <h1>Classroom Polling System</h1>
        <p className="poll-subtitle">
          Share your opinion and see the class results!
        </p>

        <div className="question-section">
          <h2>Today's Question</h2>
          <h3>{question}</h3>
        </div>

        <div className="options-section">
          {options.map((option, index) => (
            <div className="poll-option" key={index}>
              <label>
                <input
                  type="radio"
                  name="poll"
                  value={option.name}
                  checked={selected === option.name}
                  disabled={voted}
                  onChange={(e) => setSelected(e.target.value)}
                />
                {option.name}
              </label>

              {voted && (
                <div className="result-section">
                  <div className="progress-bg">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${getPercentage(option.votes)}%`
                      }}
                    ></div>
                  </div>
                  <span>
                    {option.votes} votes ({getPercentage(option.votes)}%)
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {!voted ? (
          <button className="vote-btn" onClick={handleVote}>
            Submit Vote
          </button>
        ) : (
          <>
            <div className="total-votes">
              <h3>Thank you for voting!</h3>
              <p>Total Votes: {totalVotes}</p>
            </div>

            <button className="reset-btn" onClick={resetPoll}>
              Reset Poll
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default App;
