const express = require('express');
const router = express.Router();
const ScheduleDoctorController = require('../controller/doctor/scheduleDoctor');

router.get('/', ScheduleDoctorController.getAll);
router.post('/', ScheduleDoctorController.create);
router.post('/generate', ScheduleDoctorController.generateSchedule);
router.get('/:id', ScheduleDoctorController.getById);
router.put('/:id', ScheduleDoctorController.update);
router.delete('/:id', ScheduleDoctorController.delete);

module.exports = router;
