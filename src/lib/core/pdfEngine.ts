/**
 * pdfEngine.ts — Centralized PDF operations
 *
 * Provides singleton PDF.js loading (from local worker, no CDN),
 * pdf-lib operations, and all shared PDF utilities.
 *
 * This replaces the 4+ duplicate loadPdfJs() CDN functions scattered
 * across the codebase.
 */

import { ToolError, ErrorCode } from './errorEngine';

// ─── Types ──────────────────────────────────────────────────────────────────

type PdfJsLib = any;       // pdfjs-dist global
type PdfJsDocument = any;  // PDFDocumentProxy

interface PdfLoadOptions {
    password?: string;
}

interface PageRenderOptions {
    scale?: number;
    canvas?: HTMLCanvasElement;
}

// ─── Singleton PDF.js Loader ────────────────────────────────────────────────

let pdfjsPromise: Promise<PdfJsLib> | null = null;

/**
 * Get the pdf.js library (singleton). Loads from npm import, not CDN.
 * Worker is served from /pdf.worker.min.mjs in the public folder.
 *
 * Usage:
 *   const pdfjsLib = await getPdfJs();
 *   const doc = await pdfjsLib.getDocument({ data }).promise;
 */
export function getPdfJs(): Promise<PdfJsLib> {
    if (!pdfjsPromise) {
        pdfjsPromise = initPdfJs();
    }
    return pdfjsPromise;
}

async function initPdfJs(): Promise<PdfJsLib> {
    try {
        const pdfjs = await import('pdfjs-dist');
        // Point to local worker file in /public
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        return pdfjs;
    } catch (error) {
        // Fallback: try loading legacy build
        try {
            const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
            pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
            return pdfjs;
        } catch {
            pdfjsPromise = null; // Reset so it can be retried
            throw new ToolError(
                ErrorCode.PDF_WORKER_FAILED,
                `Failed to load pdf.js: ${error instanceof Error ? error.message : 'unknown'}`
            );
        }
    }
}

// ─── PDF.js Document Operations ─────────────────────────────────────────────

/**
 * Load a PDF document using pdf.js for rendering and text extraction.
 * Supports password-protected PDFs.
 */
export async function loadPdfDocument(
    data: Uint8Array,
    options: PdfLoadOptions = {}
): Promise<PdfJsDocument> {
    const pdfjsLib = await getPdfJs();

    try {
        const loadingTask = pdfjsLib.getDocument({
            data: data.slice(0), // Copy to avoid detached buffer issues
            password: options.password || undefined,
        });
        return await loadingTask.promise;
    } catch (error: any) {
        const msg = error?.message?.toLowerCase() || '';

        if (msg.includes('password') || msg.includes('need a password') || error?.name === 'PasswordException') {
            if (options.password) {
                throw new ToolError(ErrorCode.PDF_PASSWORD_WRONG, msg);
            }
            throw new ToolError(ErrorCode.PDF_ENCRYPTED, msg);
        }

        if (msg.includes('invalid pdf') || msg.includes('missing pdf header')) {
            throw new ToolError(ErrorCode.PDF_CORRUPT, msg);
        }

        throw new ToolError(
            ErrorCode.CONVERSION_FAILED,
            `Failed to load PDF: ${msg}`
        );
    }
}

/**
 * Render a single PDF page to a canvas element.
 * Returns the canvas for further use (e.g., toDataURL, toBlob).
 */
export async function renderPageToCanvas(
    pdfDoc: PdfJsDocument,
    pageNum: number,
    options: PageRenderOptions = {}
): Promise<HTMLCanvasElement> {
    const { scale = 2.0, canvas: existingCanvas } = options;

    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale });

    const canvas = existingCanvas || document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const context = canvas.getContext('2d');
    if (!context) {
        throw new ToolError(ErrorCode.CANVAS_ERROR, 'Failed to get 2D canvas context');
    }

    await page.render({
        canvasContext: context,
        viewport,
    }).promise;

    return canvas;
}

/**
 * Extract text content from a single PDF page.
 */
export async function extractTextFromPage(
    pdfDoc: PdfJsDocument,
    pageNum: number
): Promise<string> {
    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();
    return textContent.items
        .map((item: any) => item.str)
        .join(' ');
}

