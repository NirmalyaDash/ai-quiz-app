import React from "react";

export default function FeedbackScreen({ score, total, onRestart }) {
  const percent = (score / total) * 100;

  const getMessage = () => {
    if (percent === 100) return "Excellent! You got all questions correct! 🎉";
    if (percent >= 70) return "Good job! You have a good understanding. 👍";
    if (percent >= 40) return "Fair. Consider reviewing the topic. ⚠️";
    return "Needs improvement. Keep learning! 💪";
  };

  const getColor = () => {
    if (percent === 100) return "green";
    if (percent >= 70) return "blue";
    if (percent >= 40) return "orange";
    return "red";
  };

  return (
    <div className="feedback-container">
      <h1>Your Score: {score} / {total}</h1>

      <p style={{ color: getColor(), fontWeight: "bold" }}>{getMessage()}</p>

      {/* Confetti animation for perfect score */}
      {percent === 100 && <span className="confetti">🎊🎉</span>}

      <button className="nav-button" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}
