import { NextRequest, NextResponse } from 'next/server';
import { getSheetData, addRow, updateRow } from '@/lib/excel';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ sheet: string }> }
) {
    try {
        const { sheet } = await params;
        const data = await getSheetData(sheet);
        return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ sheet: string }> }
) {
    const { sheet } = await params;
    try {
        const body = await request.json();
        console.log(`POST /api/data/${sheet}`, body);
        await addRow(sheet, body);
        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error(`Error in POST /api/data/${sheet}:`, error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ sheet: string }> }
) {
    const { sheet } = await params;
    try {
        const body = await request.json();
        console.log(`PUT /api/data/${sheet}`, body);
        const { id, ...data } = body;
        if (!id) throw new Error('ID is required for update');
        await updateRow(sheet, parseInt(id), data);
        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error(`Error in PUT /api/data/${sheet}:`, error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
