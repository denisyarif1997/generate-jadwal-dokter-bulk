const pool = require('../config/db');

const ScheduleDoctors = {

   getAll: async () => {
    const query = `
      select 
jd.id,
d.nama as dokter,
d.spesialis ,
jd.jam_mulai ,
jd.jam_selesai ,
jd."date" ,
jd.status 
from jadwal_dokter jd 
left join dokter d on d.id = jd.dokter_id `;
    const result = await pool.query(query); 
    return result.rows;
  },

  create: async (data) => {
  const { dokter_id, jam_mulai, jam_selesai, date, status } = data;
  const query = `
    INSERT INTO jadwal_dokter (
      dokter_id,
      jam_mulai,
      jam_selesai,
      date,
      status
    ) VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  const result = await pool.query(query, [dokter_id, jam_mulai, jam_selesai, date, status]);
  return result.rows[0];
},

 bulkCreate: async (schedules) => {
  if (schedules.length === 0) return [];

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    const results = [];
    const duplicates = [];
    const skipped = [];
    
    for (const schedule of schedules) {
      // Cek apakah jadwal sudah ada
      const checkQuery = `
        SELECT * FROM jadwal_dokter 
        WHERE dokter_id = $1 AND date = $2 AND jam_mulai = $3 AND jam_selesai = $4
      `;
      
      const existing = await client.query(checkQuery, [
        schedule.dokter_id,
        schedule.date,
        schedule.jam_mulai,
        schedule.jam_selesai
      ]);
      
      // Jika sudah ada, skip
      if (existing.rows.length > 0) {
        duplicates.push({
          date: schedule.date,
          jam_mulai: schedule.jam_mulai,
          jam_selesai: schedule.jam_selesai
        });
        skipped.push(existing.rows[0]);
        continue;
      }
      
      // Insert jika belum ada
      const insertQuery = `
        INSERT INTO jadwal_dokter (dokter_id, jam_mulai, jam_selesai, date, status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
      `;
      
      const result = await client.query(insertQuery, [
        schedule.dokter_id,
        schedule.jam_mulai,
        schedule.jam_selesai,
        schedule.date,
        schedule.status
      ]);
      
      results.push(result.rows[0]);
    }
    
    await client.query('COMMIT');
    
    return {
      created: results,
      duplicates: duplicates,
      skipped: skipped,
      summary: {
        total_requested: schedules.length,
        total_created: results.length,
        total_duplicates: duplicates.length
      }
    };
    
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
};

module.exports = ScheduleDoctors;
