const express = require("express");
const app = express();

app.use(express.json());

let quizzes = [
  { id: 1, question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text"], 
    answer: 0, duration: 60 }
];

let results = [];

// Admin creates quiz
app.post("/quiz", (req, res) => {
  quizzes.push(req.body);
  res.send("Quiz created successfully");
});

// Student attempts quiz
app.post("/submit", (req, res) => {
  const { student, answers, startTime } = req.body;

  if (Date.now() - startTime > 60000)
    return res.send("Time expired");

  let score = 0;

  quizzes.forEach((q, i) => {
    if (answers[i] === q.answer) score++;
  });

  results.push({ student, score });
  res.json({ student, score });
});

// Leaderboard
app.get("/leaderboard", (req, res) => {
  res.json(results.sort((a, b) => b.score - a.score));
});

app.listen(3000, () => console.log("Server running"));