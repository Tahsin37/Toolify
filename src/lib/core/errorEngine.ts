/**
 * errorEngine.ts — Standardized error handling for all tools
 *
 * Provides typed errors with user-friendly messages and debug info.
 * Every tool should catch errors and pass them through handleToolError().
 */

export enum ErrorCode {
    FILE_TOO_LARGE = 'FILE_TOO_LARGE',
    INVALID_FILE_TYPE = 'INVALID_FILE_TYPE',
    FILE_READ_FAILED = 'FILE_READ_FAILED',
    PDF_ENCRYPTED = 'PDF_ENCRYPTED',
    PDF_CORRUPT = 'PDF_CORRUPT',
    PDF_PASSWORD_WRONG = 'PDF_PASSWORD_WRONG',
    PDF_WORKER_FAILED = 'PDF_WORKER_FAILED',
    CONVERSION_FAILED = 'CONVERSION_FAILED',
    LIBRARY_LOAD_FAILED = 'LIBRARY_LOAD_FAILED',
    CANVAS_ERROR = 'CANVAS_ERROR',
    DOWNLOAD_FAILED = 'DOWNLOAD_FAILED',
    MEMORY_LIMIT = 'MEMORY_LIMIT',
    UNKNOWN = 'UNKNOWN',
}

const USER_MESSAGES: Record<ErrorCode, string> = {
    [ErrorCode.FILE_TOO_LARGE]: 'This file is too large to process in the browser. Please use a smaller file.',
    [ErrorCode.INVALID_FILE_TYPE]: 'This file type is not supported. Please check accepted formats.',
    [ErrorCode.FILE_READ_FAILED]: 'Failed to read the file. The file may be corrupted.',
    [ErrorCode.PDF_ENCRYPTED]: 'This PDF is password-protected. Please provide the password.',
    [ErrorCode.PDF_CORRUPT]: 'This PDF appears to be damaged and cannot be processed.',
    [ErrorCode.PDF_PASSWORD_WRONG]: 'Incorrect password. Please try again.',
    [ErrorCode.PDF_WORKER_FAILED]: 'PDF processing library failed to load. Please refresh the page.',
    [ErrorCode.CONVERSION_FAILED]: 'Conversion failed. The file format may not be fully supported.',
    [ErrorCode.LIBRARY_LOAD_FAILED]: 'A required library failed to load. Please check your connection and refresh.',
    [ErrorCode.CANVAS_ERROR]: 'Image processing failed. The image may be too large or the format unsupported.',
    [ErrorCode.DOWNLOAD_FAILED]: 'Download failed. Please try again.',
    [ErrorCode.MEMORY_LIMIT]: 'Not enough memory to process this file. Try closing other tabs.',
    [ErrorCode.UNKNOWN]: 'An unexpected error occurred. Please try again.',
};

export class ToolError extends Error {
    public readonly code: ErrorCode;
    public readonly userMessage: string;
    public readonly debugInfo: string;

    constructor(code: ErrorCode, debugInfo?: string) {
        const userMessage = USER_MESSAGES[code];
        super(userMessage);
        this.name = 'ToolError';
        this.code = code;
        this.userMessage = userMessage;
        this.debugInfo = debugInfo || '';
    }
}

/**
 * Convert any caught error into a user-friendly message.
 * Tools should display the returned string to the user.
 */
export function handleToolError(error: unknown): string {
    if (error instanceof ToolError) {
        if (error.debugInfo) {
            console.error(`[ToolError] ${error.code}: ${error.debugInfo}`);
        }
        return error.userMessage;
    }

    if (error instanceof Error) {
        console.error(`[UnhandledError]`, error);

        // Detect known error patterns and map to user messages
        const msg = error.message.toLowerCase();

        if (msg.includes('password') || msg.includes('decrypt')) {
            return USER_MESSAGES[ErrorCode.PDF_PASSWORD_WRONG];
        }
        if (msg.includes('invalid pdf') || msg.includes('pdf header')) {
            return USER_MESSAGES[ErrorCode.PDF_CORRUPT];
        }
        if (msg.includes('out of memory') || msg.includes('allocation')) {
            return USER_MESSAGES[ErrorCode.MEMORY_LIMIT];
        }
        if (msg.includes('network') || msg.includes('fetch')) {
            return USER_MESSAGES[ErrorCode.LIBRARY_LOAD_FAILED];
        }

        return error.message || USER_MESSAGES[ErrorCode.UNKNOWN];
    }

    console.error('[UnknownError]', error);
    return USER_MESSAGES[ErrorCode.UNKNOWN];
}
