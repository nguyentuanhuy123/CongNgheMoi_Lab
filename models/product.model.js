const db = require('../db/mysql');

exports.findAll = () =>
    db.query('SELECT * FROM products');

exports.findById = (id) =>
    db.query('SELECT * FROM products WHERE id = ?', [id]);

exports.create = (p) =>
    db.query(
        'INSERT INTO products(name, price, quantity) VALUES (?, ?, ?)',
        [p.name, p.price, p.quantity]
    );

exports.update = (id, p) =>
    db.query(
        'UPDATE products SET name=?, price=?, quantity=? WHERE id=?',
        [p.name, p.price, p.quantity, id]
    );

exports.delete = (id) =>
    db.query('DELETE FROM products WHERE id = ?', [id]);
