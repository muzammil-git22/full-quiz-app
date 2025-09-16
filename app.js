let quiz = [
    {
        question: "What do we call the bright part of the day?",
        option:["Darkness","Evening","Night","Day"],
        currentAnswer: "Day"
    },
    {
        question: "Which animal lives in water?",
        option:["fish","dog","lion","cat"],
        currentAnswer: "fish"
    },
    {
        question: "What is your nationality?",
        option:["bangladesh","india","pakistan","iran"],
        currentAnswer: "pakistan"
    },
    {
        question: "What is the color of blood in our body?",
        option:["red","blue","green","yellow"],
        currentAnswer: "red"
    },
    {
        question: "From which side does the sun rise??",
        option:["East","West","North","South"],
        currentAnswer: "East"
    },
    {
        question: "What is the national flower of Pakistan?",
        option:["Sunflower","Lotus","Jasmine","Rose"],
        currentAnswer: "Jasmine"
    },
    {
        question: "What is the color of water?",
        option:["Blue","Clear (transparent)","Green","Black"],
        currentAnswer: "Clear (transparent)"
    },
    {
        question: "How many days are there in a week?",
        option:[8,7,6,5],
        currentAnswer: 7
    },
       {
        question: "How many colors are there in a rainbow?",
        option:[10,8,5,7],
        currentAnswer: 7
    },   {
        question: "How many hours are in one day?",
        option:[12,24,36,56],
        currentAnswer: 24
    },
];
let currentQuestion = 0;
let score = 0;
let answered = false; 
let scoreElement = document.getElementsByClassName("score")[0];
document.getElementById("restart").style.display = "none";

function displayQuestion() {
    if (currentQuestion >= quiz.length) {
        document.getElementById("questionElement").style.display = "none";
        document.getElementById("questionList").style.display = "none";
        document.getElementById("next").style.display = "none";
        document.getElementById("restart").style.display = "inline-block";
        scoreElement.innerHTML = "Your final score is: " + score + " / " + quiz.length;
        scoreElement.style.fontSize = "24px";
        scoreElement.style.fontWeight = "bold";
        return;
    }
    answered = false;

    let nextquestion = document.getElementById("next")
    nextquestion.style.display = "inline-block";
    document.getElementById("restart").style.display = "none";

    let questionElement = document.getElementById("questionElement");
    questionElement.style.display = "block";
    questionElement.innerHTML = quiz[currentQuestion].question;

    let questionList = document.getElementById("questionList");
    questionList.style.display = "block";
    questionList.innerHTML = "";

    for (let i = 0; i < quiz[currentQuestion].option.length; i++) {
        questionList.innerHTML += `<li onclick="selectAnswer(event)">${quiz[currentQuestion].option[i]}</li>`;
    }

    scoreElement.innerHTML = "Score: " + score;
}

function next() {
    if (!answered) {
        alert("pala selection ma click karo");
        return;
    }
    currentQuestion++;
    displayQuestion();
}
function selectAnswer(event) {
    if (event.target.innerHTML == quiz[currentQuestion].currentAnswer) {
        event.target.style.backgroundColor = "green";
        event.target.style.color = "white";
        score++;
    } else {
        event.target.style.backgroundColor = "red";
        event.target.style.color = "white";
    }
    answered = true;

    scoreElement.innerHTML = "Score: " + score;

    let options = document.getElementById("questionList").getElementsByTagName("li");
    for (let i = 0; i < options.length; i++) {
        options[i].onclick = null;
    }
}

function restart() {
    do {
        currentQuestion = 0;
        score = 0;
    } while (false);
    document.getElementById("questionElement").style.display = "block";
    document.getElementById("questionList").style.display = "block";
    document.getElementById("restart").style.display = "none";
    document.getElementById("next").style.display = "inline-block";

    scoreElement.innerHTML = "Score:" + score;

    displayQuestion();
}

displayQuestion();
