import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import authRoutes from './routes/routes.ts';
import { corsOptions } from './config/corsOptions.ts';

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use('/uploads', express.static(path.resolve('uploads')));

app.use('/api', authRoutes);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
