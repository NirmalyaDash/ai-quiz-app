import React, { useEffect, useState } from "react";

export default function Timer({ duration, onTimeUp, resetTrigger }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  // Reset timer whenever question changes
  useEffect(() => {
    setTimeLeft(duration);
  }, [resetTrigger, duration]);

  // Countdown logic
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

    return () => clearTimeout(timerId);
  }, [timeLeft, onTimeUp]); // include onTimeUp to satisfy ESLint

  // Calculate progress percentage
  const progressPercent = (timeLeft / duration) * 100;

  // Determine color based on remaining time
  let barColor = "#4caf50"; // green
  if (progressPercent <= 50 && progressPercent > 20) barColor = "#ffeb3b"; // yellow
  if (progressPercent <= 20) barColor = "#f44336"; // red

  return (
    <div style={{ marginBottom: "15px" }}>
      <div style={{ marginBottom: "5px", fontWeight: "bold" }}>
        Time Left: {timeLeft}s
      </div>
      <div
        style={{
          height: "8px",
          width: "100%",
          backgroundColor: "#e0e0e0",
          borderRadius: "5px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPercent}%`,
            backgroundColor: barColor,
            transition: "width 1s linear, background-color 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}
