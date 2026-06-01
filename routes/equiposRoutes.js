const express = require('express');
const router = express.Router();

const equiposController = require('../controllers/equiposController');

router.get('/', equiposController.index);

router.get('/nuevo', equiposController.create);

router.post('/guardar', equiposController.store);

router.get('/editar/:id', equiposController.edit);

router.post('/actualizar/:id', equiposController.update);

router.get('/eliminar/:id', equiposController.delete);

module.exports = router;