const express = require('express');
const router = express.Router();
const controller = require('../controllers/auth.controller');

router.get('/login', controller.loginForm);
router.post('/login', controller.login);

router.get('/logout', controller.logout);

// --- Đăng ký ---
router.get('/register', controller.registerForm);
router.post('/register', controller.register);

module.exports = router;
