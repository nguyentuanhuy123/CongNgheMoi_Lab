const express = require("express");
const router = express.Router();

const controller = require("../controllers/product.controller");
const upload = require("../middleware/upload");

router.get("/", controller.getAll);

router.get("/add", (req, res) => {
  res.render("add");
});
router.post("/add", upload.single("image"), controller.create);

router.get("/edit/:id", controller.getById);
router.post("/edit/:id", upload.single("image"), controller.update);

router.get("/delete/:id", controller.remove);

module.exports = router;
