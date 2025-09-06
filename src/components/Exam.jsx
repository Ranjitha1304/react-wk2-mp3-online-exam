import { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import { useAuth } from "../context/AuthContext";

const dummyQuestions = [
  { id: "q1", text: "React is a ___?", options: ["Library", "Framework", "Language"], answer: "Library" },
  { id: "q2", text: "JSX stands for?", options: ["Java Syntax Extension", "JavaScript XML", "JSON XML"], answer: "JavaScript XML" },
];

const Exam = () => {
  const { role, logout } = useAuth();
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60); // 1 min exam
  const [score, setScore] = useState(null);

  // Handle answers
  const handleAnswer = (qid, ans) => {
    setAnswers((prev) => ({ ...prev, [qid]: ans }));
  };

  // Countdown Timer
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Auto save every 30s
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Auto-saving progress...", answers);
    }, 30000);

    return () => clearInterval(interval);
  }, [answers]);

  // Submit exam
  const handleSubmit = () => {
    let sc = 0;
    dummyQuestions.forEach((q) => {
      if (answers[q.id] === q.answer) sc++;
    });
    setScore(sc);
  };

  return (
    <div className="exam">
      <h2>Welcome {role === "teacher" ? "Teacher/Admin" : "Student"}!</h2>
      <button onClick={logout}>Logout</button>

      {role === "student" && (
        <>
          <p>⏳ Time Left: {timeLeft}s</p>
          {dummyQuestions.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              answer={answers[q.id]}
              onAnswer={handleAnswer}
            />
          ))}
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Exam
          </button>
          {score !== null && <h3>Your Score: {score}/{dummyQuestions.length}</h3>}
        </>
      )}

      {role === "teacher" && (
        <div className="teacher-panel">
          <h3>📋 Teacher/Admin Dashboard</h3>
          <p>Here you can upload/manage questions (future feature).</p>
        </div>
      )}
    </div>
  );
};

export default Exam;
