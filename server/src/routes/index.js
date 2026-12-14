import { Router } from 'express';
import healthRoutes from './health.routes.js';
import contactRoutes from './contact.routes.js';

const router = Router();

// Mounted at /api in app.js. Register future route modules here.
router.use('/health', healthRoutes);
router.use('/contact', contactRoutes);  

export default router;
