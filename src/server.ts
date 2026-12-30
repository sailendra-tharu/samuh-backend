import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/routes.ts';
import { corsOptions } from './config/corsOptions.ts';
import { pool } from './config/db.ts';

const app = express();

app.use(cors(corsOptions));
app.use(express.json());

app.get('/api/health/db', async (req, res) => {
  const start = performance.now();

  try {
    await pool.query('SELECT 1');

    const duration = performance.now() - start;

    res.status(200).json({
      status: 'Database connected',
      databaseTime: `${duration.toFixed(2)} ms`,
    });
  } catch (error) {
    console.error('Database health check failed:', error);

    res.status(500).json({
      status: 'Database connection failed',
    });
  }
});
app.use('/api', authRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
