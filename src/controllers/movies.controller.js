const movieModel = require("../models/movie.model");

async function list(req, res) {
  const movies = await movieModel.findAll(req.query.genre);

  res.status(200).json({ count: movies.length, data: movies });
}

module.exports = { list };
