const express = require("express");

const app = express();

app.use(express.json());

const courses = [
  {
    id: 1,
    title: "js course",
    price: 1000,
  },
  {
    id: 2,
    title: "css course",
    price: 100,
  },
];

// CRUD (Create / Read / Update / Delete)

// git all courses
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// get single course
app.get("/api/courses/:Id", (req, res) => {
  const courseId = Number(req.params.Id);
  const course = courses.find((course) => course.id === courseId);

  if (!course) {
    return res.status(404).json({ msg: "course not found" });
  }

  res.json(course);
});

app.post("/api/courses", (req, res) => {
  console.log(req.body);

  if(!req.body.title) {
    return res.status(400).json({error: 'title not provided'})
  }

  courses.push({ id: courses.length + 1, ...req.body }); 

  res.status(201).json(courses);
});

app.listen(5001, () => {
  console.log("listening on port: 5001");
});
