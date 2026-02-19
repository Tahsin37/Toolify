/**
 * downloadEngine.ts — Reliable file downloads with automatic cleanup
 *
 * Replaces the scattered createElement('a') + click() pattern across every tool.
 * Automatically handles Object URL creation and cleanup.
 */

import { ToolError, ErrorCode } from './errorEngine';

// ─── Download Functions ─────────────────────────────────────────────────────

/**
 * Download a Blob as a file. Creates and revokes Object URL automatically.
 */
export function downloadBlob(blob: Blob, filename: string, mimeType?: string): void {
    try {
        const safeFilename = sanitizeFilename(filename);
        const finalBlob = mimeType
            ? new Blob([blob], { type: mimeType })
            : blob;

        const url = URL.createObjectURL(finalBlob);
        triggerDownload(url, safeFilename);
        // Delay revocation to ensure download starts
        setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (error) {
        throw new ToolError(
            ErrorCode.DOWNLOAD_FAILED,
            `Failed to download "${filename}": ${error instanceof Error ? error.message : 'unknown'}`
        );
    }
}

/**
 * Download a Uint8Array as a file.
 */
export function downloadUint8Array(
    data: Uint8Array,
    filename: string,
    mimeType: string = 'application/octet-stream'
): void {
    const blob = new Blob([data as BlobPart], { type: mimeType });
    downloadBlob(blob, filename, mimeType);
}

/**
 * Download from a data URL (base64 encoded string).
 */
export function downloadDataURL(dataUrl: string, filename: string): void {
    try {
        const safeFilename = sanitizeFilename(filename);
        triggerDownload(dataUrl, safeFilename);
    } catch (error) {
        throw new ToolError(
            ErrorCode.DOWNLOAD_FAILED,
            `Failed to download "${filename}" from data URL`
        );
    }
}

/**
 * Download multiple blobs as individual files with a small delay between each.
 */
export async function downloadMultiple(
    items: Array<{ blob: Blob; filename: string; mimeType?: string }>
): Promise<void> {
    for (let i = 0; i < items.length; i++) {
        downloadBlob(items[i].blob, items[i].filename, items[i].mimeType);
        // Small delay to prevent browser from blocking multiple downloads
        if (i < items.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 200));
        }
    }
}

// ─── Filename Utilities ─────────────────────────────────────────────────────

/**
 * Sanitize a filename by removing dangerous characters.
 * Preserves extension but removes path separators and special chars.
 */
export function sanitizeFilename(filename: string): string {
    return filename
        .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')  // Remove illegal chars
        .replace(/\.{2,}/g, '.')                    // No double dots
        .replace(/^\.+/, '')                         // No leading dots
        .replace(/\s+/g, ' ')                        // Normalize spaces
        .trim()
        || 'download';                               // Fallback
}

/**
 * Generate a prefixed filename for tool output.
 * e.g., addOutputPrefix('document.pdf', 'compressed') → 'compressed-document.pdf'
 */
export function addOutputPrefix(filename: string, prefix: string): string {
    return `${prefix}-${filename}`;
}

/**
 * Change the extension of a filename.
 * e.g., changeExtension('photo.png', 'webp') → 'photo.webp'
 */
export function changeExtension(filename: string, newExt: string): string {
    const lastDot = filename.lastIndexOf('.');
    const base = lastDot > 0 ? filename.substring(0, lastDot) : filename;
    return `${base}.${newExt.replace(/^\./, '')}`;
}

// ─── Internal ───────────────────────────────────────────────────────────────

function triggerDownload(url: string, filename: string): void {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    // Clean up DOM element after a brief delay
    setTimeout(() => {
        document.body.removeChild(a);
    }, 100);
}
