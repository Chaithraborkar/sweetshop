// backend/src/app.ts (Final version for backend routing)

import express from 'express';
import jwt from 'jsonwebtoken';
import authRoutes from './routes/auth.routes';
import sweetRoutes from './routes/sweet.routes';

const app = express();
app.use(express.json());

// Auth routes: /api/auth/...
app.use('/api/auth', authRoutes);

// Sweet/Inventory routes: /api/sweets/...
app.use('/api/sweets', sweetRoutes); // Integrate new routes (currently re-using auth routes until sweet routes are added)

// Basic API root / health endpoint
app.get('/api', (_req, res) => {
	return res.json({
		status: 'ok',
		message: 'Sweet Shop API',
		endpoints: ['/api/auth', '/api/sweets']
	});
});

// Development helper: issue a test JWT (DO NOT use in production)
app.get('/api/auth/test-token', (_req, res) => {
	const token = jwt.sign({ id: 'dev-user', role: 'admin' }, 'YOUR_SECRET_KEY', { expiresIn: '1d' });
	return res.json({ token });
});

export default app;
