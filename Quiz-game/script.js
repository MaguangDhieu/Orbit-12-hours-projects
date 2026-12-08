//dom
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');



const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Saturn", correct: false },
            { text: "Jupiter", correct: false },
            { text: "Mars", correct: true }
        ]
    },
    {
        question: "What is the largest mammal in the world?",
        answers: [
            { text: "Elephant", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Giraffe", correct: false },
            { text: "Hippopotamus", correct: false }
        ]
    },
    {
        question: "What is the capital of Japan?",
        answers: [
            { text: "Beijing", correct: false },
            { text: "Seoul", correct: false },
            { text: "Tokyo", correct: true },
            { text: "Bangkok", correct: false }
        ]
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        answers: [
            { text: "Gold", correct: false },
            { text: "Oxygen", correct: true },
            { text: "Osmium", correct: false },
            { text: "Oganesson", correct: false }
        ]
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },   
            { text: "Indian Ocean", correct: false },   
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true }
        ]
    }
];
 let currentQuestionIndex = 0;
let score = 0;  
let answerDisabled = false; // Flag to track if answers are disabled

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent =0;
    console.log('Quiz started');
    startScreen.classList.remove("active"); 
    quizScreen.classList.add("active");
    showQuestion();
}
function showQuestion() {
    answerDisabled = false; 
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPercentage = (currentQuestionIndex  / quizQuestions.length) * 100;
    progressBar.style.width = progressPercentage + '%';
    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = '';
    currentQuestion.answers.forEach(answer => {
        const Button = document.createElement('button');
        Button.textContent = answer.text;
        Button.classList.add('answer-btn');

        Button.dataset.correct = answer.correct;
        Button.addEventListener('click', selectAnswer);
        answersContainer.appendChild(Button);

    
    });
}
function selectAnswer(event) {
    if (answerDisabled) return;
    answerDisabled = true;
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === 'true';

    Array.from(answersContainer.children).forEach(button => {
       if (button.dataset.correct === 'true') {
            button.classList.add('correct');
         } else if (button === selectedButton) {
            button.classList.add('incorrect');
        }
    });
    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
}, 1000);
}
function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) {
        resultMessage.textContent = "Perfect! you are a genius!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! you know your stuff!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good effort! keep learning!";
    }else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! but you can do better!";
    }
    else {
        resultMessage.textContent = "Keep practicing! you'll get better!";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}
