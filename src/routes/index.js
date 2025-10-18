const express = require('express');
const router = express.Router();

const DoctorRoutes = require('../routes/doctorRoute');

// register route
router.use('/doctors', DoctorRoutes);
router.use('/schedule-doctors', require('../routes/scheduleDoctorRoute'));  

module.exports = router;