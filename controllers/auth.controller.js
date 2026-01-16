const bcrypt = require('bcrypt');
const User = require('../models/user.model');

exports.loginForm = (req, res) => {
    res.render('login');
};

exports.login = async (req, res) => {
    console.log('LOGIN CALLED');
    const { username, password } = req.body;
    const [[user]] = await User.findByUsername(username);

    if (!user) return res.redirect('/login');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.redirect('/login');

    req.session.user = user;
    req.session.save(() => {
        res.redirect('/');
    });
};


exports.logout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};
// FORM REGISTER
exports.registerForm = (req, res) => {
    res.render('register');
};

// XỬ LÝ REGISTER
exports.register = async (req, res) => {
    const { username, password } = req.body;

    // kiểm tra username đã tồn tại chưa
    const [[existingUser]] = await User.findByUsername(username);
    if (existingUser) {
        return res.send('Username đã tồn tại');
    }

    // hash mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // tạo user mới
    await User.create({ username, password: hashedPassword });

    res.redirect('/login'); // chuyển sang login
};

