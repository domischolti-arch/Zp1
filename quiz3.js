const questions = [
    {
        question: "Was ist die erste Aufgabe beim Aufgabentypen 4b?",
        answers: [
            { text: "A: Inhalt zusammenfassen", correct: false },
            { text: "B: Eigene Stellungnahme", correct: false },
            { text: "C: TATTE-Verfahren", correct: true },
            { text: "D: Aufgabe überspringen", correct: false }
        ]
    },
    {
        question: "Worauf muss ich beim Verfassen des Inhaltes achten?",
        answers: [
            { text: "A: Eigene Worte", correct: true },
            { text: "B: Präsens", correct: true },
            { text: "C: Die Nullstelle", correct: false },
            { text: "D: Daumen drehen", correct: false }
        ]
    },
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