// import
const express = require("express");
const cors = require("cors");
const { Client } = require("pg");
const doctorRoutes = require("./src/routes/doctorRoute");

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection setup
const dbClient = new Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});



// Routes
app.get("/", (req, res) => {
  res.send("Test server running");
});

// Gunakan route dokter
app.use("/api/doctors", doctorRoutes);
app.use("/api/schedule-doctors", require("./src/routes/scheduleDoctorRoute"));

// Jalankan server
app.listen(port, () => console.log(`🚀 App listening on port ${port}`));

// Ekspor dbClient jika dibutuhkan oleh routes
module.exports = dbClient;
