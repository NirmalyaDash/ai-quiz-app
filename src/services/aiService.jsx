export async function fetchQuiz(topic) {
  try {
    const categoryMap = {
      Wellness: 9,
      "Tech Trends": 18,
      Science: 17,
      History: 23,
    };

    const categoryId = categoryMap[topic] || 9;

    const response = await fetch(
      `https://opentdb.com/api.php?amount=5&category=${categoryId}&type=multiple`
    );
    const data = await response.json();

    return data.results.map((q) => {
      const questionText = decodeURIComponent(q.question);
      const correctAnswer = decodeURIComponent(q.correct_answer);
      const incorrectAnswers = q.incorrect_answers.map((opt) =>
        decodeURIComponent(opt)
      );

      const options = [...incorrectAnswers, correctAnswer].sort(
        () => Math.random() - 0.5
      );

      const correctIndex = options.findIndex((opt) => opt === correctAnswer);

      return {
        question: questionText,
        options,
        correctIndex,
      };
    });
  } catch (error) {
    console.error("Error fetching quiz:", error);
    return [];
  }
}
