import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
    }
}

export async function readData<T>(filename: string): Promise<T[]> {
    await ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty array and create it
        await saveData(filename, []);
        return [];
    }
}

export async function saveData<T>(filename: string, data: T[]): Promise<void> {
    await ensureDataDir();
    const filePath = path.join(DATA_DIR, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export async function updateRecord<T extends { id: string }>(filename: string, id: string, updates: Partial<T>): Promise<T | null> {
    const data = await readData<T>(filename);
    const index = data.findIndex(item => item.id === id);
    if (index === -1) return null;

    data[index] = { ...data[index], ...updates };
    await saveData(filename, data);
    return data[index];
}

export async function deleteRecord<T extends { id: string }>(filename: string, id: string): Promise<boolean> {
    const data = await readData<T>(filename);
    const newData = data.filter(item => item.id !== id);
    if (data.length === newData.length) return false;

    await saveData(filename, newData);
    return true;
}

// Specific helpers
export const getUsers = () => readData<any>('users.json');
export const saveUsers = (data: any[]) => saveData('users.json', data);

export const getProducts = () => readData<any>('products.json');
export const saveProducts = (data: any[]) => saveData('products.json', data);

export const getOrders = () => readData<any>('orders.json');
export const saveOrders = (data: any[]) => saveData('orders.json', data);

export const getRequests = () => readData<any>('requests.json');
export const saveRequests = (data: any[]) => saveData('requests.json', data);

export const getMemberships = () => readData<any>('memberships.json');
export const saveMemberships = (data: any[]) => saveData('memberships.json', data);

export const getGuests = () => readData<any>('guests.json');
export const saveGuests = (data: any[]) => saveData('guests.json', data);
