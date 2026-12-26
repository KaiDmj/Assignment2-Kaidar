const movieModel = require("../models/movie.model");

function info(req, res) {
  res.status(200).json({
    data: {
      fullName: "Kaidar Demezhan",
      group: "SE-2533",
      variant: 2,
      resource: "movies",
      endpoints: [
        "GET /",
        "GET /api/movies",
        "GET /api/movies?genre=<value>",
        "GET /api/movies/:id",
        "POST /api/movies",
        "PUT /api/movies/:id",
        "PATCH /api/movies/:id",
        "DELETE /api/movies/:id",
      ],
    },
  });
}

async function list(req, res) {
  const movies = await movieModel.findAll(req.query.genre);

  res.status(200).json({ count: movies.length, data: movies });
}
async function getOne(req, res) {
  const movie = await movieModel.findById(req.params.id);
  if (!movie) {
    return res
      .status(404)
      .json({ error: { status: 404, message: "Movie not found" } });
  }
  res.status(200).json({ data: movie });
}

async function create(req, res) {
  const movie = await movieModel.create(req.body);
  res.set("Location", "/api/movies/${movie.id}");
  res.status(201).json({ data: movie });
}

async function replace(req, res) {
  const movie = await movieModel.replace(req.params.id, req.body);
  if (!movie) {
    return res
      .status(404)
      .json({ error: { status: 404, message: "Movie not found" } });
  }
  res.status(201).json({ data: movie });
}

async function update(req, res) {
  const movie = await movieModel.update(req.params.id, req.body);
  if (!movie) {
    return res
      .status(404)
      .json({ error: { status: 404, message: "Movie not found" } });
  }
  res.status(200).json({ data: movie });
}

async function remove(req, res) {
  const deletedMovie = await movieModel.remove(req.params.id);
  if (!deletedMovie) {
    return res
      .status(404)
      .json({ error: { status: 404, message: "Movie not found" } });
  }
  res.status(204).end();
}

module.exports = { list, getOne, create, replace, update, remove, info };
