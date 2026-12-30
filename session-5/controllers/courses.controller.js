let { courses } = require("../data/courses");
const { validationResult } = require("express-validator");

const getAllCourse = (req, res) => {
  res.json(courses);
};

const getCourse = (req, res) => {
  const courseId = Number(req.params.Id);
  const course = courses.find((course) => course.id === courseId);

  if (!course) {
    return res.status(404).json({ msg: "course not found" });
  }

  res.json(course);
};

const addCourse = (req, res) => {
  console.log(req.body);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }
  console.log("errors", errors);

  if (!req.body.title) {
    return res.status(400).json({ error: "title not provided" });
  }
  if (!req.body.price) {
    return res.status(400).json({ error: "price not provided" });
  }

  const course = { id: courses.length + 1, ...req.body };
  courses.push(course);

  res.status(201).json(course);
};

const updateCourse = (req, res) => {
  const courseId = Number(req.params.Id);
  let course = courses.find((course) => course.id === courseId);

  if (!course) {
    return res.status(404).json({ msg: "course not found" });
  }

  course = { ...course, ...req.body };

  res.status(200).json(course);
};

const deleteCourse = (req, res) => {
  const courseId = Number(req.params.Id);
  courses = courses.filter((course) => course.id != courseId);

  res.status(200).json({ success: true });
};

module.exports = {
  getAllCourse,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
