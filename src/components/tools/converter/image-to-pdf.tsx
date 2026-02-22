'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, Download, Trash2, GripVertical, FileImage, ArrowUp, ArrowDown } from 'lucide-react';

export function ImageToPdf() {
    const [images, setImages] = React.useState<{ id: string; file: File; preview: string }[]>([]);
    const [pageSize, setPageSize] = React.useState<'a4' | 'letter' | 'fit'>('a4');
    const [orientation, setOrientation] = React.useState<'portrait' | 'landscape'>('portrait');
    const [quality, setQuality] = React.useState(90);
    const [isGenerating, setIsGenerating] = React.useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const PAGE_SIZES = {
        a4: { width: 595.28, height: 841.89, label: 'A4 (210×297mm)' },
        letter: { width: 612, height: 792, label: 'US Letter (8.5×11")' },
        fit: { width: 0, height: 0, label: 'Fit to Image' },
    };

    const handleFiles = (files: FileList | File[]) => {
        const newImages = Array.from(files)
            .filter((f) => f.type.startsWith('image/'))
            .map((file) => ({
                id: Math.random().toString(36).slice(2),
                file,
                preview: URL.createObjectURL(file),
            }));
        setImages((prev) => [...prev, ...newImages]);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        handleFiles(e.dataTransfer.files);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) handleFiles(e.target.files);
        e.target.value = '';
    };

    const removeImage = (id: string) => {
        setImages((prev) => {
            const img = prev.find((i) => i.id === id);
            if (img) URL.revokeObjectURL(img.preview);
            return prev.filter((i) => i.id !== id);
        });
    };

    const moveImage = (index: number, direction: 'up' | 'down') => {
        const newImages = [...images];
        const swapIndex = direction === 'up' ? index - 1 : index + 1;
        if (swapIndex < 0 || swapIndex >= newImages.length) return;
        [newImages[index], newImages[swapIndex]] = [newImages[swapIndex], newImages[index]];
        setImages(newImages);
    };

    const generatePdf = async () => {
        if (images.length === 0) return;
        setIsGenerating(true);
        try {
            const { PDFDocument } = await import('pdf-lib');
            const pdfDoc = await PDFDocument.create();

            for (const img of images) {
                const arrayBuffer = await img.file.arrayBuffer();
                const uint8 = new Uint8Array(arrayBuffer);

                let pdfImage;
                if (img.file.type === 'image/png') {
                    pdfImage = await pdfDoc.embedPng(uint8);
                } else {
                    // Convert other formats to JPEG via canvas
                    const bitmap = await createImageBitmap(img.file);
                    const canvas = document.createElement('canvas');
                    canvas.width = bitmap.width;
                    canvas.height = bitmap.height;
                    const ctx = canvas.getContext('2d')!;
                    ctx.drawImage(bitmap, 0, 0);
                    const jpegBlob = await new Promise<Blob>((resolve) =>
                        canvas.toBlob((b) => resolve(b!), 'image/jpeg', quality / 100)
                    );
                    const jpegBuffer = new Uint8Array(await jpegBlob.arrayBuffer());
                    pdfImage = await pdfDoc.embedJpg(jpegBuffer);
                }

                const imgAspect = pdfImage.width / pdfImage.height;

                let pageWidth: number;
                let pageHeight: number;

                if (pageSize === 'fit') {
                    pageWidth = pdfImage.width;
                    pageHeight = pdfImage.height;
                } else {
                    const size = PAGE_SIZES[pageSize];
                    pageWidth = orientation === 'portrait' ? size.width : size.height;
                    pageHeight = orientation === 'portrait' ? size.height : size.width;
                }

                const page = pdfDoc.addPage([pageWidth, pageHeight]);

                let drawWidth = pageWidth;
                let drawHeight = pageWidth / imgAspect;

                if (drawHeight > pageHeight) {
                    drawHeight = pageHeight;
                    drawWidth = pageHeight * imgAspect;
                }

                const x = (pageWidth - drawWidth) / 2;
                const y = (pageHeight - drawHeight) / 2;

                page.drawImage(pdfImage, {
                    x,
                    y,
                    width: drawWidth,
                    height: drawHeight,
                });
            }

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.download = 'images-to-pdf.pdf';
            link.href = URL.createObjectURL(blob);
            link.click();
            URL.revokeObjectURL(link.href);
        } catch (err) {
            console.error('PDF generation failed:', err);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white">
                    <FileImage className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Image to PDF Converter</h2>
                    <p className="text-sm text-slate-500">Convert multiple images into a single PDF document</p>
                </div>
            </div>

            {/* Upload Area */}
            <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-indigo-400 transition-colors cursor-pointer bg-slate-50/50"
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                />
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 mb-4">
                    <Upload className="h-7 w-7 text-indigo-500" />
                </div>
                <p className="text-sm font-medium text-slate-700 mb-1">Drop images here or click to upload</p>
                <p className="text-xs text-slate-400">JPG, PNG, WebP, GIF — Add multiple images</p>
            </div>

            {/* Image List */}
            {images.length > 0 && (
                <div className="space-y-3">
                    <Label className="text-sm font-semibold text-slate-700">
                        {images.length} image{images.length > 1 ? 's' : ''} — Drag to reorder
                    </Label>
                    <div className="space-y-2">
                        {images.map((img, index) => (
                            <div
                                key={img.id}
                                className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl hover:shadow-sm transition-shadow"
                            >
                                <GripVertical className="h-4 w-4 text-slate-300 flex-shrink-0" />
                                <img
                                    src={img.preview}
                                    alt={`Image ${index + 1}`}
                                    className="w-12 h-12 object-cover rounded-lg border border-slate-100"
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-700 truncate">{img.file.name}</p>
                                    <p className="text-xs text-slate-400">{(img.file.size / 1024).toFixed(1)} KB</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => moveImage(index, 'up')}
                                        disabled={index === 0}
                                        className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 transition-colors"
                                    >
                                        <ArrowUp className="h-4 w-4 text-slate-500" />
                                    </button>
                                    <button
                                        onClick={() => moveImage(index, 'down')}
                                        disabled={index === images.length - 1}
                                        className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30 transition-colors"
                                    >
                                        <ArrowDown className="h-4 w-4 text-slate-500" />
                                    </button>
                                    <button
                                        onClick={() => removeImage(img.id)}
                                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4 text-red-400" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Settings */}
            {images.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-slate-50 border border-slate-200 rounded-xl">
                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Page Size</Label>
                        <select
                            value={pageSize}
                            onChange={(e) => setPageSize(e.target.value as 'a4' | 'letter' | 'fit')}
                            className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm bg-white"
                        >
                            {Object.entries(PAGE_SIZES).map(([key, val]) => (
                                <option key={key} value={key}>{val.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Orientation</Label>
                        <select
                            value={orientation}
                            onChange={(e) => setOrientation(e.target.value as 'portrait' | 'landscape')}
                            disabled={pageSize === 'fit'}
                            className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm bg-white disabled:opacity-50"
                        >
                            <option value="portrait">Portrait</option>
                            <option value="landscape">Landscape</option>
                        </select>
                    </div>
                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">JPEG Quality: {quality}%</Label>
                        <input
                            type="range"
                            min={10}
                            max={100}
                            value={quality}
                            onChange={(e) => setQuality(Number(e.target.value))}
                            className="w-full mt-2"
                        />
                    </div>
                </div>
            )}

            {/* Generate Button */}
            {images.length > 0 && (
                <Button
                    variant="primary"
                    onClick={generatePdf}
                    disabled={isGenerating}
                    className="w-full h-12 text-base"
                >
                    {isGenerating ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                            Generating PDF...
                        </>
                    ) : (
                        <>
                            <Download className="h-5 w-5 mr-2" />
                            Download PDF ({images.length} page{images.length > 1 ? 's' : ''})
                        </>
                    )}
                </Button>
            )}
        </div>
    );
}
