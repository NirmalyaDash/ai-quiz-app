import React, { useState } from "react";
import { fetchQuiz } from "../services/aiService";

const topics = ["Wellness", "Tech Trends", "Science", "History"];

export default function TopicSelection({ onSelectTopic }) {
  const [loading, setLoading] = useState(false);

  const handleTopicSelect = async (topic) => {
    setLoading(true);
    try {
      const questions = await fetchQuiz(topic);
      if (questions.length === 0) {
        alert("No questions found. Try another topic.");
      } else {
        onSelectTopic(topic, questions);
      }
    } catch (err) {
      alert("Error fetching quiz. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="topic-selection">
      <h2>Select a Topic</h2>
      {loading ? (
        <div className="loader">Loading questions...</div>
      ) : (
        <div className="topics-grid">
          {topics.map((t) => (
            <button
              key={t}
              className="topic-button"
              onClick={() => handleTopicSelect(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
