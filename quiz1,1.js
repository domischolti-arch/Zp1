const questions = [
    {
        question: "Wie viel sind 10% von 50?",
        answers: [
            { text: "A: 10", correct: false },
            { text: "B: 15", correct: false },
            { text: "C: 5", correct: true },
            { text: "D: 20", correct: false }
        ]
    },
    {
        question: "Wie viel sind 100m in cm?",
        answers: [
            { text: "A: 10000", correct: true },
            { text: "B: 100", correct: false },
            { text: "C: 1000", correct: false },
            { text: "D: 10", correct: false }
        ]
    },
    {
        question: "Welche Zahl erfüllt die Gleichung 2x+5=17?",
        answers: [
            { text: "A: 9", correct: false },
            { text: "B: 7", correct: false },
            { text: "C: 8", correct: false },
            { text: "D: 6", correct: true }
        ]
    },
   
    {
        question: "Wie viel sind 3l in ml?",
        answers: [
            { text: "A: 300", correct: false },
            { text: "B: 3000", correct: true },
            { text: "C: 30", correct: false },
            { text: "D: 0.3", correct: false }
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