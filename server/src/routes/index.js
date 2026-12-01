import { Router } from 'express';
import healthRoutes from './health.routes.js';

const router = Router();

// Mounted at /api in app.js. Register future route modules here.
router.use('/health', healthRoutes);

export default router;
