const express = require('express');
const router = express.Router();
const controller = require('../controllers/product.controller');
const auth = require('../middleware/auth');

router.get('/', auth, controller.index);
router.post('/add', auth, controller.add);
router.get('/edit/:id', auth, controller.editForm);
router.post('/edit/:id', auth, controller.update);
router.get('/delete/:id', auth, controller.delete);

module.exports = router;
