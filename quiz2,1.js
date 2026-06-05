const questions = [
    {
        question: "Canada ist das wievielt größte Land der Welt?",
        answers: [
            { text: "A: 5.", correct: false },
            { text: "B: 10.", correct: false },
            { text: "C: 15.", correct: false },
            { text: "D: 2.", correct: true }
        ]
    },
    {
        question: "Welche offizielle Sprache hat Canada neben Englisch noch?",
        answers: [
            { text: "A: Französisch", correct: true },
            { text: "B: Spanisch", correct: false },
            { text: "C: Deutsch", correct: false },
            { text: "D: Italienisch", correct: false }
        ]
    },
    {
        question: "Welche ist die meist verbreitete Sportart?",
        answers: [
            { text: "A: Fußball", correct: false },
            { text: "B: Basketball", correct: false },
            { text: "C: Ice Hockey", correct: true },
            { text: "D: Tennis", correct: false }
        ]
    },
   
    {
        question: "Wie viele Provinzen hat Canada?",
        answers: [
            { text: "A: 12", correct: false },
            { text: "B: 10", correct: true },
            { text: "C: 8", correct: false },
            { text: "D: 14", correct: false }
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