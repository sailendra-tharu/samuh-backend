import type { CorsOptions } from 'cors';

const allowedOrigins = [
  'http://localhost:5173',
  'https://hamro-samuh.vercel.app',
];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    console.log('Request origin:', origin);

    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.error('Blocked CORS origin:', origin);

    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
};
