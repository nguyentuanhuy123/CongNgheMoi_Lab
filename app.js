require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

const expressLayouts = require("express-ejs-layouts");
app.use(expressLayouts);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const productRoutes = require("./routes/productRoutes");
app.use("/", productRoutes);

const PORT = process.env.PORT || 3000;
const HOST = "localhost";

app.set("layout", "layout");
app.listen(PORT, () => {
  console.log("=================================");
  console.log("Server đang chạy thành công!");
  console.log(`Local:   http://${HOST}:${PORT}`);
  console.log("=================================");
});