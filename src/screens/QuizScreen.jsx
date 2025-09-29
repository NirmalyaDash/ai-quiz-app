import React, { useState, useRef } from "react";
import QuestionCard from "../components/QuestionCard";
import Timer from "../components/Timer";
import { CSSTransition, TransitionGroup } from "react-transition-group";

export default function QuizScreen({ questions, onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(
    Array(questions.length).fill(null)
  );
  const [timerKey, setTimerKey] = useState(0); // For resetting timer per question

  const nodeRef = useRef(null); // For CSSTransition

  const handleSelect = (index) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIndex] = index;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setTimerKey(prev => prev + 1); // reset timer
    } else {
      calculateScore();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setTimerKey(prev => prev + 1); // reset timer
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.correctIndex) score++;
    });
    onFinish(score);
  };

  const q = questions[currentIndex];

  return (
    <div className="quiz-screen">
      <h2>
        Question {currentIndex + 1} / {questions.length}
      </h2>

      {/* Overall progress bar */}
      <div className="progress-bar-container">
        <div
          className="progress-bar"
          style={{
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
          }}
        ></div>
      </div>

      {/* Timer per question */}
      <Timer
        duration={30}                  // 30 seconds per question
        onTimeUp={() => handleNext()}   // automatically move to next
        resetTrigger={timerKey}         // reset timer when question changes
      />

      {/* Question card with fade animation */}
      <TransitionGroup>
        <CSSTransition
          key={currentIndex}
          nodeRef={nodeRef}
          classNames="fade"
          timeout={300}
        >
          <div ref={nodeRef}>
            <QuestionCard
              question={q.question}
              options={q.options}
              selectedIndex={selectedAnswers[currentIndex]}
              onSelect={handleSelect}
            />
          </div>
        </CSSTransition>
      </TransitionGroup>

      {/* Navigation buttons */}
      <div className="navigation-buttons">
        <button
          className="nav-button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          Previous
        </button>
        <button className="nav-button" onClick={handleNext}>
          {currentIndex === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
