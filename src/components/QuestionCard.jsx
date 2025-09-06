const QuestionCard = ({ question, answer, onAnswer }) => {
  return (
    <div className="question-card">
      <h3>{question.text}</h3>
      {question.options.map((opt, idx) => (
        <label key={idx} className="option">
          <input
            type="radio"
            name={question.id}
            value={opt}
            checked={answer === opt}
            onChange={() => onAnswer(question.id, opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
};

export default QuestionCard;
