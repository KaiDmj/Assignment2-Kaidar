const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");
const { read } = require("fs");
const { sendNoContent } = require("../utils");
const MIN_YEAR = 1888;
const MIN_RATING = 0;
const MAX_RATING = 10;

const DATA_FILE = path.join(__dirname, "..", "..", "data", "movies.json");

async function readAll() {
  try {
    const text = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(text);
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, "[]");
      return [];
    }
    throw err;
  }
}

async function writeAll(records) {
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2));
}

async function findAll(genre) {
  let movies = await readAll();

  if (genre !== undefined) {
    movies = movies.filter(
      (movie) => movie.genre.toLowerCase() === genre.toLowerCase()
    );
  }
  return movies;
}

async function findById(id) {
  let movies = await readAll();
  let movie = movies.find((item) => item.id === id);

  return movie;
}

async function create(data) {
  const now = new Date().toISOString();
  const movie = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const movies = await readAll();
  movies.push(movie);
  await writeAll(movies);

  return movie;
}
function validateMovie(body, { partial = false } = {}) {
  const errors = [];
  const data = {};
  const { title, genre, year, rating } = body;
  const maxYear = new Date().getFullYear();

  if (title === undefined) {
    if (!partial) errors.push("title is required");
  } else if (typeof title !== "string" || title.trim() === "") {
    errors.push("title must be a non-empty string");
  } else {
    data.title = title.trim();
  }

  if (genre === undefined) {
    if (!partial) errors.push("genre is required");
  } else if (typeof genre !== "string" || genre.trim() === "") {
    errors.push("genre must be a non-empty string");
  } else {
    data.genre = genre.trim();
  }

  if (year !== undefined) {
    if (!Number.isInteger(year)) {
      errors.push("year must be an integer");
    } else if (year < MIN_YEAR || year > maxYear) {
      errors.push(`year must be between ${MIN_YEAR} and ${maxYear}`);
    } else {
      data.year = year;
    }
  }

  if (rating !== undefined) {
    if (typeof rating !== "number" || !Number.isFinite(rating)) {
      errors.push("rating must be a number");
    } else if (rating < MIN_RATING || rating > MAX_RATING) {
      errors.push(`rating must be between ${MIN_RATING} and ${MAX_RATING}`);
    } else {
      data.rating = rating;
    }
  }

  if (partial && errors.length === 0 && Object.keys(data).length === 0) {
    errors.push(
      "at least one of these fields is required: title, genre, year, rating"
    );
  }

  return { errors, data };
}

async function replace(id, data) {
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);

  if (index === -1) {
    return undefined;
  }

  const old = movies[index];
  movies[index] = {
    id: old.id,
    ...data,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(movies);

  return movies[index];
}

async function update(id, data) {
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);

  if (index === -1) {
    return undefined;
  }

  movies[index] = {
    ...movies[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(movies);

  return movies[index];
}

async function remove(id) {
  const movies = await readAll();
  const index = movies.findIndex((item) => item.id === id);

  if (index === -1) {
    return false;
  }

  movies.splice(index, 1);
  await writeAll(movies);

  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  validateMovie,
  replace,
  update,
  remove,
};
