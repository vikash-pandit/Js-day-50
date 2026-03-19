

const questionElement = document.getElementById("question");

const optionsContainer = document.getElementById("options");

const nextBtn = document.getElementById("nextBtn");

// Arrays of question
currentQuestionIndex = 0
let quizQuestions = [
  {
    question: "Who is the founder of JavaScript?",
    options: ["Brendan Eich", "Dennis Ritchie", "Bjarne Stroustrup", "James Gosling"],
    answer: 0
  },
  {
    question: "Who developed C language?",
    options: ["Bjarne Stroustrup", "Dennis Ritchie", "Guido van Rossum", "Elon Musk"],
    answer: 1
  },
  {
    question: "Who is the creator of C++?",
    options: ["James Gosling", "Bjarne Stroustrup", "Linus Torvalds", "Mark Zuckerberg"],
    answer: 1
  },
  {
    question: "Who created React?",
    options: ["Jordan Walke", "Dan Abramov", "Evan You", "Ryan Dahl"],
    answer: 0
  },
  {
    question: "Which company developed Java?",
    options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
    answer: 2
  }
];
function loadQuestion() {
  let currentQuestion = quizQuestions[currentQuestionIndex];

let questionText = currentQuestion.question;
// something → must be a DOM element

// value → can be text/data
questionElement.textContent = questionText
}


// 👉 How will ONE question look?

// Example thinking (don’t copy, think):

// question: ?

// options: ?

// answer: ?



































// How to Improve Logical Thinking for Coding

// Whenever you get stuck, ask these 4 questions:

// 1️⃣ Where is the data stored?
// 2️⃣ What new data do I have?
// 3️⃣ What operation do I want?
// 4️⃣ Which method does that operation?

// Whenever stuck, follow this loop:

// What do I have? (data)

// What do I want? (goal)

// What changes? (state)

// What triggers it? (event)

// What should happen next? (flow)