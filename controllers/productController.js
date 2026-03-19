const Product = require("../models/productModel");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const path = require("path");

exports.index = async (req, res) => {
  try {
    const allProducts = await Product.getAll();

    const q = req.query.q ? req.query.q.toLowerCase() : "";
    const minPrice = req.query.minPrice ? Number(req.query.minPrice) : null;
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : null;
    const minStock = req.query.minStock ? Number(req.query.minStock) : null;
    const maxStock = req.query.maxStock ? Number(req.query.maxStock) : null;

    const products = allProducts.filter(p => {
      let match = true;

      if (q) match = match && p.name.toLowerCase().includes(q);

      if (minPrice !== null) match = match && p.price >= minPrice;
      if (maxPrice !== null) match = match && p.price <= maxPrice;

      if (minStock !== null) match = match && p.unit_in_stock >= minStock;
      if (maxStock !== null) match = match && p.unit_in_stock <= maxStock;

      return match;
    });

    res.render("products/index", { products, q, minPrice, maxPrice, minStock, maxStock });
  } catch (err) {
    console.error("Lỗi index:", err);
    res.status(500).send("Lỗi server");
  }
};
exports.createForm = (req, res) => {
  res.render("products/create");
};

exports.create = async (req, res) => {
  try {
    const { name, price, unit_in_stock } = req.body;
    const file = req.file;

    const errors = [];
    if (!name || name.trim().length === 0) errors.push("Tên sản phẩm bắt buộc");
    if (!price || isNaN(price) || Number(price) < 0) errors.push("Giá không hợp lệ");
    if (!unit_in_stock || isNaN(unit_in_stock) || Number(unit_in_stock) < 0) errors.push("Số lượng không hợp lệ");

    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedTypes.includes(file.mimetype)) errors.push("Ảnh phải là JPEG, PNG hoặc GIF");
      if (file.size > 2 * 1024 * 1024) errors.push("Ảnh không được lớn hơn 2MB");
    }

    if (errors.length > 0) {
      return res.render("products/create", { errors, old: req.body });
    }

    const product = {
      id: uuidv4(),
      name: name.trim(),
      price: Number(price),
      unit_in_stock: Number(unit_in_stock),
      url_image: file ? "/uploads/products/" + file.filename : ""
    };

    await Product.create(product);
    res.redirect("/");
  } catch (err) {
    console.error("Lỗi create:", err);
    res.status(500).send("Thêm sản phẩm thất bại");
  }
};
exports.detail = async (req, res) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) return res.status(404).send("Sản phẩm không tồn tại");
    res.render("products/detail", { product });
  } catch (err) {
    console.error("Lỗi detail:", err);
    res.status(500).send("Lỗi server");
  }
};

exports.editForm = async (req, res) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) return res.status(404).send("Sản phẩm không tồn tại");
    res.render("products/edit", { product });
  } catch (err) {
    console.error("Lỗi editForm:", err);
    res.status(500).send("Lỗi server");
  }
};

exports.update = async (req, res) => {
  try {
    const { name, price, unit_in_stock } = req.body;
    const file = req.file;

    const old = await Product.getById(req.params.id);
    if (!old) return res.status(404).send("Sản phẩm không tồn tại");

    const errors = [];
    if (!name || name.trim().length === 0) errors.push("Tên sản phẩm bắt buộc");
    if (!price || isNaN(price) || Number(price) < 0) errors.push("Giá không hợp lệ");
    if (!unit_in_stock || isNaN(unit_in_stock) || Number(unit_in_stock) < 0) errors.push("Số lượng không hợp lệ");

    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedTypes.includes(file.mimetype)) errors.push("Ảnh phải là JPEG, PNG hoặc GIF");
      if (file.size > 2 * 1024 * 1024) errors.push("Ảnh không được lớn hơn 2MB");
    }

    if (errors.length > 0) {
      return res.render("products/edit", { 
        errors, 
        product: { 
          id: req.params.id, 
          name, 
          price, 
          unit_in_stock, 
          url_image: old.url_image 
        } 
      });
    }

    let image = old.url_image;
    if (file) {
      if (old.url_image) {
        const oldPath = path.join(__dirname, "..", "public", old.url_image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      image = "/uploads/products/" + file.filename;
    }
    const product = {
      id: req.params.id,
      name: name.trim(),
      price: Number(price),
      unit_in_stock: Number(unit_in_stock),
      url_image: image
    };

    await Product.update(product);

    res.redirect("/");
  } catch (err) {
    console.error("Lỗi update:", err);
    res.status(500).send("Cập nhật thất bại");
  }
};

exports.delete = async (req, res) => {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) return res.status(404).send("Sản phẩm không tồn tại");

    if (product.url_image) {
      const filePath = path.join(__dirname, "..", "public", product.url_image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Product.delete(req.params.id);
    res.redirect("/");
  } catch (err) {
    console.error("Lỗi delete:", err);
    res.status(500).send("Xóa thất bại");
  }
};