const express = require("express");
const movieController = require("./controllers/movies.controller");
const moviesRouter = require("./routes/movies.router");
const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const methodNotAllowed = require("./middleware/methodNotAllowed");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route("/").get(movieController.info).all(methodNotAllowed("GET"));

app.use("/api/movies", moviesRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
