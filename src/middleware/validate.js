const { validateMovie } = require("../models/movie.model");

function validate(req, res, next) {
  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({
      error: { status: 400, message: "Request body must be a JSON object" },
    });
  }
  const partial = req.method === "PATCH";

  const { errors, data } = validateMovie(body, { partial });

  if (errors.length > 0) {
    return res.status(400).json({
      error: { status: 400, message: "Validation falied", details: errors },
    });
  }

  req.body = data;
  next();
}

module.exports = validate;
