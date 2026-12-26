const express = require("express");
const moviesRouter = require("./routes/movies.router");
const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ data: { message: "Movies Api" } });
});

app.use("/api/movies", moviesRouter);

module.exports = app;
