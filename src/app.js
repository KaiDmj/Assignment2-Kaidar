const express = require("express");
const moviesRouter = require("./routes/movies.router");

const app = express();

app.get("/", (req, res) => {
  res.status(200).json({ data: { message: "Movies Api" } });
});
app.use(express.json());

app.use("/api/movies", moviesRouter);

module.exports = app;
