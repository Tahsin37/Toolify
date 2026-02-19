/**
 * fileEngine.ts — Unified file input handling
 *
 * Every tool should use these functions for reading files instead of
 * raw file.arrayBuffer() / FileReader calls. Provides type validation,
 * size checking, and standardized output formats.
 */

import { ToolError, ErrorCode } from './errorEngine';
import { checkFileSize, MAX_GENERAL_SIZE_MB } from './memoryEngine';

// ─── MIME Type Groups ───────────────────────────────────────────────────────

export const FILE_TYPES = {
    PDF: ['application/pdf'],
    IMAGE: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/bmp', 'image/svg+xml', 'image/tiff'],
    DOCUMENT: [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'text/plain',
    ],
    SPREADSHEET: [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
        'text/csv',
    ],
    AUDIO: ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/webm', 'audio/flac', 'audio/aac', 'audio/mp4'],
    VIDEO: ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'],
    TEXT: ['text/plain', 'text/html', 'text/css', 'text/javascript', 'application/json', 'text/xml', 'text/csv', 'text/markdown'],
    ARCHIVE: ['application/zip', 'application/x-zip-compressed', 'application/gzip'],
} as const;

// ─── File Reading ───────────────────────────────────────────────────────────

/**
 * Read a file as Uint8Array with optional size validation.
 * This is the primary way to read binary files (PDFs, images, etc.).
 */
export async function readFileAsArrayBuffer(
    file: File,
    maxMB: number = MAX_GENERAL_SIZE_MB
): Promise<Uint8Array> {
    checkFileSize(file, maxMB);

    try {
        const buffer = await file.arrayBuffer();
        return new Uint8Array(buffer);
    } catch (error) {
        throw new ToolError(
            ErrorCode.FILE_READ_FAILED,
            `Failed to read "${file.name}": ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

/**
 * Read a file as text string with optional size validation.
 * For text, CSV, JSON, XML, HTML, Markdown files.
 */
export async function readFileAsText(
    file: File,
    maxMB: number = MAX_GENERAL_SIZE_MB
): Promise<string> {
    checkFileSize(file, maxMB);

    try {
        return await file.text();
    } catch (error) {
        throw new ToolError(
            ErrorCode.FILE_READ_FAILED,
            `Failed to read text from "${file.name}": ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

/**
 * Read a file as a data URL (base64 encoded).
 * Useful for image previews.
 */
export function readFileAsDataURL(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = () => reject(new ToolError(
            ErrorCode.FILE_READ_FAILED,
            `FileReader failed on "${file.name}"`
        ));
        reader.readAsDataURL(file);
    });
}

// ─── File Type Validation ───────────────────────────────────────────────────

/**
 * Validate that a file matches one of the accepted MIME types.
 * Throws ToolError if the type doesn't match.
 *
 * @param file - File to validate
 * @param acceptedTypes - Array of MIME types or one of the FILE_TYPES groups
 */
export function validateFileType(file: File, acceptedTypes: readonly string[]): void {
    // Also check by extension as a fallback (MIME types can be unreliable)
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    const extensionMimeMap: Record<string, string> = {
        pdf: 'application/pdf',
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        doc: 'application/msword',
        xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        xls: 'application/vnd.ms-excel',
        csv: 'text/csv',
        jpg: 'image/jpeg',
        jpeg: 'image/jpeg',
        png: 'image/png',
        gif: 'image/gif',
        webp: 'image/webp',
        svg: 'image/svg+xml',
        bmp: 'image/bmp',
        json: 'application/json',
        xml: 'text/xml',
        html: 'text/html',
        txt: 'text/plain',
        css: 'text/css',
        js: 'text/javascript',
        md: 'text/markdown',
        zip: 'application/zip',
        mp3: 'audio/mpeg',
        wav: 'audio/wav',
        mp4: 'video/mp4',
        webm: 'video/webm',
    };

    const fileMime = file.type || extensionMimeMap[extension] || '';
    const extMime = extensionMimeMap[extension] || '';

    const isValid = acceptedTypes.some(
        (accepted) => fileMime === accepted || extMime === accepted
    );

    if (!isValid) {
        throw new ToolError(
            ErrorCode.INVALID_FILE_TYPE,
            `File "${file.name}" (type: ${fileMime || 'unknown'}) not in accepted types: ${acceptedTypes.join(', ')}`
        );
    }
}

// ─── Utilities ──────────────────────────────────────────────────────────────

/**
 * Format a file size in bytes to a human-readable string.
 * Shared by all tools for consistent display.
 */
export function formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
}

/**
 * Get a file extension from a filename (lowercase, without the dot).
 */
export function getFileExtension(filename: string): string {
    return filename.split('.').pop()?.toLowerCase() || '';
}

/**
 * Get the base name of a file (without extension).
 */
export function getFileBaseName(filename: string): string {
    const parts = filename.split('.');
    if (parts.length <= 1) return filename;
    return parts.slice(0, -1).join('.');
}
