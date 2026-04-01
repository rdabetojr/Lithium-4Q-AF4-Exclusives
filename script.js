const aboutScreen = document.getElementById("about-screen");
const aboutBtn = document.getElementById("about-btn");
const backBtn = document.getElementById("back-btn");
document.body.classList.add("home-bg");
const usernameInput = document.getElementById("username");
const errorMsg = document.getElementById("error-msg");
const welcomeBackDiv = document.getElementById("welcome-back");
const existingUsernameSpan = document.getElementById("existing-username");

function showWelcomeMessage() {
    if (playerName && playerName !== "") {
        existingUsernameSpan.textContent = playerName;
        welcomeBackDiv.style.display = "block";
        usernameInput.value = playerName;
    } else {
        welcomeBackDiv.style.display = "none";
    }
}

const QUESTIONS = [
    {
        question: "Huling El Bimbo by Eraserheads ”Magkahawak ang ating ___ At walang kamalay malay”",
        answers: [
            {text: "A. Braso", correct: false },
            {text: "B. Paa", correct: false },
            {text: "C. Kamay", correct: true },
            {text: "D. Balikat", correct: false },
        ]
    },
    {
        question: "End of Beginning by Djo ”And when I'm back in ___, I feel it Another version of me, I was in it”",
        answers: [
            {text: "A. Chicago", correct: true },
            {text: "B. Miami", correct: false },
            {text: "C. Polomolok", correct: false },
            {text: "D. Toronto", correct: false },
        ]
    },
    {
        question: "Smells Like Teen Spirit by Nirvana ”With the lights out, it's less ___ Here we are now, entertain us”",
        answers: [
            {text: "A. Safe", correct: false },
            {text: "B. Fun", correct: false },
            {text: "C. Boring", correct: false },
            {text: "D. Dangerous", correct: true },
        ]
    },
    {
        question: "Viva La Vida by Coldplay ”I hear ___ bells a-ringin' Roman Cavalry choirs are singin'”",
        answers: [
            {text: "A. American", correct: false },
            {text: "B. Italian", correct: false },
            {text: "C. Jerusalem", correct: true },
            {text: "D. Israeli", correct: false },
        ]
    },
    {
        question: "Magbalik by Callalily ”Tulad ng mundong hindi Tumitigil sa ___ Pag ibig 'di mapapagod”",
        answers: [
            {text: "A. Pag-ikot", correct: true },
            {text: "B. Pag-sabog", correct: false },
            {text: "C. Pag-takbo", correct: false },
            {text: "D. Pag-sigaw", correct: false },
        ]
    },
    {
        question: "Torete by Moira Dela Torre “Mabuti pang umiwas pero salamat narin at nag tagpo ___” ",
        answers: [
            {text: "A. Kailanman", correct: false },
            {text: "B. 'Di Pinagtagpo", correct: false },
            {text: "C. Torete", correct: true },
            {text: "D. Sampak", correct: false },
        ]
    },
    {
        question: "Ulan by Cueshé “Pero wag mag alala di na kita ___ alam ko namang ngayon may kapili kanang iba”",
        answers: [
            {text: "A. Guguluhin", correct: false },
            {text: "B. Gagambalahin", correct: true },
            {text: "C. Pakikielaman", correct: false },
            {text: "D. Gagamba", correct: false },
        ]
    },
    {
        question: "Mr. Loverman by Ricky Montgomery “I'm Mr. Loverman and I miss my lover, man I'm Mr. Loverman Oh I miss my ____”",
        answers: [
            {text: "A. Friend", correct: false },
            {text: "B. Girl", correct: false },
            {text: "C. Family", correct: false },
            {text: "D. Lover", correct: true },
        ]
    },
    {
        question: "Not Like Us by Kendrick Lamar “Tryna strike a chord but its probably a ___”",
        answers: [
            {text: "A. Kid", correct: false },
            {text: "B. Baby", correct: false },
            {text: "C. Minor", correct: true },
            {text: "D. Flat", correct: false },
        ]
    },
    {
        question: "Bohemian Rhapsody by Queen “Mama, just killed a man Put a gun against his head Pulled my ___, now he's dead.”",
        answers: [
            {text: "A. Finger", correct: false },
            {text: "B. Trigger", correct: true },
            {text: "C. Bullet", correct: false },
            {text: "D. Shot", correct: false },
        ]
    },
    {
        question: "Pag-ibig ay Kanibalismo II by Fitter Karma “Ibabalik kita ng buong-buo pangako' yon sa'yo, sa'yo lang ang ___ ko”",
        answers: [
            {text: "A. Katawan", correct: false },
            {text: "B. Kaluluwa", correct: false },
            {text: "C. Puso", correct: true },
            {text: "D. Isip", correct: false },
        ]
    },
    {
        question: "I Thought I Saw Your Face Today by She & Him “I thought i saw your ___ today”",
        answers: [
            {text: "A. Eyes", correct: false },
            {text: "B. Smile", correct: false },
            {text: "C. Hair", correct: false },
            {text: "D. Face", correct: true },
        ]
    },
    {
        question: "Panata by Tothapi “Litrato man natin ay kumupas ikaw aking noon, ngayon, at _____”",
        answers: [
            {text: "A. kahapon", correct: false },
            {text: "B. Bukas", correct: true },
            {text: "C. Ngayon", correct: false },
            {text: "D. Kailanman", correct: false },
        ]
    },
    {
        question: "Forget-me-Not by Laufey “Love you forever dont let go of me I'll die if I wither in your ___”",
        answers: [
            {text: "A. Arms", correct: false },
            {text: "B. Heart", correct: false },
            {text: "C. Memory", correct: true },
            {text: "D. Mind", correct: false },
        ]
    },
    {
        question: "Ale by the Bloomfields “Isang araw, nagmamaneho sa Cubao Aking nakita, babaeng saksakan ng ____”",
        answers: [
            {text: "A. Ganda", correct: true },
            {text: "B. Mabait", correct: false },
            {text: "C. Talino", correct: false },
            {text: "D. Yaman", correct: false },
        ]
    }
]

