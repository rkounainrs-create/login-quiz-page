const questions = [
{
    question: "Which language is used for web development?",
    options: ["Java", "Python", "JavaScript", "C"],
    answer: "JavaScript"
},
{
    question: "What is the full form of HTML?",
    options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "None of the above"
    ],
    answer: "Hyper Text Markup Language"
},
{
    question: "What does CSS stands for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets", "Complete Style Sheets"],
    answer: "Cascading Style Sheets"
},
{
    question: "Which of the following is a JavaScript framework?",
    options: ["React", "Laravel", "Django", "Flask"],
    answer: "React"
},
{
    question: "Which of the following is not a programming language?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: "HTML"
}
];

let currentQuestionIndex = 0;

function loadQuestion() {

    let q = questions[currentQuestionIndex];

    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";

    q.options.forEach(option => {
        optionsHTML += `
            <label>
                <input type="radio" name="option" value="${option}">
                ${option}
            </label>
        `;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

document.getElementById("next-btn").addEventListener("click", () => {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".container").innerHTML =
            "<h2>Quiz Completed 🎉</h2>";
    }
});

loadQuestion();