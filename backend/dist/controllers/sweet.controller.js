"use strict";
// backend/src/controllers/sweet.controller.ts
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
exports.restockSweet = exports.purchaseSweet = exports.deleteSweet = exports.updateSweet = exports.searchSweets = exports.getSweets = exports.addSweet = void 0;
const sweetService = __importStar(require("../services/sweet.service"));
// POST /api/sweets: Add a new sweet.
const addSweet = async (req, res) => {
    try {
        const newSweet = await sweetService.createSweet(req.body);
        return res.status(201).json(newSweet);
    }
    catch (error) {
        const err = error;
        if (err && err.message && err.message.includes('required')) {
            return res.status(400).json({ error: err.message });
        }
        console.error(error);
        return res.status(500).json({ error: 'Failed to add sweet.' });
    }
};
exports.addSweet = addSweet;
// GET /api/sweets: View a list of all available sweets.
const getSweets = async (req, res) => {
    try {
        const sweets = await sweetService.getAllSweets();
        return res.status(200).json(sweets);
    }
    catch (error) {
        return res.status(500).json({ error: 'Failed to fetch sweets.' });
    }
};
exports.getSweets = getSweets;
// GET /api/sweets/search: Search for sweets.
const searchSweets = async (req, res) => {
    try {
        const { name, category, minPrice, maxPrice } = req.query;
        const query = {
            name: name,
            category: category,
            minPrice: minPrice ? parseFloat(minPrice) : undefined,
            maxPrice: maxPrice ? parseFloat(maxPrice) : undefined
        };
        const results = await sweetService.searchSweets(query);
        return res.status(200).json(results);
    }
    catch (error) {
        return res.status(500).json({ error: 'Failed to search sweets.' });
    }
};
exports.searchSweets = searchSweets;
// PUT /api/sweets/:id: Update a sweet's details.
const updateSweet = async (req, res) => {
    try {
        const updatedSweet = await sweetService.updateSweet(req.params.id, req.body);
        if (!updatedSweet) {
            return res.status(404).json({ error: 'Sweet not found.' });
        }
        return res.status(200).json(updatedSweet);
    }
    catch (error) {
        return res.status(500).json({ error: 'Failed to update sweet.' });
    }
};
exports.updateSweet = updateSweet;
// DELETE /api/sweets/:id: Delete a sweet (Admin only).
const deleteSweet = async (req, res) => {
    try {
        const success = await sweetService.deleteSweet(req.params.id);
        if (!success) {
            return res.status(404).json({ error: 'Sweet not found.' });
        }
        return res.status(204).send();
    }
    catch (error) {
        return res.status(500).json({ error: 'Failed to delete sweet.' });
    }
};
exports.deleteSweet = deleteSweet;
// POST /api/sweets/:id/purchase: Purchase a sweet.
const purchaseSweet = async (req, res) => {
    try {
        const updatedSweet = await sweetService.purchaseSweet(req.params.id, 1);
        return res.status(200).json(updatedSweet);
    }
    catch (error) {
        const err = error;
        if (err && err.message && err.message.includes('stock')) {
            return res.status(400).json({ error: err.message });
        }
        if (err && err.message && err.message.includes('not found')) {
            return res.status(404).json({ error: err.message });
        }
        return res.status(500).json({ error: 'Purchase failed.' });
    }
};
exports.purchaseSweet = purchaseSweet;
// POST /api/sweets/:id/restock: Restock a sweet (Admin only).
const restockSweet = async (req, res) => {
    try {
        const { quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ error: 'Restock quantity must be positive.' });
        }
        const updatedSweet = await sweetService.restockSweet(req.params.id, quantity);
        return res.status(200).json(updatedSweet);
    }
    catch (error) {
        const err = error;
        if (err && err.message && err.message.includes('not found')) {
            return res.status(404).json({ error: err.message });
        }
        return res.status(500).json({ error: 'Restock failed.' });
    }
};
exports.restockSweet = restockSweet;
