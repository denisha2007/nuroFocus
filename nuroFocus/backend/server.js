const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

const dataFolder = path.join(__dirname, "data");
const dataFile = path.join(dataFolder, "sessions.json");
const frontendFolder = path.join(__dirname, "../frontend");

app.use(express.json());
app.use(express.static(frontendFolder));

function readSessions() {
    if (!fs.existsSync(dataFolder)) {
        fs.mkdirSync(dataFolder, { recursive: true });
    }

    if (!fs.existsSync(dataFile)) {
        fs.writeFileSync(dataFile, "[]");
    }

    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

function saveSessions(data) {
    fs.writeFileSync(
        dataFile,
        JSON.stringify(data, null, 2)
    );
}

app.get("/api/sessions", (req, res) => {
    res.json(readSessions());
});

app.post("/api/sessions", (req, res) => {

    const {
        game,
        difficulty,
        score,
        accuracy
    } = req.body;

    const session = {
        id: Date.now(),
        date: new Date().toISOString(),
        game,
        difficulty,
        score,
        accuracy
    };

    const sessions = readSessions();

    sessions.push(session);

    saveSessions(sessions);

    res.json(session);
});

app.delete("/api/sessions", (req, res) => {

    saveSessions([]);

    res.json({
        message: "History cleared"
    });
});

app.listen(PORT, () => {

    console.log(
        `NeuroFocus running at http://localhost:${PORT}`
    );

});