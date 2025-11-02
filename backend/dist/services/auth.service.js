"use strict";
// backend/src/services/auth.service.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
exports.createauth = createauth;
exports.getAllSweets = getAllSweets;
exports.searchSweets = searchSweets;
exports.updateSweet = updateSweet;
exports.deleteSweet = deleteSweet;
exports.purchaseSweet = purchaseSweet;
exports.restockSweet = restockSweet;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
//  IMPORTANT: Replace 'YOUR_SECRET_KEY' with a strong key from a config file (e.g., .env)
const JWT_SECRET = 'YOUR_SECRET_KEY';
/**
 * Service logic for user registration.
 */
const registerUser = async (username, password) => {
    if (await User_1.UserModel.findByUsername(username)) {
        throw new Error('User already exists.');
    }
    const salt = await bcrypt_1.default.genSalt(10);
    const passwordHash = await bcrypt_1.default.hash(password, salt);
    // CRITICAL: Determine role. Make the very first user who registers an 'admin'.
    // In a real system, you'd use a seed script or environment variable.
    const isFirstUser = (await User_1.UserModel.findAll()).length === 0;
    const role = isFirstUser ? 'admin' : 'customer';
    const newUser = await User_1.UserModel.save({
        username,
        passwordHash,
        role
    });
    const { passwordHash: _, ...userWithoutHash } = newUser;
    return userWithoutHash;
};
exports.registerUser = registerUser;
/**
 * Service logic for user login, password verification, and JWT generation.
 */
const loginUser = async (username, password) => {
    const user = await User_1.UserModel.findByUsername(username);
    if (!user) {
        throw new Error('Invalid username or password.');
    }
    const isMatch = await bcrypt_1.default.compare(password, user.passwordHash);
    if (!isMatch) {
        throw new Error('Invalid username or password.');
    }
    // Generate the JWT with user ID and ROLE
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    const { passwordHash: _, ...userWithoutHash } = user;
    return { token, user: userWithoutHash };
};
exports.loginUser = loginUser;
// --- Minimal sweet-related stubs to satisfy controller calls ---
async function createauth(body) {
    // minimal stub: echo back with an id
    return { id: 'sweet_stub', ...body };
}
async function getAllSweets() {
    return [];
}
async function searchSweets(query) {
    return [];
}
async function updateSweet(id, body) {
    // pretend update succeeded
    return { id, ...body };
}
async function deleteSweet(id) {
    return true;
}
async function purchaseSweet(id, qty) {
    return { id, purchased: qty };
}
async function restockSweet(id, qty) {
    return { id, restocked: qty };
}
