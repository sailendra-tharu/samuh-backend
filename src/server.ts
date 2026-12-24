import 'dotenv/config';
import express from 'express';
import authRoutes from './routes/routes.ts';

const app = express();

app.use(express.json());
app.use('/api', authRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
