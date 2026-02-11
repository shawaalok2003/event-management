import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import crypto from 'crypto';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Simple unique ID generator
export function generateId() {
    return Math.random().toString(36).substring(2, 9);
}

/**
 * SHA-256 Based Password Hashing
 * Note: In a real production environment, use bcrypt or argon2.
 * This implementation uses Node.js crypto for a zero-dependency secure-ish approach.
 */
export function hashPassword(password: string) {
    const salt = 'acxiom-platform-secret-salt'; // In production, use unique salts per user
    return crypto
        .createHmac('sha256', salt)
        .update(password)
        .digest('hex');
}

export function comparePassword(password: string, hash: string) {
    return hashPassword(password) === hash;
}