shuffle(QUESTIONS);
console.log(QUESTIONS);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--){
        const random = Math.floor(Math.random() * (i + 1));

        [array[i], array[random]] = [array[random], array[i]];
    }
}

const QUESTION_ELEMENT = document.getElementById("question");
const ANSWER_BUTTONS = document.getElementById("answer-btn");
const NEXT_BUTTON = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let playerName = "";

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    QUESTIONS.sort(() => Math.random() - 0.5);
    NEXT_BUTTON.innerHTML = "NEXT";
    showQuestion();
} //allows replay and initializes the quiz

function showQuestion() {
    resetState();

    let currentQuestion = QUESTIONS[currentQuestionIndex];
    let questionNumber = currentQuestionIndex + 1;

    QUESTION_ELEMENT.innerHTML = questionNumber + ". " + currentQuestion.question; //display Q num and Q text on screen
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button"); 
        button.innerHTML = answer.text; //sets btn txt
        button.classList.add("btn"); //classList interacts w/ css elements
        ANSWER_BUTTONS.appendChild(button); //add btn inside ans container

    if (answer.correct) {
        button.dataset.correct = answer.correct; //correct ans store it in custom data attribute
    }

    button.addEventListener("click", selectAnswer); //calls selectAnswer()
  });
}

function resetState() {
    NEXT_BUTTON.style.display = "none";

    let homeBtn = document.getElementById("home-btn");
    if (homeBtn) {
        homeBtn.style.display = "none";
    }

    ANSWER_BUTTONS.classList.remove("end-game");

    while (ANSWER_BUTTONS.firstChild) {
        ANSWER_BUTTONS.removeChild(ANSWER_BUTTONS.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct"); //green bg
        score++; //+1 score
  } else {
        selectedBtn.classList.add("incorrect"); //red bg
  }

  Array.from(ANSWER_BUTTONS.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  }); //loop through all btns, highlight correct ans & wrong ans, prevent multiple clicks

  NEXT_BUTTON.style.display = "block";
}

function showScore() {
    resetState();
    QUESTION_ELEMENT.innerHTML = `You scored ${score} out of ${QUESTIONS.length}!`;
    ANSWER_BUTTONS.classList.add("end-game");

    const playAgainBtn = document.createElement("button");
    playAgainBtn.innerHTML = "PLAY AGAIN?";
    playAgainBtn.classList.add("btn");
    playAgainBtn.addEventListener("click", () => {
        startQuiz();
    });
    
    const homeBtn = document.createElement("button");
    homeBtn.id = "home-btn";
    homeBtn.innerHTML = "RETURN TO HOMEPAGE";
    homeBtn.classList.add("btn");
    homeBtn.addEventListener("click", returnToHome);
    
    ANSWER_BUTTONS.appendChild(playAgainBtn);
    ANSWER_BUTTONS.appendChild(homeBtn);
    NEXT_BUTTON.style.display = "none";
}

function returnToHome() {
    document.querySelector(".app").style.display = "none";
    document.getElementById("home-screen").style.display = "block";
    document.body.classList.remove("quiz-bg");
    document.body.classList.add("home-bg");
    showWelcomeMessage();
    currentQuestionIndex = 0;
    score = 0;
}

function handleNextButton() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < QUESTIONS.length) {
        showQuestion();
  } else {
        showScore();
  }
}

NEXT_BUTTON.addEventListener("click", () => {
    if (currentQuestionIndex < QUESTIONS.length) {
        handleNextButton();
  } else {
        startQuiz();
  }
}); 


const homeScreen = document.getElementById("home-screen");
const startBtn = document.getElementById("start-btn");
const app = document.querySelector(".app");

startBtn.addEventListener("click", () => {
    let username = usernameInput.value.trim();

    if (username === "") {
        errorMsg.innerHTML = "Username is required!";
        return;
    }

    username = username.trim() //remove space at start and end
    const regex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d @$!%*?&_]{8,}$/;

    if (!regex.test(username)) {
        errorMsg.innerHTML = "Username must be at least 8 characters and include a letter, a number, and a special character! (may include blank spaces between them)";
        return;
    }

    playerName = username;
    errorMsg.innerHTML = "";

    welcomeBackDiv.style.display = "none";

    document.body.classList.remove("home-bg");
    document.body.classList.add("quiz-bg");

    homeScreen.style.display = "none";
    app.style.display = "block";

    document.querySelector(".app h1").innerHTML = "Greetings, " + playerName + "!";

    startQuiz(); //auto runs quiz when page loads
});

aboutBtn.addEventListener("click", () => {
    homeScreen.style.display = "none";
    aboutScreen.style.display = "block";
});

backBtn.addEventListener("click", () => {
    aboutScreen.style.display = "none";
    homeScreen.style.display = "block";
});

showWelcomeMessage();