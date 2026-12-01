import express from 'express';
import cors from 'cors';
import env from './config/env.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser tools (curl, health checks) that send no Origin header.
      if (!origin || env.clientOrigins.includes(origin)) {
        return callback(null, true);
      }
      const error = new Error(`Origin not allowed by CORS: ${origin}`);
      error.statusCode = 403;
      return callback(error);
    },
  }),
);
app.use(express.json());

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
