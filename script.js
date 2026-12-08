// your JS code here. If required.
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "What is the largest mammal?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
        answer: "Blue Whale"
    },
    {
        question: "What is the chemical symbol for water?",
        options: ["O2", "H2O", "CO2", "NaCl"],
        answer: "H2O"
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
        answer: "Da Vinci"
    }
];

const quizContainer = document.getElementById("quiz-container");
const submitBtn = document.getElementById("submit-btn");
const scoreDisplay = document.getElementById("score-display");

// Session storage se purane answers nikalna
let userAnswers = JSON.parse(sessionStorage.getItem("userAnswers")) || {};

// Function to render quiz
function renderQuiz() {
    quizContainer.innerHTML = ""; 

    questions.forEach((q, index) => {
        const questionDiv = document.createElement("div");
        questionDiv.className = "question-block";

        const questionText = document.createElement("div");
        questionText.className = "question-text";
        questionText.textContent = `${index + 1}. ${q.question}`;
        questionDiv.appendChild(questionText);

        const optionsContainer = document.createElement("div");
        optionsContainer.className = "options-container";

        q.options.forEach(option => {
            const label = document.createElement("label");
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question-${index}`;
            radio.value = option;
            
            if (userAnswers[index] === option) {
                radio.checked = true;
            }

            radio.addEventListener("change", (e) => {
                userAnswers[index] = e.target.value;
                sessionStorage.setItem("userAnswers", JSON.stringify(userAnswers));
            });

            label.appendChild(radio);
            label.appendChild(document.createTextNode(` ${option}`));
            optionsContainer.appendChild(label);
        });

        questionDiv.appendChild(optionsContainer);
        quizContainer.appendChild(questionDiv);
    });
}

// Initial Render
renderQuiz();

// Score Calculation & Submit Logic
submitBtn.addEventListener("click", () => {
    let score = 0;
    questions.forEach((q, index) => {
        if (userAnswers[index] === q.answer) {
            score++;
        }
    });

    // Display Score
    scoreDisplay.textContent = `Your Score: ${score}/${questions.length}`;
    
    // Save Final Score to Local Storage (As requested by test case)
    localStorage.setItem("quizScore", score);
});