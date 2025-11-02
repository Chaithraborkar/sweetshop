// backend/src/models/User.ts

import { v4 as uuidv4 } from 'uuid'; 

export interface User {
    id: string; 
    username: string; 
    passwordHash: string; 
    role: 'customer' | 'admin'; 
}

//  IMPORTANT: In-Memory Database Stub. REPLACE THIS with a real DB connection.
const database: User[] = [];

export const UserModel = {
    // Find a user by their unique username
    async findByUsername(username: string): Promise<User | undefined> {
        return database.find(u => u.username === username);
    },

    // Save a new user
    async save(user: Omit<User, 'id'>): Promise<User> { 
        const newUser: User = { 
            ...user, 
            id: uuidv4(),
        };
        database.push(newUser);
        return newUser;
    },
    
    // Find all users (used for determining the first admin)
    async findAll(): Promise<User[]> {
        return database;
    }
};
