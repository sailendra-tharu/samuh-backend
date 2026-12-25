import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/routes.ts';
import { corsOptions } from './config/corsOptions.ts';

const app = express();

app.use(cors(corsOptions));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Backend is working' });
});

app.use('/api', authRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
