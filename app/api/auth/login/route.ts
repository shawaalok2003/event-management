import { NextRequest, NextResponse } from 'next/server';
import { getUsers } from '@/lib/db';
import { comparePassword } from '@/lib/utils';
import { createToken, setSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const users = await getUsers();
        const user = users.find((u: any) => u.email === email);

        if (!user || !comparePassword(password, user.password || user.passwordHash)) {
            return NextResponse.json(
                { error: 'Invalid email or password' },
                { status: 401 }
            );
        }

        const token = await createToken({
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name,
        });

        await setSession(token);

        return NextResponse.json({
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
        });
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
