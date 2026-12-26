const express = require("express");
const movieController = require("../controllers/movies.controller");
const validate = require("../middleware/validate");
const methodNotAllowed = require("../middleware/methodNotAllowed");

const router = express.Router();

router
  .route("/")
  .get(movieController.list)
  .post(validate, movieController.create)
  .all(methodNotAllowed("GET, POST"));

router.get("/:id", movieController.getOne);

router.put("/:id", validate, movieController.replace);

router.patch("/:id", validate, movieController.update);

router.delete("/:id", movieController.remove);

module.exports = router;
