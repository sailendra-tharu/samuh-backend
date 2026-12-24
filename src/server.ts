import 'dotenv/config';
import express from 'express';
import { pool } from './config/db.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Samuh API is running!',
  });
});

// Test database connection
app.get('/db-check', async (req, res) => {
  try {
    const result = await pool.query('SELECT current_database() AS database');

    res.json({
      message: 'Database connected successfully',
      database: result.rows[0].database,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Database connection failed',
    });
  }
});

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await pool.query('SELECT 1');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to database:', error);
    process.exit(1);
  }
}

startServer();
