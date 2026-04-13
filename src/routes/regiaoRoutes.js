const express = require('express');
const router = express.Router();
const controller = require('../controllers/regiaoController');

router.post('/', controller.criar);
router.get('/', controller.listar);

module.exports = router;