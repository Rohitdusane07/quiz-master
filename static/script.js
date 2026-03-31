let quizData = [];
let currentQuestion = 0;
let answers = [];

async function startQuiz() {
    let topic = document.getElementById("topic").value;

    let res = await fetch('/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
    });

    quizData = await res.json();

    currentQuestion = 0;
    answers = [];

    document.getElementById("submitBtn").style.display = "none";

    renderQuestion();
}

function renderQuestion() {
    let quizDiv = document.getElementById("quiz");

    let q = quizData[currentQuestion];

    let html = `
    <div class="question-card">
        <h3>Q${currentQuestion + 1}. ${q.question}</h3>
    `;

    q.options.forEach(opt => {
        html += `
        <div class="option" onclick="selectOption(this, '${opt}')">
            ${opt}
        </div>
        `;
    });

    html += `</div>`;
    quizDiv.innerHTML = html;

    updateProgress();
}

function selectOption(element, value) {
    let options = document.querySelectorAll(".option");
    options.forEach(opt => opt.classList.remove("selected"));

    element.classList.add("selected");

    answers[currentQuestion] = value;

    setTimeout(() => {
        currentQuestion++;

        if (currentQuestion < quizData.length) {
            renderQuestion();
        } else {
            document.getElementById("submitBtn").style.display = "block";
        }
    }, 400);
}

function updateProgress() {
    let progress = ((currentQuestion) / quizData.length) * 100;

    document.getElementById("progress").innerHTML =
        `<div class="progress-bar" style="width:${progress}%"></div>`;
}

function submitQuiz() {
    let score = 0;

    quizData.forEach((q, i) => {
        if (answers[i] === q.answer) score++;
    });

    document.getElementById("result").innerHTML = `🎯 Score: ${score}/10`;

    showChart(score);
    generateRoadmap(score);
}

function showChart(score) {
    let ctx = document.getElementById('chart');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Correct', 'Wrong'],
            datasets: [{
                data: [score, 10 - score]
            }]
        }
    });
}

function generateRoadmap(score) {
    let roadmap = "";

    if (score < 4) {
        roadmap = "Start from basics + watch tutorials + practice daily.";
    } else if (score < 7) {
        roadmap = "Revise and solve more problems.";
    } else {
        roadmap = "Go for advanced topics and projects.";
    }

    document.getElementById("roadmap").innerHTML =
        `<h3>📘 Roadmap</h3><p>${roadmap}</p>`;
}

async function generateRoadmapAI(score) {
    let topic = document.getElementById("topic").value;

    document.getElementById("roadmap").innerHTML = "Generating AI roadmap...";

    let res = await fetch('/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, score })
    });

    let data = await res.json();

    document.getElementById("roadmap").innerHTML =
        `<h3>🧠 AI Roadmap</h3><p>${data.roadmap}</p>`;
}