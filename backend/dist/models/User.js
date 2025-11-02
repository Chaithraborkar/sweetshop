"use strict";
// backend/src/models/User.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const uuid_1 = require("uuid");
//  IMPORTANT: In-Memory Database Stub. REPLACE THIS with a real DB connection.
const database = [];
exports.UserModel = {
    // Find a user by their unique username
    async findByUsername(username) {
        return database.find(u => u.username === username);
    },
    // Save a new user
    async save(user) {
        const newUser = {
            ...user,
            id: (0, uuid_1.v4)(),
        };
        database.push(newUser);
        return newUser;
    },
    // Find all users (used for determining the first admin)
    async findAll() {
        return database;
    }
};