/**
 * Extract text from ALL pages of a PDF document.
 */
export async function extractAllText(
    pdfDoc: PdfJsDocument
): Promise<string> {
    const texts: string[] = [];
    for (let i = 1; i <= pdfDoc.numPages; i++) {
        const pageText = await extractTextFromPage(pdfDoc, i);
        texts.push(pageText);
    }
    return texts.join('\n\n');
}

/**
 * Quick page count without loading full document.
 */
export async function getPdfPageCount(data: Uint8Array): Promise<number> {
    const doc = await loadPdfDocument(data);
    const count = doc.numPages;
    doc.destroy();
    return count;
}

// ─── pdf-lib Operations (manipulation) ──────────────────────────────────────

/**
 * Load a PDF using pdf-lib for document manipulation (merge, split, etc.).
 * Lazy-loads pdf-lib on first use.
 */
export async function loadPdfForEdit(
    data: Uint8Array,
    options: { password?: string; ignoreEncryption?: boolean } = {}
): Promise<any> {
    const { PDFDocument } = await import('pdf-lib');

    try {
        return await PDFDocument.load(data, {
            password: options.password,
            ignoreEncryption: options.ignoreEncryption ?? true,
        } as any);
    } catch (error: any) {
        const msg = error?.message?.toLowerCase() || '';

        if (msg.includes('password') || msg.includes('decrypt')) {
            throw new ToolError(ErrorCode.PDF_PASSWORD_WRONG, msg);
        }
        if (msg.includes('invalid') || msg.includes('header')) {
            throw new ToolError(ErrorCode.PDF_CORRUPT, msg);
        }

        throw new ToolError(ErrorCode.CONVERSION_FAILED, `pdf-lib load failed: ${msg}`);
    }
}

/**
 * Merge multiple PDF files into one.
 */
export async function mergePdfs(files: Uint8Array[]): Promise<Uint8Array> {
    const { PDFDocument } = await import('pdf-lib');

    const mergedPdf = await PDFDocument.create();

    for (const fileData of files) {
        const sourcePdf = await PDFDocument.load(fileData, { ignoreEncryption: true } as any);
        const pages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
        pages.forEach((page) => mergedPdf.addPage(page));
    }

    return mergedPdf.save() as unknown as Promise<Uint8Array>;
}

/**
 * Split a PDF into page ranges.
 * Each range is [start, end] (1-indexed, inclusive).
 */
export async function splitPdf(
    data: Uint8Array,
    ranges: Array<[number, number]>
): Promise<Uint8Array[]> {
    const { PDFDocument } = await import('pdf-lib');
    const sourcePdf = await PDFDocument.load(data, { ignoreEncryption: true } as any);
    const results: Uint8Array[] = [];

    for (const [start, end] of ranges) {
        const newPdf = await PDFDocument.create();
        const indices = [];
        for (let i = start - 1; i < end && i < sourcePdf.getPageCount(); i++) {
            indices.push(i);
        }
        const pages = await newPdf.copyPages(sourcePdf, indices);
        pages.forEach((page) => newPdf.addPage(page));
        const bytes = await newPdf.save();
        results.push(bytes as unknown as Uint8Array);
    }

    return results;
}

/**
 * Rotate PDF pages by a given angle.
 * @param degrees - Must be a multiple of 90 (90, 180, 270)
 * @param pageIndices - 0-indexed pages to rotate. If empty, rotates all.
 */
export async function rotatePdf(
    data: Uint8Array,
    degrees: number,
    pageIndices?: number[]
): Promise<Uint8Array> {
    const pdfDoc = await loadPdfForEdit(data);
    const pages = pdfDoc.getPages();
    const targetIndices = pageIndices && pageIndices.length > 0
        ? pageIndices
        : pages.map((_: any, i: number) => i);

    for (const idx of targetIndices) {
        if (idx >= 0 && idx < pages.length) {
            const page = pages[idx];
            const currentRotation = page.getRotation().angle;
            page.setRotation({ type: 'degrees', angle: (currentRotation + degrees) % 360 } as any);
        }
    }

    return pdfDoc.save() as unknown as Promise<Uint8Array>;
}
