const express = require("express");

const router = express.Router();
const courseController = require("../controllers/courses.controller");
const { validationSchema } = require("../middlewares/validationSchema");

router
  .route("/")
  .get(courseController.getAllCourse)
  .post(validationSchema(), courseController.addCourse);

router
  .route("/:Id")
  .get(courseController.getCourse)
  .patch(courseController.updateCourse)
  .delete(courseController.deleteCourse);

module.exports = router;
