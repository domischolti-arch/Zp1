const questions = [
    {
        question: "Wie ist die Funktionsgleichung der linearen Funktion?",
        answers: [
            { text: "A: f(x) = ax + b", correct: true },
            { text: "B: f(x) = ax² + bx + c", correct: false },
            { text: "C: f(x) = a/x", correct: false },
            { text: "D: f(x) = a^x", correct: false }
        ]
    },
    {
        question: "Was ist m in einer linearen Funktion?",
        answers: [
            { text: "A: Die Steigung", correct: true },
            { text: "B: Der y-Achsenabschnitt", correct: false },
            { text: "C: Die Nullstelle", correct: false },
            { text: "D: Der x-Achsenabschnitt", correct: false }
        ]
    },
    {
        question: "Wenn m < 0 wie sieht die Gleichung aus?",
        answers: [
            { text: "A: Gerade steigt", correct: false },
            { text: "B: Gerade verläuft waagerecht", correct: false },
            { text: "C: Gerade fällt", correct: true },
        ]
    },
   
    {
        question: "Wie ist die Formel für die Steigung m?",
        answers: [
            { text: "A: m = (y₂ - y₁) / (x₂ - x₁)", correct: true },
            { text: "B: m = (x₂ - x₁) / (y₂ - y₁)", correct: false },
            { text: "C: m = y₂ * y₁ / (x₂ * x₁)", correct: false },
            { text: "D: m = x₂ + x₁ / (y₂ + y₁)", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("answer-btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
    } else {
        selectedBtn.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        questionElement.innerText = "Quiz beendet!";
        answerButtons.innerHTML = "<h3>Danke fürs Mitspielen!</h3>";
        nextButton.style.display = "none";
    }
});

startQuiz();