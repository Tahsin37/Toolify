/**
 * memoryEngine.ts — Memory management, Object URL tracking, and cleanup
 *
 * Prevents memory leaks by tracking all created Object URLs and Blobs.
 * Tools should use these functions instead of raw URL.createObjectURL/revokeObjectURL.
 */

import { ToolError, ErrorCode } from './errorEngine';

// ─── File Size Limits (bytes) ───────────────────────────────────────────────

export const MAX_PDF_SIZE_MB = 100;
export const MAX_IMAGE_SIZE_MB = 50;
export const MAX_GENERAL_SIZE_MB = 200;

const MB = 1024 * 1024;

// ─── Object URL Tracking ────────────────────────────────────────────────────

const trackedURLs = new Set<string>();

/**
 * Create an Object URL and track it for cleanup.
 * Always use this instead of raw URL.createObjectURL().
 */
export function createTrackedURL(blob: Blob): string {
    const url = URL.createObjectURL(blob);
    trackedURLs.add(url);
    return url;
}

/**
 * Revoke a single tracked Object URL.
 */
export function revokeTrackedURL(url: string): void {
    if (trackedURLs.has(url)) {
        URL.revokeObjectURL(url);
        trackedURLs.delete(url);
    }
}

/**
 * Revoke ALL tracked Object URLs. Call on component unmount.
 */
export function revokeAllURLs(): void {
    trackedURLs.forEach((url) => {
        URL.revokeObjectURL(url);
    });
    trackedURLs.clear();
}

/**
 * Get count of currently tracked URLs (for debugging).
 */
export function getTrackedURLCount(): number {
    return trackedURLs.size;
}

// ─── File Size Validation ───────────────────────────────────────────────────

/**
 * Validate file size against a limit. Throws ToolError if exceeded.
 * @param file - File to check
 * @param maxMB - Maximum allowed size in megabytes
 */
export function checkFileSize(file: File, maxMB: number = MAX_GENERAL_SIZE_MB): void {
    if (file.size > maxMB * MB) {
        throw new ToolError(
            ErrorCode.FILE_TOO_LARGE,
            `File "${file.name}" is ${(file.size / MB).toFixed(1)}MB, limit is ${maxMB}MB`
        );
    }
}

// ─── Memory Info ────────────────────────────────────────────────────────────

interface MemoryInfo {
    usedJSHeapMB: number | null;
    totalJSHeapMB: number | null;
    limitMB: number | null;
    trackedURLs: number;
}

/**
 * Get current memory usage info (Chrome only, returns nulls elsewhere).
 */
export function getMemoryUsage(): MemoryInfo {
    const perf = (performance as any);
    const memory = perf?.memory;

    return {
        usedJSHeapMB: memory ? Math.round(memory.usedJSHeapSize / MB) : null,
        totalJSHeapMB: memory ? Math.round(memory.totalJSHeapSize / MB) : null,
        limitMB: memory ? Math.round(memory.jsHeapSizeLimit / MB) : null,
        trackedURLs: trackedURLs.size,
    };
}

// ─── Cleanup Helper for React Components ────────────────────────────────────

/**
 * Returns a cleanup function that revokes a list of URLs.
 * Usage in useEffect: return cleanupURLs(url1, url2, url3);
 */
export function cleanupURLs(...urls: (string | null | undefined)[]): () => void {
    return () => {
        urls.forEach((url) => {
            if (url) revokeTrackedURL(url);
        });
    };
}
