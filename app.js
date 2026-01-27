const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("portfolio");
});

app.get("/contact", (req, res) => {
  res.render("form");
});

app.post("/contact", (req, res) => {
  console.log(req.body);
  res.send("Thank you for contacting me!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running at http://localhost:${process.env.PORT || 3000}`);
});
