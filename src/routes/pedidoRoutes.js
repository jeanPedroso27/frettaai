const express = require('express');
const router = express.Router();
const controller = require('../controllers/pedidoController');

router.post('/', controller.criar);
router.get('/', controller.listar);
router.get('/data/:data', controller.listarPorData);
router.put('/:id/status', controller.atualizarStatus);
router.put('/:id/status', controller.atualizarStatus);

module.exports = router;