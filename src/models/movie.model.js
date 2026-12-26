const fs = require("fs/promises");
const path = require("path");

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

module.exports = { findAll, findById };
