const Doctors = require('../../models/doctorModels');
// const { get } = require('../../routes');

const DoctorsController = {
  getAll: async (req, res) => {
    try {
      const doctor = await Doctors.getAll();
      res.json(doctor);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const doctor = await Doctors.getById(id);
      res.json(doctor);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const { nama, spesialis, jk } = req.body;
      const doctor = await Doctors.create(nama, spesialis, jk);
      res.status(201).json(doctor);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  update: async (req, res) => {
    try {
      const { id } = req.params;
      const { nama, spesialis, jk } = req.body;
      const doctor = await Doctors.update(id, nama, spesialis, jk);
      res.json(doctor);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  delete: async (req, res) => {
    try {
      const { id } = req.params;
      await Doctors.delete(id);
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = DoctorsController;
