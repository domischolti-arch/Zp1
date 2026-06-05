const questions = [
    {
        question: "Was heißt environment auf Deutsch?",
        answers: [
            { text: "A: Umwelt", correct: true },
            { text: "B: Environment", correct: false },
            { text: "C: Umfeld", correct: false },
            { text: "D: Kontext", correct: false }
        ]
    },
    {
        question: "Was heißt rights auf Deutsch?",
        answers: [
            { text: "A: Rechte", correct: true },
            { text: "B: Rechts", correct: false },
            { text: "C: Landmine", correct: false },
            { text: "D: Reime", correct: false }
        ]
    },
    {
        question: "Was heißt sacred auf Deutsch?",
        answers: [
            { text: "A: heilig", correct: true },
            { text: "B: Geheimnisvoll", correct: false },
            { text: "C: Wichtig", correct: false },
            { text: "D: Selten", correct: false }
        ]
    },
   
    {
        question: "Was heißt reconcilation auf Deutsch?",
        answers: [
            { text: "A: Versöhnung", correct: true },
            { text: "B: Konflikt", correct: false },
            { text: "C: Streit", correct: false },
            { text: "D: Frieden", correct: false }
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