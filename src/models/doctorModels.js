const pool = require('../config/db.js');

const Doctors = {
  getAll: async () => {
    const query = `
      SELECT 
        id, nama, spesialis, jk, created_at, updated_at
      FROM dokter 
      ORDER BY nama ASC`;
    const result = await pool.query(query); 
    return result.rows;
  },

  create: async (nama, spesialis, jk) => {
    const query = `
      INSERT INTO dokter (
        nama, 
        spesialis, 
        jk
      ) VALUES ($1, $2, $3) 
      RETURNING 
        id,
        nama,
        spesialis,
        jk,
        created_at,
        updated_at`;
    const result = await pool.query(query, [nama, spesialis, jk]);
    return result.rows[0];
  },

  update: async (id, nama, spesialis, jk) => {
    const query = `
      UPDATE dokter 
      SET 
        nama = $1,
        spesialis = $2,
        jk = $3,
        updated_at = CURRENT_TIMESTAMP 
      WHERE id = $4
      RETURNING 
        id,
        nama,
        spesialis,
        jk,
        created_at,
        updated_at`;
    const result = await pool.query(query, [nama, spesialis, jk, id]);
    return result.rows[0];
  },

  delete: async (id) => {
    const query = 'DELETE FROM dokter WHERE id = $1';
    await pool.query(query, [id]);
  },

  getById: async (id) => {
    const query = `
      SELECT
        id,
        nama,
        spesialis,
        jk,
        created_at,
        updated_at
      FROM dokter
      WHERE id = $1`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
};

exports = module.exports = Doctors;
