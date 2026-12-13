import express from 'express';
import cors from 'cors';

import env from './config/env.js';
import routes from './routes/index.js';

import {
  notFound,
  errorHandler,
} from './middleware/errorHandler.js';

import { requestLogger } from './middleware/requestLogger.js';
const app = express();

// CORS configuration
// Request logging
app.use(requestLogger);

app.use(
  cors({
    origin(origin, callback) {
      // Allow curl, Postman and server-to-server requests.
      if (!origin || env.clientOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error(
        `Origin not allowed by CORS: ${origin}`
      );

      error.statusCode = 403;

      return callback(error);
    },

    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    allowedHeaders: ['Content-Type', 'Authorization'],

    optionsSuccessStatus: 204,

    maxAge: 86400,
  })
);

// Request parsing
app.use(express.json({ limit: '1mb' }));

app.use(express.urlencoded({
  extended: false,
  limit: '1mb',
}));

// API routes
app.use('/api', routes);

// Handle unknown routes
app.use(notFound);

// Central error handler (must remain last)
app.use(errorHandler);

export default app;