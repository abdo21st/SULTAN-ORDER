import { NextResponse } from 'next/server';
import dbConnect from '@/app/lib/db';
import Transaction from '@/app/models/Transaction';

export async function GET() {
    const requestId = crypto.randomUUID();
    let stage: 'connect' | 'query' | 'serialize' = 'connect';

    try {
        await dbConnect();
        stage = 'query';
        // Get recent 50 transactions, sorted by date desc
        const transactions = await Transaction.find({})
            .sort({ date: -1 })
            .limit(50);

        stage = 'serialize';
        return NextResponse.json({ success: true, data: transactions }, { headers: { 'x-request-id': requestId } });
    } catch {
        console.error(JSON.stringify({ event: 'finance_transactions_fetch_failed', requestId, stage }));
        return NextResponse.json(
            { success: false, error: 'Failed to fetch transactions' },
            { status: 500, headers: { 'x-request-id': requestId } }
        );
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();

        const transaction = await Transaction.create(body);

        return NextResponse.json({ success: true, data: transaction }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
