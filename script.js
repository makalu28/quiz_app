const questionElement = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("final-score");
const categoryBox = document.getElementById("category-selection");
const timerContainer = document.getElementById("timer-container");
const secondsSpan = document.getElementById("seconds");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let currentQuestions = [];

const allQuestions = {
    opca: [
        {
            question: "Koji je glavni grad Francuske?",
            answers: [
                { text: "Rim", correct: false },
                { text: "Pariz", correct: true },
                { text: "Madrid", correct: false },
                { text: "Berlin", correct: false }
            ]
        },
        {
            question: "Koja životinja je 'pustinjska lađa'?",
            answers: [
                { text: "Konj", correct: false },
                { text: "Deva", correct: true },
                { text: "Slon", correct: false }
            ]
        }
    ],
    programiranje: [
        {
            question: "Što znači HTML?",
            answers: [
                { text: "HyperText Markup Language", correct: true },
                { text: "High Tech Modern Language", correct: false },
                { text: "Hyperlink Text Mode", correct: false }
            ]
        },
        {
            question: "Koji simbol se koristi za ID u CSS-u?",
            answers: [
                { text: ".", correct: false },
                { text: "#", correct: true },
                { text: "&", correct: false }
            ]
        }
    ]
};

// Funkcija za odabir kategorije
function selectCategory(category) {
    currentQuestions = allQuestions[category];
    categoryBox.classList.add("hide");
    quizBox.classList.remove("hide");
    timerContainer.classList.remove("hide");
    startQuiz();
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Sljedeće pitanje";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = currentQuestions[currentQuestionIndex];
    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
    
    startTimer();
}

function resetState() {
    clearInterval(timer);
    nextButton.classList.add("hide");
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
    document.body.classList.remove("bg-correct", "bg-wrong");
}

function startTimer() {
    timeLeft = 15;
    secondsSpan.innerHTML = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        secondsSpan.innerHTML = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeOut();
        }
    }, 1000);
}

function handleTimeOut() {
    // Ako vrijeme istekne, označi točan odgovor i dopusti "Sljedeće"
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    document.body.classList.add("bg-wrong");
    nextButton.classList.remove("hide");
}

function selectAnswer(e) {
    clearInterval(timer);
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        document.body.classList.add("bg-correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
        document.body.classList.add("bg-wrong");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.classList.remove("hide");
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    resetState();
    quizBox.classList.add("hide");
    timerContainer.classList.add("hide");
    resultBox.classList.remove("hide");
    scoreText.innerHTML = `Rezultat: ${score} / ${currentQuestions.length}`;
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < currentQuestions.length) {
        handleNextButton();
    } else {
        location.reload(); // Ponovno pokretanje
    }
});