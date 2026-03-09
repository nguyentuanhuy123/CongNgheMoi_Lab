const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload"); // [cite: 135, 152]
const productController = require("../controllers/productController");

router.get("/", productController.renderProductsPage);
router.get("/products", productController.renderProductsPage);

// Upload ảnh [cite: 153]
router.post("/products", upload.single("image"), productController.createProduct);

// Xóa ảnh [cite: 178]
router.post("/products/delete/:id", productController.handleDeleteProduct);

module.exports = router;