const db = require('../db/mysql');

exports.findByUsername = (username) =>
    db.query('SELECT * FROM users WHERE username = ?', [username]);

exports.create = (user) =>
    db.query(
        'INSERT INTO users(username, password) VALUES (?, ?)',
        [user.username, user.password]
    );
