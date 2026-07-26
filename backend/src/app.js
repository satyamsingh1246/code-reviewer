const express = require('express');
const app = express();
const aiRoutes = require('./routes/ai.routes');
const cors = require("cors");

const allowedOrigins = [
  "http://localhost:5173",
  "https://code-reviewer-lyart-eight.vercel.app"
];

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.use('/ai', aiRoutes);




module.exports = app;