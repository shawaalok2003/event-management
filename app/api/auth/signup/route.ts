import { NextRequest, NextResponse } from 'next/server';
import { getUsers, saveUsers } from '@/lib/db';
import { hashPassword, generateId } from '@/lib/utils';
import { createToken, setSession } from '@/lib/auth';
import { User, Role } from '@/lib/types';

export async function POST(request: NextRequest) {
    try {
        const { email, password, name, role, category } = await request.json();

        if (!email || !password || !name || !role) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        if (!['user', 'vendor', 'admin'].includes(role)) {
            return NextResponse.json(
                { error: 'Invalid role' },
                { status: 400 }
            );
        }

        const users = await getUsers();
        if (users.find((u: User) => u.email === email)) {
            return NextResponse.json(
                { error: 'User already exists' },
                { status: 400 }
            );
        }

        const newUser: User = {
            id: generateId(),
            email,
            name,
            password: hashPassword(password),
            role: role as Role,
            ...(role === 'vendor' && category ? { category } : {}),
            createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        await saveUsers(users);

        const token = await createToken({
            id: newUser.id,
            email: newUser.email,
            role: newUser.role,
            name: newUser.name,
        });

        await setSession(token);

        return NextResponse.json({
            user: {
                id: newUser.id,
                email: newUser.email,
                name: newUser.name,
                role: newUser.role,
            },
        });
    } catch (error) {
        console.error('Signup error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
