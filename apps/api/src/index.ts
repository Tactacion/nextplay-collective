import express from 'express';
import cors from 'cors';
import { env } from './env';
import { errorHandler, notFoundHandler, asyncHandler } from './lib/errors';
import apiRouter from './routes';

const app = express();

// Middleware
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', asyncHandler(async (req, res) => {
  res.json({ ok: true });
}));

// API routes
app.use('/api', apiRouter);

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Start server
app.listen(env.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${env.PORT}`);
  console.log(`📡 CORS origin: ${env.CORS_ORIGIN}`);
});

export default app;
