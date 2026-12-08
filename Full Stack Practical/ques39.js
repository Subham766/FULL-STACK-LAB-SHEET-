const express = require("express");
const app = express();

app.use(express.json());

let expenses = [];
let budget = 10000;

// Add expense (Create)
app.post("/expense", (req, res) => {
  expenses.push(req.body);
  res.send("Expense added");
});

// View expenses (Read)
app.get("/expense", (req, res) => {
  res.json(expenses);
});

// Update expense
app.put("/expense/:id", (req, res) => {
  expenses[req.params.id] = req.body;
  res.send("Expense updated");
});

// Delete expense
app.delete("/expense/:id", (req, res) => {
  expenses.splice(req.params.id, 1);
  res.send("Expense deleted");
});

// Monthly total and budget alert
app.get("/monthly", (req, res) => {
  let total = expenses.reduce(
    (sum, e) => sum + e.amount, 0
  );

  res.json({
    total,
    alert: total > budget ? "Budget Exceeded!" : "Within Budget"
  });
});

app.listen(3000, () => console.log("Server running"));