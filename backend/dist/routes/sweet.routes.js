"use strict";
// backend/src/routes/sweet.routes.ts
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
const sweetController = __importStar(require("../controllers/sweet.controller"));
const router = (0, express_1.Router)();
// Public/protected sweet routes
router.post('/', auth_middleware_1.authenticate, sweetController.addSweet);
router.get('/', auth_middleware_1.authenticate, sweetController.getSweets);
router.get('/search', auth_middleware_1.authenticate, sweetController.searchSweets);
router.put('/:id', auth_middleware_1.authenticate, sweetController.updateSweet);
router.post('/:id/purchase', auth_middleware_1.authenticate, sweetController.purchaseSweet);
router.delete('/:id', auth_middleware_1.authenticate, auth_middleware_1.authorizeAdmin, sweetController.deleteSweet);
router.post('/:id/restock', auth_middleware_1.authenticate, auth_middleware_1.authorizeAdmin, sweetController.restockSweet);
exports.default = router;
