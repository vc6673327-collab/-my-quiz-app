const questions = [
    {
        question: "दुनिया का सबसे बड़ा महासागर कौन सा है?",
        answers: [
            { text: "अटलांटिक महासागर", correct: false },
            { text: "प्रशांत महासागर", correct: true },
            { text: "हिंद महासागर", correct: false },
            { text: "आर्कटिक महासागर", correct: false },
        ]
    },
    {
        question: "भारत की राजधानी क्या है?",
        answers: [
            { text: "मुंबई", correct: false },
            { text: "कोलकाता", correct: false },
            { text: "नई दिल्ली", correct: true },
            { text: "चेन्नई", correct: false },
        ]
    },
    {
        question: "सूर्य किस दिशा में उगता है?",
        answers: [
            { text: "पश्चिम", correct: false },
            { text: "उत्तर", correct: false },
            { text: "पूर्व", correct: true },
            { text: "दक्षिण", correct: false },
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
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
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `आपने ${questions.length} में से ${score} सवालों के सही जवाब दिए!`;
    nextButton.innerHTML = "फिर से खेलें";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz()