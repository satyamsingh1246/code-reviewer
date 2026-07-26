const express = require('express');
const app = express();
const aiRoutes = require('./routes/ai.routes');
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
app.use('/ai', aiRoutes);

app.get("/", (req, res) => {
    res.send("Backend is running");
});


module.exports = app;