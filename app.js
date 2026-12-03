const express = require("express");
const fs = require("node:fs");
const morgan = require("morgan");

const app = express();

// app.use(express.static("./views"));

const homePage = fs.readFileSync("./views/index.html", "utf-8");

// function logger(req) {
//   console.log("METHOD:", req.method, "URL:", req.url);
// }

app.use((req, res, next) => {
  console.log("MIDDELWARE 1");
  console.log("METHOD:", req.method, "URL:", req.url);
  next();
});

app.use((req, res, next) => {
  console.log("MIDDELWARE 2");
  next();
});

app.use(morgan("dev"))

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/about", (req, res) => {
  res.send("About From Express");
});

app.get("/products", (req, res) => {
  res.send([
    { id: 1, title: "product 1" },
    { id: 2, title: "product 2" },
  ]);
});

app.listen("5000", () => {
  console.log("listening on port 5000");
});
