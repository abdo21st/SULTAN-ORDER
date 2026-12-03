import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import dbConnect from '@/app/lib/db';
import Transaction from '@/app/models/Transaction';

export async function GET() {
    try {
        await dbConnect();
        // Get recent 50 transactions, sorted by date desc
        const transactions = await Transaction.find({})
            .sort({ date: -1 })
            .limit(50);

        return NextResponse.json({ success: true, data: transactions });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch transactions' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    let body;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ success: false, error: 'Invalid transaction JSON' }, { status: 400 });
    }

    try {
        await dbConnect();
        const transaction = await Transaction.create(body);

        return NextResponse.json({ success: true, data: transaction }, { status: 201 });
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return NextResponse.json({ success: false, error: 'Invalid transaction data' }, { status: 400 });
        }

        return NextResponse.json({ success: false, error: 'Failed to create transaction' }, { status: 500 });
    }
}
