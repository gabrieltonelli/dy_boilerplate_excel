import { NextResponse } from 'next/server';
import { getWorkbook } from '@/lib/excel';

export async function GET() {
    try {
        const workbook = await getWorkbook();
        const sheets = workbook.worksheets.map(s => {
            const row = s.getRow(1);
            const headers: string[] = [];
            row.eachCell((cell) => {
                if (cell.value) headers.push(cell.value.toString());
            });
            return {
                name: s.name,
                headers
            };
        });
        return NextResponse.json(sheets);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
