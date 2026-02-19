/**
 * Core Engine — Barrel Export
 *
 * Single import point for all engine functionality:
 *   import { downloadBlob, readFileAsArrayBuffer, getPdfJs } from '@/lib/core';
 */

// Error handling
export {
    ErrorCode,
    ToolError,
    handleToolError,
} from './errorEngine';

// Memory management
export {
    MAX_PDF_SIZE_MB,
    MAX_IMAGE_SIZE_MB,
    MAX_GENERAL_SIZE_MB,
    createTrackedURL,
    revokeTrackedURL,
    revokeAllURLs,
    getTrackedURLCount,
    checkFileSize,
    getMemoryUsage,
    cleanupURLs,
} from './memoryEngine';

// File I/O
export {
    FILE_TYPES,
    readFileAsArrayBuffer,
    readFileAsText,
    readFileAsDataURL,
    validateFileType,
    formatFileSize,
    getFileExtension,
    getFileBaseName,
} from './fileEngine';

// Downloads
export {
    downloadBlob,
    downloadUint8Array,
    downloadDataURL,
    downloadMultiple,
    sanitizeFilename,
    addOutputPrefix,
    changeExtension,
} from './downloadEngine';

// PDF operations
export {
    getPdfJs,
    loadPdfDocument,
    renderPageToCanvas,
    extractTextFromPage,
    extractAllText,
    getPdfPageCount,
    loadPdfForEdit,
    mergePdfs,
    splitPdf,
    rotatePdf,
} from './pdfEngine';

// Image processing
export {
    loadImage,
    imageToCanvas,
    canvasToBlob,
    convertImageFormat,
    resizeImage,
    compressImage,
    canvasToDataURL,
} from './imageEngine';
export type { ImageFormat, CompressResult, ResizeOptions } from './imageEngine';

// Document conversions
export {
    docxToHtml,
    htmlToPdf,
    pdfToText,
    csvToJson,
    jsonToCsv,
    xlsxToJson,
    jsonToXlsx,
} from './conversionEngine';
