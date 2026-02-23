import ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';

const EXCEL_FILE_PATH = process.env.EXCEL_PATH || 'data/mi_ecxel.xlsx';

export async function getWorkbook() {
    const filePath = path.join(process.cwd(), EXCEL_FILE_PATH);
    const workbook = new ExcelJS.Workbook();

    if (fs.existsSync(filePath)) {
        await workbook.xlsx.readFile(filePath);
    } else {
        // Create new if not exists (for boilerplate robustness)
        const sheet = workbook.addWorksheet('Registros');
        sheet.getRow(1).values = ['ID', 'Fecha', 'Detalle'];
        await workbook.xlsx.writeFile(filePath);
    }

    return workbook;
}

export async function getSheetData(sheetName: string) {
    const workbook = await getWorkbook();
    const worksheet = workbook.getWorksheet(sheetName);

    if (!worksheet) return [];

    const data: any[] = [];
    const headers: string[] = [];

    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell, colNumber) => {
        headers[colNumber] = cell.value?.toString() || '';
    });

    worksheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) return; // Skip headers
        const rowData: any = { id: rowNumber }; // Use row number as internal ID
        row.eachCell((cell, colNumber) => {
            const header = headers[colNumber];
            if (header) {
                rowData[header] = cell.value;
            }
        });
        data.push(rowData);
    });

    return data;
}

export async function addRow(sheetName: string, rowData: any) {
    const workbook = await getWorkbook();
    const worksheet = workbook.getWorksheet(sheetName);
    if (!worksheet) throw new Error(`Sheet ${sheetName} not found`);

    const headers: string[] = [];
    worksheet.getRow(1).eachCell((cell, colNumber) => {
        headers[colNumber] = cell.value?.toString() || '';
    });

    const newRowValues: any[] = [];
    headers.forEach((header, index) => {
        if (index === 0) return; // Skip 0 index of array
        newRowValues[index] = rowData[header] || '';
    });

    worksheet.addRow(newRowValues);

    const filePath = path.join(process.cwd(), EXCEL_FILE_PATH);
    await workbook.xlsx.writeFile(filePath);
}

export async function updateRow(sheetName: string, id: number, rowData: any) {
    const workbook = await getWorkbook();
    const worksheet = workbook.getWorksheet(sheetName);
    if (!worksheet) throw new Error(`Sheet ${sheetName} not found`);

    const row = worksheet.getRow(id);
    const headers: string[] = [];
    worksheet.getRow(1).eachCell((cell, colNumber) => {
        headers[colNumber] = cell.value?.toString() || '';
    });

    headers.forEach((header, index) => {
        if (index === 0) return;
        if (rowData[header] !== undefined) {
            row.getCell(index).value = rowData[header];
        }
    });

    row.commit();
    const filePath = path.join(process.cwd(), EXCEL_FILE_PATH);
    await workbook.xlsx.writeFile(filePath);
}
