let currentGame = "";
let score = 0;
let timer = 30;
let timerInterval;
let currentDifficulty = "Easy";

const gameArea = document.getElementById("gameArea");


// -----------------------------
// PAGE NAVIGATION
// -----------------------------

function showPage(page) {

    document.querySelectorAll(".page")
        .forEach(p => p.classList.remove("active"));

    document.getElementById(page)
        .classList.add("active");

    document.querySelectorAll(".nav")
        .forEach(n => n.classList.remove("active"));

    loadStats();
}


// -----------------------------
// START GAME
// -----------------------------

function startGame(game) {

    currentGame = game;

    currentDifficulty =
        document.getElementById("difficulty").value;

    document.getElementById("gameTitle")
        .textContent = game;

    document.getElementById("gameScore")
        .textContent = "0";

    document.getElementById("gameTime")
        .textContent = "30";

    showPage("gameScreen");

    gameArea.innerHTML = `
        <div>
            <h2>Ready?</h2>
            <br>
            <button class="primary"
                    onclick="beginCurrentGame()">
                Start Game
            </button>
        </div>
    `;
}


// -----------------------------
// BEGIN GAME
// -----------------------------

function beginCurrentGame() {

    score = 0;
    timer = 30;

    document.getElementById("gameScore")
        .textContent = score;

    document.getElementById("gameTime")
        .textContent = timer;

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        timer--;

        document.getElementById("gameTime")
            .textContent = timer;

        if (timer <= 0) {

            clearInterval(timerInterval);

            finishGame();

        }

    }, 1000);


    if (currentGame === "NeuroQuest") {
        neuroQuest();
    }

    else if (currentGame === "Memory Path") {
        memoryPath();
    }

    else if (currentGame === "Brain Reflex") {
        brainReflex();
    }

    else if (currentGame === "Pair Up") {
        pairUp();
    }

    else if (currentGame === "Pattern Builder") {
        patternBuilder();
    }

    else if (currentGame === "Direction Dash") {
        directionDash();
    }

    else if (currentGame === "Brain Sort") {
        brainSort();
    }

    else if (currentGame === "Recovery Runner") {
        recoveryRunner();
    }
}


// -----------------------------
// NEUROQUEST
// -----------------------------

function neuroQuest() {

    gameArea.innerHTML = "";

    createTarget();
}


function createTarget() {

    if (timer <= 0) return;

    const target =
        document.createElement("div");

    target.className = "target";

    target.textContent = "●";

    const maxX =
        gameArea.clientWidth - 70;

    const maxY =
        gameArea.clientHeight - 70;

    target.style.left =
        Math.random() * maxX + "px";

    target.style.top =
        Math.random() * maxY + "px";

    target.onclick = () => {

        score += 10;

        document.getElementById("gameScore")
            .textContent = score;

        target.remove();

        createTarget();
    };

    gameArea.appendChild(target);
}


// -----------------------------
// MEMORY PATH
// -----------------------------

function memoryPath() {

    gameArea.innerHTML = `
        <h2 id="memoryMessage">
            Watch the sequence...
        </h2>

        <div class="memory-buttons"
             id="memoryButtons">
        </div>
    `;

    const buttons =
        document.getElementById("memoryButtons");

    let sequence = [];

    let length =
        currentDifficulty === "Easy"
            ? 3
            : currentDifficulty === "Medium"
                ? 4
                : 5;

    for (let i = 0; i < length; i++) {

        sequence.push(
            Math.floor(Math.random() * 9)
        );

    }

    for (let i = 0; i < 9; i++) {

        const btn =
            document.createElement("button");

        btn.className = "memory-btn";

        btn.dataset.index = i;

        buttons.appendChild(btn);
    }

    let position = 0;

    function showNext() {

        if (position >= sequence.length) {

            document.getElementById(
                "memoryMessage"
            ).textContent =
                "Now repeat the sequence!";

            enableMemory();

            return;
        }

        const index =
            sequence[position];

        const btn =
            buttons.children[index];

        btn.classList.add("active");

        setTimeout(() => {

            btn.classList.remove("active");

            position++;

            setTimeout(showNext, 300);

        }, 600);
    }

    showNext();


    function enableMemory() {

        let userPosition = 0;

        [...buttons.children]
            .forEach(btn => {

                btn.onclick = () => {

                    const index =
                        Number(btn.dataset.index);

                    if (
                        index ===
                        sequence[userPosition]
                    ) {

                        btn.classList.add("active");

                        setTimeout(() => {
                            btn.classList.remove("active");
                        }, 200);

                        userPosition++;

                        if (
                            userPosition ===
                            sequence.length
                        ) {

                            score +=
                                sequence.length * 10;

                            document.getElementById(
                                "gameScore"
                            ).textContent =
                                score;

                            document.getElementById(
                                "memoryMessage"
                            ).textContent =
                                "Correct! 🎉";

                            setTimeout(() => {

                                userPosition = 0;

                                sequence =
                                    sequence.concat(
                                        Math.floor(
                                            Math.random() * 9
                                        )
                                    );

                                showNext();

                            }, 800);
                        }

                    }

                    else {

                        document.getElementById(
                            "memoryMessage"
                        ).textContent =
                            "Try again!";

                        userPosition = 0;
                    }

                };

            });
    }
}


