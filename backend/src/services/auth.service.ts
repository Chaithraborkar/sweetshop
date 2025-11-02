// backend/src/services/auth.service.ts

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserModel, User } from '../models/User';

//  IMPORTANT: Replace 'YOUR_SECRET_KEY' with a strong key from a config file (e.g., .env)
const JWT_SECRET = 'YOUR_SECRET_KEY'; 

/**
 * Service logic for user registration.
 */
export const registerUser = async (username: string, password: string): Promise<Omit<User, 'passwordHash'>> => {
    
    if (await UserModel.findByUsername(username)) {
        throw new Error('User already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // CRITICAL: Determine role. Make the very first user who registers an 'admin'.
    // In a real system, you'd use a seed script or environment variable.
    const isFirstUser = (await UserModel.findAll()).length === 0;
    const role: 'customer' | 'admin' = isFirstUser ? 'admin' : 'customer';

    const newUser = await UserModel.save({ 
        username, 
        passwordHash, 
        role
    });

    const { passwordHash: _, ...userWithoutHash } = newUser;
    return userWithoutHash;
};

/**
 * Service logic for user login, password verification, and JWT generation.
 */
export const loginUser = async (username: string, password: string): Promise<{ token: string, user: Omit<User, 'passwordHash'> }> => {

    const user = await UserModel.findByUsername(username);
    if (!user) {
        throw new Error('Invalid username or password.');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
        throw new Error('Invalid username or password.');
    }

    // Generate the JWT with user ID and ROLE
    const token = jwt.sign(
        { id: user.id, role: user.role }, 
        JWT_SECRET, 
        { expiresIn: '1d' } 
    );

    const { passwordHash: _, ...userWithoutHash } = user;
    return { token, user: userWithoutHash };
};

// --- Minimal sweet-related stubs to satisfy controller calls ---
export async function createauth(body: any) {
    // minimal stub: echo back with an id
    return { id: 'sweet_stub', ...body };
}

export async function getAllSweets() {
    return [];
}

export async function searchSweets(query: any) {
    return [];
}

export async function updateSweet(id: string, body: any) {
    // pretend update succeeded
    return { id, ...body };
}

export async function deleteSweet(id: string) {
    return true;
}

export async function purchaseSweet(id: string, qty: number) {
    return { id, purchased: qty };
}

export async function restockSweet(id: string, qty: number) {
    return { id, restocked: qty };
}
