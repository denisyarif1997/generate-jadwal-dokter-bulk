const schedule_doctors = require('../../models/scheduleDoctorModels');

const ScheduleDoctorController = {
  getAll: async (_req, res) => {
    try {
      const schedule = await schedule_doctors.getAll();
      res.json(schedule);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
  try {
    const result = await schedule_doctors.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Schedule Doctor created successfully',
      data: result
    });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create schedule doctor',
      error: err.message 
    });
  }
},

  generateSchedule: async (req, res) => {
  try {
    const { 
      dokter_id, 
      start_date,
      end_date,
      jam_mulai,
      jam_selesai
    } = req.body;

    // Validasi input
    if (!dokter_id || !start_date || !end_date || !jam_mulai || !jam_selesai) {
      return res.status(400).json({
        success: false,
        message: "Data tidak lengkap. Dibutuhkan: dokter_id, start_date, end_date, jam_mulai, jam_selesai"
      });
    }

    // Parse tanggal
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);

    // Validasi
    if (startDate > endDate) {
      return res.status(400).json({
        success: false,
        message: "Tanggal mulai tidak boleh lebih besar dari tanggal selesai"
      });
    }

    // Generate array tanggal
    const dates = [];
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      const dateString = currentDate.toISOString().split('T')[0];
      dates.push(dateString);
      currentDate.setDate(currentDate.getDate() + 1);
    }

    // Prepare data untuk insert
    const schedules = dates.map(date => ({
      dokter_id: dokter_id,
      jam_mulai: jam_mulai,
      jam_selesai: jam_selesai,
      date: date,
      status: true
    }));

    // Bulk insert dengan validasi duplikat
    const result = await schedule_doctors.bulkCreate(schedules);

    // Response dengan info duplikat
    let message = `Berhasil membuat ${result.summary.total_created} jadwal`;
    
    if (result.summary.total_duplicates > 0) {
      message += ` dan melewati ${result.summary.total_duplicates} jadwal yang sudah ada`;
    }

    res.status(201).json({
      success: true,
      message: message,
      data: {
        total_requested: result.summary.total_requested,
        total_created: result.summary.total_created,
        total_duplicates: result.summary.total_duplicates,
        date_range: {
          from: start_date,
          to: end_date
        },
        created_schedules: result.created,
        duplicate_schedules: result.duplicates.length > 0 ? result.duplicates : undefined
      }
    });

  } catch (err) {
    console.error('Error generating schedule:', err);
    res.status(500).json({
      success: false,
      message: "Gagal membuat jadwal",
      error: err.message
    });
  }
},

  getById: async (req, res) => {
    try {
      const schedule = await schedule_doctors.getById(req.params.id);
      if (schedule) {
        res.json(schedule);
      } else {
        res.status(404).json({ error: 'Schedule not found' });
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  update: async (req, res) => {
    try {
      await schedule_doctors.update(req.params.id, req.body);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  delete: async (req, res) => {
    try {
      await schedule_doctors.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = ScheduleDoctorController;
