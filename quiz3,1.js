const questions = [
    {
        question: "Welches Versmaß gibt es NICHT?",
        answers: [
            { text: "A: Anapäst", correct: false },
            { text: "B: Jambus", correct: false },
            { text: "C: Hyperamphibrach", correct: true },
            { text: "D: Daktylus", correct: false }
        ]
    },
    {
        question: "Aus wie vielen Versen besteht ein Sonett?",
        answers: [
            { text: "A: 14", correct: true },
            { text: "B: 12", correct: false },
            { text: "C: 16", correct: false },
            { text: "D: 10", correct: false }
        ]
    },
     {
        question: "Was sind Kadenzen?",
        answers: [
            { text: "A: Anzahl der Silben", correct: false },
            { text: "B: Betonung einzelner Wörter", correct: false },
            { text: "C: Reimart eines Gedichtes", correct: false },
            { text: "D: Betonung der letzten Silbe des Verses", correct: true }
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