// -----------------------------
// BRAIN REFLEX
// -----------------------------

function brainReflex() {

    gameArea.innerHTML = `
        <h2>
            Wait for the target...
        </h2>
    `;

    const delay =
        1000 + Math.random() * 2000;

    setTimeout(() => {

        if (timer <= 0) return;

        const target =
            document.createElement("button");

        target.className =
            "target";

        target.textContent =
            "TAP";

        target.style.left =
            "50%";

        target.style.top =
            "50%";

        target.onclick = () => {

            score += 10;

            document.getElementById(
                "gameScore"
            ).textContent = score;

            brainReflex();

        };

        gameArea.innerHTML = "";

        gameArea.appendChild(target);

    }, delay);
}


// -----------------------------
// PAIR UP
// -----------------------------

function pairUp() {

    gameArea.innerHTML = `
        <div class="cards"
             id="cards">
        </div>
    `;

    const symbols = [
        "🍎", "🍎",
        "⭐", "⭐",
        "🔵", "🔵",
        "❤️", "❤️"
    ];

    symbols.sort(() =>
        Math.random() - 0.5
    );

    const cards =
        document.getElementById("cards");

    let first = null;
    let second = null;

    symbols.forEach(symbol => {

        const card =
            document.createElement("button");

        card.className = "card";

        card.textContent = "?";

        card.dataset.symbol =
            symbol;

        card.onclick = () => {

            if (
                card === first ||
                card.disabled
            ) return;

            card.textContent =
                symbol;

            if (!first) {

                first = card;

            } else {

                second = card;

                if (
                    first.dataset.symbol ===
                    second.dataset.symbol
                ) {

                    score += 10;

                    first.disabled = true;
                    second.disabled = true;

                    first = null;
                    second = null;

                } else {

                    setTimeout(() => {

                        first.textContent = "?";
                        second.textContent = "?";

                        first = null;
                        second = null;

                    }, 700);

                }

            }

            document.getElementById(
                "gameScore"
            ).textContent = score;
        };

        cards.appendChild(card);

    });
}


// -----------------------------
// PATTERN BUILDER
// -----------------------------

function patternBuilder() {

    gameArea.innerHTML = `
        <h2 id="patternText">
            Remember the pattern
        </h2>
        <br>
        <div class="memory-buttons"
             id="patternGrid">
        </div>
    `;

    const grid =
        document.getElementById(
            "patternGrid"
        );

    for (let i = 0; i < 9; i++) {

        const btn =
            document.createElement("button");

        btn.className =
            "memory-btn";

        grid.appendChild(btn);
    }

    const pattern = [];

    const length =
        currentDifficulty === "Easy"
            ? 3
            : currentDifficulty === "Medium"
                ? 4
                : 5;

    while (
        pattern.length < length
    ) {

        const n =
            Math.floor(
                Math.random() * 9
            );

        if (!pattern.includes(n)) {
            pattern.push(n);
        }

    }

    pattern.forEach(index => {

        grid.children[index]
            .classList.add("active");

    });

    setTimeout(() => {

        [...grid.children]
            .forEach(btn =>
                btn.classList.remove("active")
            );

        document.getElementById(
            "patternText"
        ).textContent =
            "Click the correct pattern";

        [...grid.children]
            .forEach((btn, index) => {

                btn.onclick = () => {

                    if (
                        pattern.includes(index)
                    ) {

                        btn.classList.add(
                            "active"
                        );

                        score += 10;

                        document.getElementById(
                            "gameScore"
                        ).textContent =
                            score;

                    }

                };

            });

    }, 1500);
}


// -----------------------------
// DIRECTION DASH
// -----------------------------

function directionDash() {

    const directions = [
        "⬆️",
        "⬇️",
        "⬅️",
        "➡️"
    ];

    const correct =
        directions[
            Math.floor(
                Math.random() *
                directions.length
            )
        ];

    gameArea.innerHTML = `

        <h2>
            Select:
            ${correct}
        </h2>

        <br>

        <div>

        ${directions.map(d => `

            <button
                class="primary"
                onclick="directionAnswer('${d}','${correct}')">

                ${d}

            </button>

        `).join("")}

        </div>
    `;
}


