/**
 * conversionEngine.ts — Document conversion helpers
 *
 * Lazy-loads heavy libraries (mammoth, jspdf, xlsx) only when needed.
 * Singleton pattern prevents duplicate loads.
 */

import { ToolError, ErrorCode } from './errorEngine';
import { loadPdfDocument, extractTextFromPage } from './pdfEngine';

// ─── Singleton Library Loaders ──────────────────────────────────────────────

let mammothInstance: any = null;
let jspdfInstance: any = null;
let xlsxInstance: any = null;

async function getMammoth(): Promise<any> {
    if (!mammothInstance) {
        try {
            mammothInstance = await import('mammoth');
        } catch {
            throw new ToolError(ErrorCode.LIBRARY_LOAD_FAILED, 'Failed to load mammoth library');
        }
    }
    return mammothInstance;
}

async function getJsPdf(): Promise<any> {
    if (!jspdfInstance) {
        try {
            const mod = await import('jspdf');
            jspdfInstance = mod.default || mod;
        } catch {
            throw new ToolError(ErrorCode.LIBRARY_LOAD_FAILED, 'Failed to load jsPDF library');
        }
    }
    return jspdfInstance;
}

async function getXlsx(): Promise<any> {
    if (!xlsxInstance) {
        try {
            xlsxInstance = await import('xlsx');
        } catch {
            throw new ToolError(ErrorCode.LIBRARY_LOAD_FAILED, 'Failed to load xlsx library');
        }
    }
    return xlsxInstance;
}

// ─── Document Conversions ───────────────────────────────────────────────────

/**
 * Convert a DOCX file to HTML string.
 */
export async function docxToHtml(file: File): Promise<string> {
    const mammoth = await getMammoth();
    try {
        const buffer = await file.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer: buffer });
        return result.value;
    } catch (error) {
        throw new ToolError(
            ErrorCode.CONVERSION_FAILED,
            `DOCX to HTML failed: ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

/**
 * Convert an HTML string to a PDF Blob.
 */
export async function htmlToPdf(
    html: string,
    options: { filename?: string; margin?: number; fontSize?: number } = {}
): Promise<Blob> {
    const jsPDF = await getJsPdf();
    const { margin = 15, fontSize = 12 } = options;

    try {
        const doc = new jsPDF.jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
        });

        doc.setFontSize(fontSize);

        // Strip HTML tags for simple text-based PDF
        const textContent = html
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/p>/gi, '\n\n')
            .replace(/<\/h[1-6]>/gi, '\n\n')
            .replace(/<\/li>/gi, '\n')
            .replace(/<[^>]+>/g, '')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&nbsp;/g, ' ');

        const pageWidth = doc.internal.pageSize.getWidth() - margin * 2;
        const pageHeight = doc.internal.pageSize.getHeight() - margin * 2;
        const lineHeight = fontSize * 0.3528 * 1.5; // mm

        const lines = doc.splitTextToSize(textContent, pageWidth);
        let y = margin;

        for (const line of lines) {
            if (y + lineHeight > pageHeight + margin) {
                doc.addPage();
                y = margin;
            }
            doc.text(line, margin, y);
            y += lineHeight;
        }

        return doc.output('blob');
    } catch (error) {
        throw new ToolError(
            ErrorCode.CONVERSION_FAILED,
            `HTML to PDF failed: ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

/**
 * Extract all text from a PDF file.
 */
export async function pdfToText(data: Uint8Array): Promise<string> {
    try {
        const doc = await loadPdfDocument(data);
        const texts: string[] = [];

        for (let i = 1; i <= doc.numPages; i++) {
            const text = await extractTextFromPage(doc, i);
            texts.push(text);
        }

        doc.destroy();
        return texts.join('\n\n');
    } catch (error) {
        if (error instanceof ToolError) throw error;
        throw new ToolError(
            ErrorCode.CONVERSION_FAILED,
            `PDF text extraction failed: ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

// ─── Data Format Conversions ────────────────────────────────────────────────

/**
 * Parse CSV text to JSON array.
 */
export function csvToJson(csvText: string, delimiter: string = ','): Record<string, string>[] {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) return [];

    const headers = parseCsvLine(lines[0], delimiter);
    const result: Record<string, string>[] = [];

    for (let i = 1; i < lines.length; i++) {
        const values = parseCsvLine(lines[i], delimiter);
        const row: Record<string, string> = {};
        headers.forEach((header, j) => {
            row[header.trim()] = (values[j] || '').trim();
        });
        result.push(row);
    }

    return result;
}

/**
 * Convert JSON array to CSV text.
 */
export function jsonToCsv(data: Record<string, any>[], delimiter: string = ','): string {
    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const headerLine = headers.map(escapeCsvValue).join(delimiter);

    const dataLines = data.map((row) =>
        headers.map((h) => escapeCsvValue(String(row[h] ?? ''))).join(delimiter)
    );

    return [headerLine, ...dataLines].join('\n');
}

/**
 * Read an XLSX file to JSON.
 */
export async function xlsxToJson(data: Uint8Array): Promise<Record<string, any>[]> {
    const XLSX = await getXlsx();
    try {
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.SheetNames[0];
        return XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet]);
    } catch (error) {
        throw new ToolError(
            ErrorCode.CONVERSION_FAILED,
            `XLSX parsing failed: ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

/**
 * Create an XLSX blob from JSON data.
 */
export async function jsonToXlsx(
    data: Record<string, any>[],
    sheetName: string = 'Sheet1'
): Promise<Blob> {
    const XLSX = await getXlsx();
    try {
        const worksheet = XLSX.utils.json_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        return new Blob([wbout], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
    } catch (error) {
        throw new ToolError(
            ErrorCode.CONVERSION_FAILED,
            `XLSX creation failed: ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

// ─── Internal CSV Helpers ───────────────────────────────────────────────────

function parseCsvLine(line: string, delimiter: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (inQuotes) {
            if (char === '"' && line[i + 1] === '"') {
                current += '"';
                i++; // Skip escaped quote
            } else if (char === '"') {
                inQuotes = false;
            } else {
                current += char;
            }
        } else {
            if (char === '"') {
                inQuotes = true;
            } else if (char === delimiter) {
                result.push(current);
                current = '';
            } else {
                current += char;
            }
        }
    }

    result.push(current);
    return result;
}

function escapeCsvValue(value: string): string {
    if (value.includes(',') || value.includes('"') || value.includes('\n')) {
        return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
}
