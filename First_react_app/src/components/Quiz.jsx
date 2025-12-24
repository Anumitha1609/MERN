import { useState } from "react";

function Quiz() {
  const questions = [
    {
      question: "Which tag is used to display text on a webpage?",
      options: ["<text>", "<p>", "<body>"],
      answer: "<p>",
    },
    {
      question: "Which property is used to change text color in CSS?",
      options: ["font-color", "color", "text-color"],
      answer: "color",
    },
    {
      question: "Which keyword is used to declare a variable in JavaScript?",
      options: ["int", "var", "string"],
      answer: "var",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userChoice, setUserChoice] = useState("");
  const [result, setResult] = useState("");
  const [showNext, setShowNext] = useState(false);

  const option = (choice) => {
    setUserChoice(choice);

    if (choice === questions[currentIndex].answer) {
      setResult("Correct Answer ✅");
    } else {
      setResult("Wrong Answer ❌");
    }

    setShowNext(true);
  };

  const nextQuestion = () => {
    setCurrentIndex(currentIndex + 1);
    setUserChoice("");
    setResult("");
    setShowNext(false);
  };

  if (currentIndex === questions.length) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        🎉 Quiz Completed!
      </h2>
    );
  }

  return (
    <div
      style={{
        width: "400px",
        margin: "100px auto",
        padding: "20px",
        border: "2px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "18px" }}>
        {questions[currentIndex].question}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <button onClick={() => option(questions[currentIndex].options[0])}>
            {questions[currentIndex].options[0]}
          </button>
          <button onClick={() => option(questions[currentIndex].options[1])}>
            {questions[currentIndex].options[1]}
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button onClick={() => option(questions[currentIndex].options[2])}>
            {questions[currentIndex].options[2]}
          </button>
        </div>
      </div>

      <p style={{ marginTop: "20px" }}>Your Choice: {userChoice}</p>
      <h3>{result}</h3>

      {showNext && (
        <button
          onClick={nextQuestion}
          style={{ marginTop: "10px" }}
        >
          Next Question →
        </button>
      )}
    </div>
  );
}

export default Quiz;
