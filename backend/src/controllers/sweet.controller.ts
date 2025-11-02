// backend/src/controllers/sweet.controller.ts

import { Request, Response } from 'express';
import * as sweetService from '../services/sweet.service';
import { AuthenticatedRequest } from '../middleware/auth.middleware'; // Used for type hinting

// POST /api/sweets: Add a new sweet.
export const addSweet = async (req: Request, res: Response): Promise<Response> => {
    try {
        const newSweet = await sweetService.createSweet(req.body);
        return res.status(201).json(newSweet);
    } catch (error) {
        const err = error as any;
        if (err && err.message && err.message.includes('required')) {
            return res.status(400).json({ error: err.message });
        }
        console.error(error);
        return res.status(500).json({ error: 'Failed to add sweet.' });
    }
};

// GET /api/sweets: View a list of all available sweets.
export const getSweets = async (req: Request, res: Response): Promise<Response> => {
    try {
        const sweets = await sweetService.getAllSweets();
        return res.status(200).json(sweets);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch sweets.' });
    }
};

// GET /api/sweets/search: Search for sweets.
export const searchSweets = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { name, category, minPrice, maxPrice } = req.query;
        const query = {
            name: name as string,
            category: category as string,
            minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
            maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined
        };
        const results = await sweetService.searchSweets(query);
        return res.status(200).json(results);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to search sweets.' });
    }
};

// PUT /api/sweets/:id: Update a sweet's details.
export const updateSweet = async (req: Request, res: Response): Promise<Response> => {
    try {
        const updatedSweet = await sweetService.updateSweet(req.params.id, req.body);
        if (!updatedSweet) {
            return res.status(404).json({ error: 'Sweet not found.' });
        }
        return res.status(200).json(updatedSweet);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to update sweet.' });
    }
};

// DELETE /api/sweets/:id: Delete a sweet (Admin only).
export const deleteSweet = async (req: Request, res: Response): Promise<Response> => {
    try {
        const success = await sweetService.deleteSweet(req.params.id);
        if (!success) {
            return res.status(404).json({ error: 'Sweet not found.' });
        }
        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: 'Failed to delete sweet.' });
    }
};

// POST /api/sweets/:id/purchase: Purchase a sweet.
export const purchaseSweet = async (req: Request, res: Response): Promise<Response> => {
    try {
        const updatedSweet = await sweetService.purchaseSweet(req.params.id, 1);
        return res.status(200).json(updatedSweet);
    } catch (error) {
        const err = error as any;
        if (err && err.message && err.message.includes('stock')) {
            return res.status(400).json({ error: err.message });
        }
        if (err && err.message && err.message.includes('not found')) {
            return res.status(404).json({ error: err.message });
        }
        return res.status(500).json({ error: 'Purchase failed.' });
    }
};

// POST /api/sweets/:id/restock: Restock a sweet (Admin only).
export const restockSweet = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ error: 'Restock quantity must be positive.' });
        }
        const updatedSweet = await sweetService.restockSweet(req.params.id, quantity);
        return res.status(200).json(updatedSweet);
    } catch (error) {
        const err = error as any;
        if (err && err.message && err.message.includes('not found')) {
            return res.status(404).json({ error: err.message });
        }
        return res.status(500).json({ error: 'Restock failed.' });
    }
};
