const questionEl = document.getElementById('questionRow');
const answerEl = document.getElementById('answerRow');
const nextButton = document.getElementById('nextButton');
const scorePointEl = document.getElementById('scorePoint');
const streakCountEl = document.getElementById('streakCount');
const backButton = document.getElementById('backButton');
const button = document.getElementById('overButton');

const questions = [
    {
        q: "Which animal is known as the Ship of the Desert?",
        options: ["Camel", "Llama", "Horse", "Elephant"],
        correct: "Camel"
    },
    {
        q: "What is the Captial of Frace",
        options: ["London", "Paris", "Monaco", "Berlin"],
        correct: "Paris"
    },
    {
        q: "Which Planet is known as the Red Planet?",
        options: ["Venus", "Jupiter", "Mars", "Satrun"],
        correct: "Mars"
    },
    {
        q: "What is the Largest Ocean on Earth",
        options: ["Atlantic", "Pacific", "Arctic", "Indian"],
        correct: "Pacific"
    },
    {
        q: "Which animal is the Largest land animal?",
        options: ["Hippo", "Giraffe", "African Elephant", "Rhino"],
        correct: "African Elephant"
    },
    {
        q: "How many days are in a Leap year?",
        options: ["365", "366", "364", "367"],
        correct: "366"
    },
    {
        q: "What is the Chemical Symbol for Gold?",
        options: ["Ag", "Fe", "Au", "Pb"],
        correct: "Au"
    },
    {
        q: "Which Country is home to Kangaroos",
        options: ["India", "Australia", "Brazil", "Kenya"],
        correct: "Australia"
    },
    {
        q: "What is 7 x 8?",
        options: ["54", "56", "48", "64"],
        correct: "56",
    },
    {
        q: "Which Language is used to style a Website?",
        options: ["CSS", "HTML", "Python", "JavaScript"],
        correct: "CSS"
    }
];

let current = 0;
let score = 0;
let answered = false;


  showQuestion();
nextButton.addEventListener('click', () => {
    current++;
    if (current < questions.length) {
          showQuestion();
    } else {
        questionEl.textContent = 'Quiz Finished! Your Score:' + score;
        answerEl.innerHTML = '';
    }
});

button.addEventListener('click', () => {
    current = 0;
    score = 0;
    scorePointEl.textContent = "Score: 0";
    showQuestion();
});

backButton.addEventListener('click', () => {
    if (current > 0) {
        current--;
         showQuestion();
    }
});


function showQuestion() {
    let currentQuestion = questions[current];
    questionEl.textContent = currentQuestion.q;
    answered = false;

    streakCountEl.textContent = "Streak:" + (current + 1);

    answerEl.innerHTML = '';
    currentQuestion.options.forEach(item => {
        const card = document.createElement('div');
        card.textContent = item;
        card.className = 'answer-card';

        card.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            if (item === currentQuestion.correct) {
                score += 10;
                scorePointEl.textContent = "Score:" + score;
                card.style.background = 'yellow';
            } else {
                score -= 10;
                scorePointEl.textContent = "Score:" + score;
                card.style.background = 'red';
            }

        });
        answerEl.appendChild(card);
    });    
}
showQuestion();



