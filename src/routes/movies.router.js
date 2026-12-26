const express = require("express");
const movieController = require("../controllers/movies.controller");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", movieController.list);

router.get("/:id", movieController.getOne);

router.post("/", validate, movieController.create);

module.exports = router;
