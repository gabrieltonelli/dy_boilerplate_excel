import ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';

const EXCEL_FILE_PATH = process.env.EXCEL_PATH || 'data/mi_ecxel.xlsx';

function logToFile(message: string) {
    const logPath = path.join(process.cwd(), 'debug.log');
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logPath, `[${timestamp}] ${message}\n`);
}

export async function getWorkbook() {
    logToFile('Fetching workbook...');
    const filePath = path.join(process.cwd(), EXCEL_FILE_PATH);
    const workbook = new ExcelJS.Workbook();

    if (fs.existsSync(filePath)) {
        await workbook.xlsx.readFile(filePath);
    } else {
        // Create new if not exists (for boilerplate robustness)
        const sheet = workbook.addWorksheet('Registros');
        sheet.getRow(1).values = ['ID', 'Fecha', 'Cliente', 'Detalle'];

        const clientSheet = workbook.addWorksheet('Cliente');
        clientSheet.getRow(1).values = ['ID', 'Nombre'];
        clientSheet.addRow([1, 'Cliente A']);
        clientSheet.addRow([2, 'Cliente B']);
        clientSheet.addRow([3, 'Cliente C']);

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

const processValue = (value: any) => {
    if (typeof value === 'string' && value.includes('T') && !isNaN(Date.parse(value))) {
        return new Date(value);
    }
    return value;
};

export async function addRow(sheetName: string, rowData: any) {
    try {
        logToFile(`Adding row to ${sheetName}: ${JSON.stringify(rowData)}`);
        const workbook = await getWorkbook();
        const worksheet = workbook.getWorksheet(sheetName);
        if (!worksheet) {
            logToFile(`Error: Sheet ${sheetName} not found`);
            throw new Error(`Sheet ${sheetName} not found`);
        }

        const headerRow = worksheet.getRow(1);
        const newRowValues: any[] = [];

        headerRow.eachCell({ includeEmpty: false }, (cell, colNumber) => {
            const header = cell.value?.toString();
            if (header && rowData[header] !== undefined) {
                newRowValues[colNumber - 1] = processValue(rowData[header]);
            } else {
                newRowValues[colNumber - 1] = '';
            }
        });

        logToFile(`Row values to add: ${JSON.stringify(newRowValues)}`);
        worksheet.addRow(newRowValues);

        const filePath = path.join(process.cwd(), EXCEL_FILE_PATH);
        logToFile(`Writing to file: ${filePath}`);
        await workbook.xlsx.writeFile(filePath);
        logToFile('Write successful');
    } catch (error: any) {
        logToFile(`CRITICAL ERROR in addRow: ${error.message}\n${error.stack}`);
        throw error;
    }
}

export async function updateRow(sheetName: string, id: number, rowData: any) {
    const workbook = await getWorkbook();
    const worksheet = workbook.getWorksheet(sheetName);
    if (!worksheet) throw new Error(`Sheet ${sheetName} not found`);

    const row = worksheet.getRow(id);
    const headerRow = worksheet.getRow(1);

    console.log(`Updating row ${id} in ${sheetName} with data:`, rowData);

    headerRow.eachCell({ includeEmpty: false }, (cell, colNumber) => {
        const header = cell.value?.toString();
        if (header && rowData[header] !== undefined) {
            // row.getCell(colNumber) is 1-based, which is correct
            row.getCell(colNumber).value = processValue(rowData[header]);
        }
    });

    row.commit();
    const filePath = path.join(process.cwd(), EXCEL_FILE_PATH);
    await workbook.xlsx.writeFile(filePath);
}
