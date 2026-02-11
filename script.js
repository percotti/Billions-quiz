const questions = [

{ q: "What is the main goal of Billions Network?", a: ["Launch NFTs","Verify humans and AI agents privately","Create a meme coin","Run a DEX"], correct: 1 },
{ q: "Billions focuses on solving what problem?", a: ["Gas fees","Digital identity trust","Slow mining","Token inflation"], correct: 1 },
{ q: "What cryptographic method does Billions use?", a: ["SHA256","Zero-Knowledge Proofs","Proof of Work","SSL"], correct: 1 },
{ q: "Zero-Knowledge Proofs allow users to:", a: ["Reveal data","Prove without revealing data","Mine faster","Avoid gas"], correct: 1 },
{ q: "Billions verifies:", a: ["Only humans","Only AI bots","Humans and AI agents","Only devs"], correct: 2 },
{ q: "Billions helps prevent:", a: ["Token burns","Sybil attacks","NFT minting","Forks"], correct: 1 },
{ q: "A Sybil attack involves:", a: ["Fake identities","Slow transactions","Wallet hacks","Gas spikes"], correct: 0 },
{ q: "Billions operates in which space?", a: ["Web2","Web3 Infrastructure","Cloud","Gaming"], correct: 1 },
{ q: "Identity verification is:", a: ["Centralized","Manual","Privacy-preserving","Public"], correct: 2 },
{ q: "Billions builds trust between:", a: ["Exchanges","Governments","Humans and AI","Miners"], correct: 2 },
{ q: "Traditional identity systems are often:", a: ["Private","Decentralized","Centralized","Anonymous"], correct: 2 },
{ q: "ZK tech advantage is:", a: ["Faster blocks","Lower supply","Data privacy","Transparency"], correct: 2 },
{ q: "Decentralized identity reduces reliance on:", a: ["Smart contracts","Central authorities","Wallets","Gas"], correct: 1 },
{ q: "Billions contributes to:", a: ["Safer digital ecosystems","Meme trading","Cloud storage","Yield farming"], correct: 0 },
{ q: "Future of Web3 identity requires:", a: ["Centralization","Public passports","Privacy + verification","Email login"], correct: 2 },
{ q: "AI verification matters because:", a: ["AI mines","AI agents interact on-chain","AI replaces wallets","AI controls exchanges"], correct: 1 },
{ q: "Privacy prevents:", a: ["Data leaks","Gas spikes","Forks","Minting"], correct: 0 },
{ q: "Web3 identity is important for:", a: ["Security","Spam bots","Gas wars","Forking"], correct: 0 },
{ q: "Billions enhances:", a: ["Trust","Inflation","Mining","Bridges"], correct: 0 },
{ q: "Verified participants are:", a: ["Anonymous bots","Trusted users","Miners","Validators"], correct: 1 }

];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10;
let shuffledQuestions = [];

const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const resultScreen = document.getElementById("result-screen");
const finalScore = document.getElementById("final-score");
const highScoreEl = document.getElementById("high-score");
const retryBtn = document.getElementById("retry-btn");

const timerText = document.getElementById("timer-text");
const timerBar = document.getElementById("timer-bar");

startBtn.onclick = startQuiz;
retryBtn.onclick = startQuiz;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    shuffledQuestions = [...questions]
        .sort(() => Math.random() - 0.5)
        .slice(0, 5); // Only 5 per game

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    scoreEl.textContent = "Score: 0";

    showQuestion();
}

function showQuestion() {
    resetTimer();

    let q = shuffledQuestions[currentQuestion];
    questionEl.textContent = q.q;
    answersEl.innerHTML = "";

    let shuffledAnswers = q.a
        .map((answer, index) => ({ answer, index }))
        .sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach(option => {
        let btn = document.createElement("button");
        btn.textContent = option.answer;
        btn.onclick = () => selectAnswer(option.index === q.correct);
        answersEl.appendChild(btn);
    });
}

function selectAnswer(correct) {
    clearInterval(timer);

    if (correct) score++;

    scoreEl.textContent = "Score: " + score;

    currentQuestion++;

    if (currentQuestion < shuffledQuestions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 10;

    timerText.textContent = timeLeft + "s";
    timerBar.style.width = "100%";

    timer = setInterval(() => {
        timeLeft--;

        timerText.textContent = timeLeft + "s";
        timerBar.style.width = (timeLeft * 10) + "%";

        if (timeLeft <= 0) {
            clearInterval(timer);
            currentQuestion++;

            if (currentQuestion < shuffledQuestions.length) {
                showQuestion();
            } else {
                endQuiz();
            }
        }
    }, 1000);
}

function endQuiz() {
    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    finalScore.textContent = "Your Score: " + score + "/5";

    let highScore = localStorage.getItem("highScore") || 0;

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
    }

    highScoreEl.textContent = "High Score: " + highScore;
}
