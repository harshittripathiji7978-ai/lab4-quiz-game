// Lab 4: JavaScript Quiz Game
// Run this file in a browser's developer console.

// Store each question and its correct answer together in an object.
const quizQuestions = [
  {
    question: "Which language adds interactivity to a web page?",
    answer: "javascript"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answer: "a"
  },
  {
    question: "Which CSS property changes the text color?",
    answer: "color"
  },
  {
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    answer: "let"
  },
  {
    question: "Which array method adds an item to the end of an array?",
    answer: "push"
  },
  {
    question: "Which symbol is used for strict equality in JavaScript?",
    answer: "==="
  },
  {
    question: "Which method converts a string to lowercase?",
    answer: "tolowercase()"
  },
  {
    question: "Which browser function displays a message in a dialog box?",
    answer: "alert()"
  }
];

// Ask each question, check the answer, and show feedback immediately.
function runQuiz() {
  let score = 0;

  for (let index = 0; index < quizQuestions.length; index++) {
    const currentQuestion = quizQuestions[index];
    const response = prompt(
      `Question ${index + 1} of ${quizQuestions.length}\n\n${currentQuestion.question}`
    );

    // A canceled prompt returns null; treat it like an empty answer.
    const userAnswer = (response ?? "").toLowerCase().trim();

    if (userAnswer === currentQuestion.answer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert(`Incorrect. The correct answer is: ${currentQuestion.answer}`);
    }
  }

  // Show the final score after all questions have been answered.
  alert(`Quiz complete! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz when this file is pasted into the browser console.
runQuiz();
