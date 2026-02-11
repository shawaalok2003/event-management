import { NextRequest, NextResponse } from 'next/server';
import { getMemberships, saveMemberships } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { Membership, MembershipPlan } from '@/lib/types';

function calculateEndDate(startIso: string, plan: MembershipPlan) {
    const start = new Date(startIso);
    const months = plan === '6m' ? 6 : plan === '1y' ? 12 : 24;
    const end = new Date(start);
    end.setMonth(end.getMonth() + months);
    return end.toISOString();
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const session = await getSession();
    if (!session || session.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { id } = await params;
        const { plan, action } = await request.json();
        const memberships = await getMemberships();
        const idx = memberships.findIndex((m: Membership) => m.id === id);

        if (idx === -1) {
            return NextResponse.json({ error: 'Membership not found' }, { status: 404 });
        }

        const record: Membership = memberships[idx];

        if (action === 'cancel') {
            memberships[idx] = { ...record, status: 'cancelled' };
        } else if (action === 'extend') {
            const targetPlan: MembershipPlan = plan || record.plan;
            memberships[idx] = {
                ...record,
                plan: targetPlan,
                endDate: calculateEndDate(record.endDate, targetPlan),
                status: 'active',
            };
        } else if (plan) {
            const targetPlan: MembershipPlan = plan;
            memberships[idx] = {
                ...record,
                plan: targetPlan,
                endDate: calculateEndDate(record.startDate, targetPlan),
            };
        }

        await saveMemberships(memberships);
        return NextResponse.json(memberships[idx]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update membership' }, { status: 500 });
    }
}
