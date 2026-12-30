import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/routes.ts';
import { corsOptions } from './config/corsOptions.ts';
import { pool } from './config/db.ts';

const app = express();

app.use(cors(corsOptions));
app.use(express.json());

app.get('/ping', (req, res) => res.send('ok'));

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${Date.now() - start}ms`);
  });
  next();
});

app.get('/api/health/db', async (req, res) => {
  const results = [];

  try {
    for (let i = 1; i <= 3; i++) {
      const start = performance.now();

      await pool.query('SELECT 1');

      results.push({
        query: i,
        time: `${(performance.now() - start).toFixed(2)} ms`,
      });
    }

    res.json(results);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: 'Database connection failed',
    });
  }
});
app.use('/api', authRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
