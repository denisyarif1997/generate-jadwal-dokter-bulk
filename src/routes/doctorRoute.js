const express = require('express');
const router = express.Router();
const DoctorsController = require('../controller/doctor/doctorController');


router.get('/', DoctorsController.getAll);
router.get('/:id', DoctorsController.getById);
router.post('/', DoctorsController.create);
router.put('/:id', DoctorsController.update);
router.delete('/:id', DoctorsController.delete);    
module.exports = router;