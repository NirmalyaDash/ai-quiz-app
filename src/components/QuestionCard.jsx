import React from "react";

export default function QuestionCard({
  question,
  options,
  selectedIndex,
  onSelect,
}) {
  return (
    <div className="question-card">
      <h3 dangerouslySetInnerHTML={{ __html: question }} />

      {options.map((opt, i) => (
        <button
          key={i}
          className={`option-button ${selectedIndex === i ? "selected" : ""}`}
          onClick={() => onSelect(i)}
          dangerouslySetInnerHTML={{ __html: opt }}
        />
      ))}
    </div>
  );
}
