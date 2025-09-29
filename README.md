# AI-Assisted Knowledge Quiz

An interactive quiz app powered by AI, where users can select a topic, answer multiple-choice questions, and receive custom feedback.

---

## 1. Project Setup & Demo

### Web

**Clone the repository:**
git clone https://github.com/NirmalyaDash/ai-quiz-app.git


**Navigate to the project folder:**


cd ai-quiz-app


**Install dependencies:**


npm install


**Run locally:**


npm start


Open in browser at [http://localhost:3000](http://localhost:3000)

---

### Mobile

- **iOS:** Open project in Xcode and run on simulator/device.
- **Android:** Run `./gradlew assembleDebug` or launch via Android Studio.

**Demo:** Provide a screen recording (mobile) or hosted link (web) here.

---

## 2. Problem Understanding

This project aims to create an interactive quiz app powered by AI, where users can select a topic, answer multiple-choice questions, and receive custom feedback.

**Assumptions:**
- The app fetches 5 questions per topic from OpenTDB (simulated AI-generated content).
- Each question has 4 options with only one correct answer.
- Users are encouraged to answer quickly via a countdown timer.

---

## 3. AI Prompts & Iterations

**Initial prompt:**


Generate 5 multiple-choice questions on [Wellness, Technology, Science, History] with options and indicate the correct answer.


**Issues faced:**
- Malformed responses from API sometimes returned strings instead of arrays.
- Needed to decode HTML entities for display.

**Refined prompt & solution:**
- Ensure API returns JSON with `question`, `options` array, and `correctIndex`.
- Shuffle options for each question before displaying.

---

## 4. Architecture & Code Structure

**Main Files:**
- `App.jsx` – Main navigation between Topic Selection, Quiz, and Feedback screens.
- `screens/TopicSelection.jsx` – Select topic and fetch AI-generated questions.
- `screens/QuizScreen.jsx` – Display questions with navigation, progress bar, and countdown timer.
- `components/QuestionCard.jsx` – Reusable component for question display.
- `components/Timer.jsx` – Countdown timer with color-coded progress bar.
- `screens/FeedbackScreen.jsx` – Displays user score and custom feedback.
- `services/aiService.jsx` – Handles API calls to fetch questions.

**State Management:**
- React `useState` for local state (current question, selected answers, score).
- Props passed to reusable components for modularity.

---

## 5. Screenshots / Screen Recording



**Topic Selection Screen:** `src/assets/screenshots/topic-selection.png`

**Quiz Screen:** `src/assets/screenshots/quiz-screen.png`

**Feedback Screen:** `src/assets/screenshots/feedback-screen.png`

---

## 6. Known Issues / Improvements

**Current limitations:**
- Questions per topic are fixed at 5.
- No local storage for saving progress.
- Timer is fixed at 30 seconds per question (could be configurable).

**Potential improvements:**
- Add user authentication and high-score tracking.
- Store user progress in `localStorage` or backend.
- Add animations, hints, or sound effects for better gamification.
- Make it fully mobile responsive and accessible.

---

## 7. Bonus Work

- Dark mode support with smooth transitions.
- Countdown timer with dynamic progress bar (green → yellow → red).
- Fade animations between questions using `CSSTransition`.
- Polished UI/UX with responsive layouts and progress indicators.