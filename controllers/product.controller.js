const Product = require('../models/product.model');

exports.index = async (req, res) => {
    const [products] = await Product.findAll();
    res.render('products', { products });
};

exports.add = async (req, res) => {
    await Product.create(req.body);
    res.redirect('/');
};

exports.editForm = async (req, res) => {
    const [[product]] = await Product.findById(req.params.id);
    res.render('edit', { product });
};

exports.update = async (req, res) => {
    await Product.update(req.params.id, req.body);
    res.redirect('/');
};

exports.delete = async (req, res) => {
    await Product.delete(req.params.id);
    res.redirect('/');
};

