const express = require("express");
const movieController = require("../controllers/movies.controller");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", movieController.list);

router.get("/:id", movieController.getOne);

router.post("/", validate, movieController.create);

router.put("/:id", validate, movieController.replace);

router.patch("/:id", validate, movieController.update);

router.delete("/:id", movieController.remove);

module.exports = router;
