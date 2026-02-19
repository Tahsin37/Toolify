/**
 * imageEngine.ts — Canvas-based image processing
 *
 * Centralizes image loading, conversion, compression, and resizing.
 * Replaces the duplicate Image() + canvas.toBlob() pattern in every tool.
 */

import { ToolError, ErrorCode } from './errorEngine';
import { createTrackedURL, revokeTrackedURL } from './memoryEngine';

// ─── Types ──────────────────────────────────────────────────────────────────

export type ImageFormat = 'jpeg' | 'png' | 'webp';

export interface CompressResult {
    blob: Blob;
    originalSize: number;
    compressedSize: number;
    width: number;
    height: number;
}

export interface ResizeOptions {
    maxWidth?: number;
    maxHeight?: number;
    fit?: 'contain' | 'cover' | 'fill';
}

// MIME map
const FORMAT_MIME: Record<ImageFormat, string> = {
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
};

// ─── Image Loading ──────────────────────────────────────────────────────────

/**
 * Load an image from a File, Blob, or URL string.
 * Returns an HTMLImageElement ready for canvas drawing.
 * Automatically cleans up the temporary Object URL.
 */
export function loadImage(source: File | Blob | string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        let objectURL: string | null = null;

        img.onload = () => {
            // Clean up temp Object URL if we created one
            if (objectURL) {
                revokeTrackedURL(objectURL);
            }
            resolve(img);
        };

        img.onerror = () => {
            if (objectURL) {
                revokeTrackedURL(objectURL);
            }
            reject(new ToolError(ErrorCode.CANVAS_ERROR, 'Failed to load image'));
        };

        if (typeof source === 'string') {
            img.src = source;
        } else {
            objectURL = createTrackedURL(source);
            img.src = objectURL;
        }
    });
}

// ─── Canvas Operations ──────────────────────────────────────────────────────

/**
 * Draw an image onto a canvas with optional resizing.
 */
export function imageToCanvas(
    img: HTMLImageElement,
    options: ResizeOptions = {}
): HTMLCanvasElement {
    const { maxWidth, maxHeight, fit = 'contain' } = options;
    let { width, height } = getDimensions(img.width, img.height, maxWidth, maxHeight, fit);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        throw new ToolError(ErrorCode.CANVAS_ERROR, 'Failed to get 2D canvas context');
    }

    ctx.drawImage(img, 0, 0, width, height);
    return canvas;
}

/**
 * Convert a canvas to a Blob with the specified format and quality.
 */
export function canvasToBlob(
    canvas: HTMLCanvasElement,
    format: ImageFormat = 'png',
    quality: number = 0.92
): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const mimeType = FORMAT_MIME[format];
        const q = format === 'png' ? undefined : Math.max(0, Math.min(1, quality));

        canvas.toBlob(
            (blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new ToolError(ErrorCode.CANVAS_ERROR, `canvas.toBlob failed for ${format}`));
                }
            },
            mimeType,
            q
        );
    });
}

// ─── High-Level Operations ──────────────────────────────────────────────────

/**
 * Convert an image file to a different format.
 */
export async function convertImageFormat(
    file: File,
    targetFormat: ImageFormat,
    quality: number = 0.92
): Promise<Blob> {
    const img = await loadImage(file);
    const canvas = imageToCanvas(img);
    return canvasToBlob(canvas, targetFormat, quality);
}

/**
 * Resize an image file.
 */
export async function resizeImage(
    file: File,
    options: ResizeOptions & { format?: ImageFormat; quality?: number }
): Promise<Blob> {
    const img = await loadImage(file);
    const canvas = imageToCanvas(img, options);
    return canvasToBlob(canvas, options.format || 'png', options.quality || 0.92);
}

/**
 * Compress an image with quality and optional max dimension.
 */
export async function compressImage(
    file: File,
    quality: number = 0.8,
    format: ImageFormat = 'jpeg',
    maxWidth?: number
): Promise<CompressResult> {
    const img = await loadImage(file);
    const canvas = imageToCanvas(img, { maxWidth });
    const blob = await canvasToBlob(canvas, format, quality);

    return {
        blob,
        originalSize: file.size,
        compressedSize: blob.size,
        width: canvas.width,
        height: canvas.height,
    };
}

/**
 * Get a data URL from a canvas.
 */
export function canvasToDataURL(
    canvas: HTMLCanvasElement,
    format: ImageFormat = 'png',
    quality: number = 0.92
): string {
    const mimeType = FORMAT_MIME[format];
    const q = format === 'png' ? undefined : quality;
    return canvas.toDataURL(mimeType, q);
}

// ─── Internal Helpers ───────────────────────────────────────────────────────

function getDimensions(
    srcW: number,
    srcH: number,
    maxW?: number,
    maxH?: number,
    fit: 'contain' | 'cover' | 'fill' = 'contain'
): { width: number; height: number } {
    let width = srcW;
    let height = srcH;

    if (!maxW && !maxH) return { width, height };

    if (fit === 'fill') {
        return {
            width: maxW || width,
            height: maxH || height,
        };
    }

    if (fit === 'contain') {
        if (maxW && width > maxW) {
            height = Math.round((height * maxW) / width);
            width = maxW;
        }
        if (maxH && height > maxH) {
            width = Math.round((width * maxH) / height);
            height = maxH;
        }
    }

    if (fit === 'cover') {
        const scaleW = maxW ? maxW / width : Infinity;
        const scaleH = maxH ? maxH / height : Infinity;
        const scale = Math.max(scaleW, scaleH);
        if (scale < 1 || scale !== Infinity) {
            width = Math.round(width * scale);
            height = Math.round(height * scale);
        }
    }

    return { width: Math.max(1, width), height: Math.max(1, height) };
}