function directionAnswer(
    answer,
    correct
) {

    if (answer === correct) {

        score += 10;

    } else {

        score = Math.max(
            0,
            score - 5
        );

    }

    document.getElementById(
        "gameScore"
    ).textContent =
        score;

    directionDash();
}


// -----------------------------
// BRAIN SORT
// -----------------------------

function brainSort() {

    const colors = [
        "RED",
        "BLUE",
        "GREEN",
        "YELLOW"
    ];

    const correct =
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ];

    gameArea.innerHTML = `

        <h2>
            Find:
            ${correct}
        </h2>

        <br>

        ${colors.map(c => `

            <button
                class="primary"
                onclick="sortAnswer('${c}','${correct}')">

                ${c}

            </button>

        `).join("")}

    `;
}


function sortAnswer(
    answer,
    correct
) {

    if (answer === correct) {

        score += 10;

    } else {

        score = Math.max(
            0,
            score - 5
        );

    }

    document.getElementById(
        "gameScore"
    ).textContent =
        score;

    brainSort();
}


// -----------------------------
// RECOVERY RUNNER
// -----------------------------

function recoveryRunner() {

    gameArea.innerHTML = `

        <div>

            <h2>
                Tap the target!
            </h2>

            <br>

            <button
                class="primary"
                onclick="runnerTap()">

                🟢 TAP

            </button>

        </div>
    `;
}


function runnerTap() {

    score += 5;

    document.getElementById(
        "gameScore"
    ).textContent =
        score;

    recoveryRunner();
}


// -----------------------------
// FINISH GAME
// -----------------------------

function finishGame() {

    clearInterval(timerInterval);

    const accuracy =
        Math.min(
            100,
            score
        );

    gameArea.innerHTML = `

        <div>

            <h2>
                Game Complete 🎉
            </h2>

            <br>

            <h3>
                Score: ${score}
            </h3>

            <br>

            <button
                class="primary"
                onclick="saveGame()">

                Save Result

            </button>

        </div>
    `;
}


// -----------------------------
// SAVE RESULT
// -----------------------------

async function saveGame() {

    await fetch(
        "/api/sessions",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                game:
                    currentGame,

                difficulty:
                    currentDifficulty,

                score:
                    score,

                accuracy:
                    Math.min(
                        100,
                        score
                    )

            })

        }
    );

    alert(
        "Your result has been saved!"
    );

    loadStats();

    showPage("progress");
}


// -----------------------------
// LOAD STATS
// -----------------------------

async function loadStats() {

    try {

        const response =
            await fetch(
                "/api/sessions"
            );

        const sessions =
            await response.json();

        document.getElementById(
            "totalGames"
        ).textContent =
            sessions.length;

        if (sessions.length > 0) {

            const scores =
                sessions.map(
                    s => s.score
                );

            const best =
                Math.max(...scores);

            const average =
                Math.round(
                    scores.reduce(
                        (a, b) =>
                            a + b,
                        0
                    ) /
                    scores.length
                );

            document.getElementById(
                "bestScore"
            ).textContent =
                best;

            document.getElementById(
                "averageScore"
            ).textContent =
                average;
        }

        loadHistory(sessions);

        loadChart(sessions);

    } catch (error) {

        console.log(error);

    }
}


// -----------------------------
// HISTORY
// -----------------------------

function loadHistory(sessions) {

    const body =
        document.getElementById(
            "historyBody"
        );

    body.innerHTML = "";

    sessions
        .slice()
        .reverse()
        .forEach(session => {

            const row =
                document.createElement(
                    "tr"
                );

            row.innerHTML = `

                <td>
                    ${session.game}
                </td>

                <td>
                    ${session.difficulty}
                </td>

                <td>
                    ${session.score}
                </td>

                <td>
                    ${session.accuracy}%
                </td>

                <td>
                    ${new Date(
                        session.date
                    ).toLocaleDateString()}
                </td>

            `;

            body.appendChild(row);

        });
}


// -----------------------------
// CHART
// -----------------------------

let chart;

function loadChart(sessions) {

    const canvas =
        document.getElementById(
            "progressChart"
        );

    if (!canvas) return;

    if (chart) {
        chart.destroy();
    }

    chart =
        new Chart(
            canvas,
            {

                type: "line",

                data: {

                    labels:
                        sessions.map(
                            (s, i) =>
                                `Game ${i + 1}`
                        ),

                    datasets: [{

                        label:
                            "Performance Score",

                        data:
                            sessions.map(
                                s =>
                                    s.score
                            ),

                        tension: 0.3,

                        fill: false

                    }]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio:
                        false,

                    scales: {

                        y: {

                            beginAtZero:
                                true

                        }

                    }

                }

            }
        );
}


// LOAD EVERYTHING

loadStats();