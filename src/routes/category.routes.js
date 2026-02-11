const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/category.controller");
const { isLoggedIn, isAdmin } = require("../middlewares/auth.middleware");

router.get("/", isLoggedIn, isAdmin, categoryController.getAll);
router.get("/add", isLoggedIn, isAdmin, categoryController.showAddForm);
router.post("/add", isLoggedIn, isAdmin, categoryController.add);
router.get("/edit/:id", isLoggedIn, isAdmin, categoryController.showEditForm);
router.post("/edit/:id", isLoggedIn, isAdmin, categoryController.update);
router.get("/delete/:id", isLoggedIn, isAdmin, categoryController.remove);

module.exports = router;
