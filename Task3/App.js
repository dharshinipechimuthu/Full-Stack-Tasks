
import React, { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "1. Which language is used for web development?",
    options: ["Python", "HTML", "C", "Java"],
    answer: "HTML"
  },
  {
    question: "2. What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "3. Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "**", "&&"],
    answer: "//"
  },
  {
    question: "4. Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  },
  {
    question: "5. Which keyword declares a variable in JavaScript?",
    options: ["int", "string", "let", "define"],
    answer: "let"
  }
];

function App() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (questionIndex, selectedOption) => {
    setAnswers({
      ...answers,
      [questionIndex]: selectedOption
    });
  };

  const calculateScore = () => {
    return questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all questions before submitting!");
      return;
    }

    setSubmitted(true);
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="quiz-container">
      <div className="quiz-card">

        <h1>Online Quiz</h1>
        <p className="quiz-subtitle">
          Test your knowledge of Web Development
        </p>

        <div className="quiz-info">
          <span>Total Questions: 5</span>
          <span>Marks: 5</span>
        </div>

        {questions.map((item, index) => (
          <div className="question-box" key={index}>
            <h3>{item.question}</h3>

            {item.options.map((option, i) => (
              <label className="option" key={i}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={option}
                  checked={answers[index] === option}
                  disabled={submitted}
                  onChange={() => handleAnswer(index, option)}
                />
                {option}
              </label>
            ))}
          </div>
        ))}

        {!submitted ? (
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Quiz
          </button>
        ) : (
          <div className="result-box">
            <h2>Quiz Completed!</h2>
            <h1>{calculateScore()} / 5</h1>
            <p>
              You answered {calculateScore()} questions correctly.
            </p>
            <button onClick={resetQuiz}>
              Try Again
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
