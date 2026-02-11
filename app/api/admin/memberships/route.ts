import { NextRequest, NextResponse } from 'next/server';
import { getMemberships, saveMemberships, getUsers } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { generateId } from '@/lib/utils';
import { Membership, MembershipPlan } from '@/lib/types';

function calculateEndDate(start: Date, plan: MembershipPlan) {
    const months = plan === '6m' ? 6 : plan === '1y' ? 12 : 24;
    const end = new Date(start);
    end.setMonth(end.getMonth() + months);
    return end.toISOString();
}

export async function GET() {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const memberships = await getMemberships();
    return NextResponse.json(memberships);
}

export async function POST(request: NextRequest) {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { memberId, memberType, plan } = await request.json();
        const normalizedPlan: MembershipPlan = plan || '6m';

        if (!memberId || !memberType) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        if (!['user', 'vendor'].includes(memberType)) {
            return NextResponse.json({ error: 'Invalid member type' }, { status: 400 });
        }

        const users = await getUsers();
        const target = users.find((u: any) => u.id === memberId && u.role === memberType);
        if (!target) {
            return NextResponse.json({ error: 'Member not found for the given type' }, { status: 404 });
        }

        const memberships = await getMemberships();
        const startDate = new Date();
        const newMembership: Membership = {
            id: generateId(),
            membershipNumber: `MEM-${generateId().toUpperCase()}`,
            memberType,
            memberId,
            plan: normalizedPlan,
            startDate: startDate.toISOString(),
            endDate: calculateEndDate(startDate, normalizedPlan),
            status: 'active',
        };

        memberships.push(newMembership);
        await saveMemberships(memberships);

        return NextResponse.json(newMembership);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create membership' }, { status: 500 });
    }
}
