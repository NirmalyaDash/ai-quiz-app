import React, { useState } from "react";
import "./App.css";


import TopicSelection from "./screens/TopicSelection";
import QuizScreen from "./screens/QuizScreen";
import FeedbackScreen from "./screens/FeedbackScreen";

function App() {
  const [screen, setScreen] = useState("topic"); // topic, quiz, feedback
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [darkMode, setDarkMode] = useState(false); // Dark mode toggle

  return (
    <div className={`app-container ${darkMode ? "dark" : ""}`}>
      <header>
        <h1>BrainSpark Quiz</h1>
        <button
          className="dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {screen === "topic" && (
        <TopicSelection
          onSelectTopic={(selectedTopic, generatedQuestions) => {
            setQuestions(generatedQuestions);
            setScreen("quiz");
          }}
        />
      )}

      {screen === "quiz" && (
        <QuizScreen
          questions={questions}
          onFinish={(finalScore) => {
            setScore(finalScore);
            setScreen("feedback");
          }}
        />
      )}

      {screen === "feedback" && (
        <FeedbackScreen
          score={score}
          total={questions.length}
          onRestart={() => {
            setScore(0);
            setQuestions([]);
            setScreen("topic");
          }}
        />
      )}
    </div>
  );
}

export default App;
