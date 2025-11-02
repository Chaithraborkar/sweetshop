"use strict";
// backend/src/app.ts (Final version for backend routing)
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const sweet_routes_1 = __importDefault(require("./routes/sweet.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
// Auth routes: /api/auth/...
app.use('/api/auth', auth_routes_1.default);
// Sweet/Inventory routes: /api/sweets/...
app.use('/api/sweets', sweet_routes_1.default); // Integrate new routes (currently re-using auth routes until sweet routes are added)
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
    const token = jsonwebtoken_1.default.sign({ id: 'dev-user', role: 'admin' }, 'YOUR_SECRET_KEY', { expiresIn: '1d' });
    return res.json({ token });
});
exports.default = app;
