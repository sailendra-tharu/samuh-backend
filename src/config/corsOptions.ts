import type { CorsOptions } from 'cors';

const allowedOrigins: string[] = [
  'http://localhost:5173',
  'https://yourdomain.com',
];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
};
