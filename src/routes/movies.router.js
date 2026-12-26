const express = require("express");
const movieController = require("../controllers/movies.controller");

const router = express.Router();

router.get("/", movieController.list);

router.get("/:id", movieController.getOne);

router.post("/", movieController.create);

module.exports = router;
