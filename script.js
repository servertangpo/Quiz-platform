// Quiz questions
const quizData = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Hypertext Markdown Language", "Hyperloop Machine Language", "Helicopters Terminals Motorboats Lamborginis"],
        answer: "Hypertext Markup Language"
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// Load question
function loadQuestion() {
    const quizContainer = document.getElementById("quiz");
    const q = quizData[currentQuestion];
    quizContainer.innerHTML = `
        <h3>${currentQuestion + 1}. ${q.question}</h3>
        ${q.options.map(option => `
            <label>
                <input type="radio" name="answer" value="${option}" ${userAnswers[currentQuestion] === option ? 'checked' : ''}>
                ${option}
            </label><br>
        `).join('')}
    `;
}

// Next question
function nextQuestion() {
    saveAnswer();
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

// Previous question
function prevQuestion() {
    saveAnswer();
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// Save selected answer
function saveAnswer() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        userAnswers[currentQuestion] = selected.value;
    }
}

// Submit quiz
function submitQuiz() {
    saveAnswer();
    score = 0;
    quizData.forEach((q, index) => {
        if (userAnswers[index] === q.answer) {
            score++;
        }
    });
    document.getElementById("result").innerHTML = `You scored ${score} out of ${quizData.length}`;
    document.getElementById("quiz").innerHTML = "";
    document.getElementById("prevBtn").style.display = "none";
    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("submitBtn").style.display = "none";
}

// Initialize quiz
loadQuestion();
