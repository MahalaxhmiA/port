const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

const axios = require("axios");

app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://api.github.com/users/MahalaxhmiA/repos?sort=updated&per_page=6");
    const projects = response.data;
    res.render("portfolio", { projects });
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    res.render("portfolio", { projects: [] });
  }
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
