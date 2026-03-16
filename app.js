const express = require("express");
const app = express();
const port = 3000;

app.set("view engine", "ejs");

const webRoutes = require("./routes/web");
app.use("/", webRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});