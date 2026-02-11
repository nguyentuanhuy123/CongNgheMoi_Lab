const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const upload = require("../middlewares/upload");
const { isLoggedIn, isAdmin } = require("../middlewares/auth.middleware");

router.get("/", isLoggedIn, productController.getAll);
router.get("/add", isLoggedIn, isAdmin, productController.showAddForm);
router.post("/add", isLoggedIn, isAdmin, upload.single("image"), productController.create);
router.get("/edit/:id", isLoggedIn, isAdmin, productController.showEditForm);
router.post("/edit/:id", isLoggedIn, isAdmin, upload.single("image"), productController.update);
router.get("/delete/:id", isLoggedIn, isAdmin, productController.remove);

module.exports = router;
