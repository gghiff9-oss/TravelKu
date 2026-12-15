
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.PGSSL === "true"
    ? { rejectUnauthorized: true }
    : undefined
});

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "TravelKu",
    status: "Online"
  });
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({
      status: "ok",
      database: "connected"
    });
  } catch (error) {
    res.status(503).json({
      status: "error",
      database: "unavailable"
    });
  }
});

app.listen(PORT, () => {
  console.log("TravelKu berjalan di port " + PORT);
});
