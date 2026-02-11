const express = require("express");
const session = require("express-session");
const path = require("path");
require("dotenv").config();


const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: "lab3-secret",
  resave: false,
  saveUninitialized: false
}));

app.use("/", require("./routes/auth.routes"));
app.use("/", require("./routes/product.routes"));
app.use("/categories", require("./routes/category.routes"));
app.use("/", require("./routes/log.routes"));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
