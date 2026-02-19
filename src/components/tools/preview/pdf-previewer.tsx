'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    FileText, Upload, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Info, Loader2, RotateCw
} from 'lucide-react';

import {
    loadPdfDocument,
    renderPageToCanvas,
    readFileAsArrayBuffer,
    handleToolError,
    formatFileSize,
    FILE_TYPES,
    MAX_PDF_SIZE_MB,
} from '@/lib/core';

export function PdfPreviewer() {
    const [pdfDoc, setPdfDoc] = React.useState<any>(null);
    const [totalPages, setTotalPages] = React.useState(0);
    const [scale, setScale] = React.useState(1.5);
    const [rotation, setRotation] = React.useState(0);
    const [fileName, setFileName] = React.useState('');
    const [fileSize, setFileSize] = React.useState(0);
    const [loading, setLoading] = React.useState(false);
    const [rendering, setRendering] = React.useState(false);
    const [error, setError] = React.useState('');
    const [currentPage, setCurrentPage] = React.useState(1);
    const canvasContainerRef = React.useRef<HTMLDivElement>(null);
    const canvasRefs = React.useRef<(HTMLCanvasElement | null)[]>([]);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    // Render ALL pages for scroll
    const renderAllPages = React.useCallback(async () => {
        if (!pdfDoc || totalPages === 0) return;
        setRendering(true);

        try {
            for (let i = 1; i <= totalPages; i++) {
                const canvas = canvasRefs.current[i - 1];
                if (!canvas) continue;

                const page = await pdfDoc.getPage(i);
                const viewport = page.getViewport({ scale, rotation });

                canvas.width = viewport.width;
                canvas.height = viewport.height;

                const context = canvas.getContext('2d');
                if (!context) continue;

                await page.render({
                    canvasContext: context,
                    viewport,
                }).promise;
            }
        } catch (err) {
            console.error('Render error:', err);
            setError(handleToolError(err));
        }

        setRendering(false);
    }, [pdfDoc, totalPages, scale, rotation]);

    React.useEffect(() => {
        if (pdfDoc && totalPages > 0) {
            // Initialize canvas refs array
            canvasRefs.current = Array(totalPages).fill(null);
            // Wait for refs to be assigned by React render
            const timer = setTimeout(() => renderAllPages(), 50);
            return () => clearTimeout(timer);
        }
    }, [pdfDoc, totalPages, scale, rotation]);

    // Track current page on scroll
    const handleScroll = React.useCallback(() => {
        if (!canvasContainerRef.current) return;
        const container = canvasContainerRef.current;
        const scrollTop = container.scrollTop;
        const containerHeight = container.clientHeight;

        // Find which page is most visible
        let bestPage = 1;
        let bestVisibility = 0;

        for (let i = 0; i < totalPages; i++) {
            const canvas = canvasRefs.current[i];
            if (!canvas) continue;

            const canvasTop = canvas.offsetTop - container.offsetTop;
            const canvasBottom = canvasTop + canvas.clientHeight;
            const visibleTop = Math.max(scrollTop, canvasTop);
            const visibleBottom = Math.min(scrollTop + containerHeight, canvasBottom);
            const visibility = Math.max(0, visibleBottom - visibleTop);

            if (visibility > bestVisibility) {
                bestVisibility = visibility;
                bestPage = i + 1;
            }
        }

        setCurrentPage(bestPage);
    }, [totalPages]);

    const processFile = async (file: File) => {
        setLoading(true);
        setError('');

        try {
            const data = await readFileAsArrayBuffer(file, MAX_PDF_SIZE_MB);
            const pdf = await loadPdfDocument(data);

            setPdfDoc(pdf);
            setTotalPages(pdf.numPages);
            setCurrentPage(1);
            setFileName(file.name);
            setFileSize(file.size);
            setScale(1.5);
            setRotation(0);
        } catch (err) {
            console.error('Error loading PDF:', err);
            setError(handleToolError(err));
            setPdfDoc(null);
        }

        setLoading(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) processFile(file);
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
    };

    const scrollToPage = (page: number) => {
        if (page < 1 || page > totalPages) return;
        const canvas = canvasRefs.current[page - 1];
        if (canvas && canvasContainerRef.current) {
            canvas.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setCurrentPage(page);
    };

    const zoomIn = () => setScale(prev => Math.min(prev + 0.25, 3));
    const zoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.5));
    const rotate = () => setRotation(prev => (prev + 90) % 360);

    const clearData = () => {
        setPdfDoc(null);
        setTotalPages(0);
        setCurrentPage(1);
        setScale(1.5);
        setRotation(0);
        setFileName('');
        setFileSize(0);
        setError('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="space-y-6">
            {/* Upload Area */}
            {!pdfDoc && (
                <Card
                    className="p-8 border-2 border-dashed border-slate-300 bg-gradient-to-br from-slate-50 to-indigo-50/30 hover:border-indigo-400 transition-all cursor-pointer text-center"
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-4">
                            {loading ? (
                                <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
                            ) : (
                                <FileText className="h-8 w-8 text-indigo-600" />
                            )}
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-1">Upload PDF File</h3>
                        <p className="text-sm text-slate-500">Drop file here or click to browse (max {MAX_PDF_SIZE_MB}MB)</p>
                    </div>
                </Card>
            )}

            {/* Error Message */}
            {error && (
                <Card className="p-4 bg-red-50 border border-red-200">
                    <p className="text-red-700 text-sm">{error}</p>
                </Card>
            )}

            {/* PDF Preview */}
            {pdfDoc && (
                <>
                    {/* Sticky Toolbar */}
                    <Card className="p-3 bg-white border border-slate-200 sticky top-0 z-10 shadow-sm">
                        <div className="flex items-center justify-between gap-4 flex-wrap">
                            <div className="flex items-center gap-2 min-w-0">
                                <FileText className="h-5 w-5 text-indigo-600 flex-shrink-0" />
                                <div className="min-w-0">
                                    <p className="font-medium text-slate-800 text-sm truncate">{fileName}</p>
                                    <p className="text-xs text-slate-500">
                                        {totalPages} page{totalPages > 1 ? 's' : ''} • {formatFileSize(fileSize)}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <Button
                                    variant="outline" size="sm"
                                    onClick={() => scrollToPage(currentPage - 1)}
                                    disabled={currentPage <= 1}
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <div className="flex items-center gap-1">
                                    <input
                                        type="number"
                                        min={1}
                                        max={totalPages}
                                        value={currentPage}
                                        onChange={(e) => scrollToPage(parseInt(e.target.value) || 1)}
                                        className="w-14 h-8 text-center border border-slate-300 rounded text-sm"
                                    />
                                    <span className="text-sm text-slate-500">/ {totalPages}</span>
                                </div>
                                <Button
                                    variant="outline" size="sm"
                                    onClick={() => scrollToPage(currentPage + 1)}
                                    disabled={currentPage >= totalPages}
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                                <div className="h-6 w-px bg-slate-200 mx-1" />
                                <Button variant="outline" size="sm" onClick={zoomOut} disabled={scale <= 0.5}>
                                    <ZoomOut className="h-4 w-4" />
                                </Button>
                                <span className="text-xs text-slate-600 w-10 text-center">
                                    {Math.round(scale * 100)}%
                                </span>
                                <Button variant="outline" size="sm" onClick={zoomIn} disabled={scale >= 3}>
                                    <ZoomIn className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="sm" onClick={rotate} title="Rotate 90°">
                                    <RotateCw className="h-4 w-4" />
                                </Button>
                                <div className="h-6 w-px bg-slate-200 mx-1" />
                                <Button variant="ghost" size="sm" onClick={clearData}>
                                    <Upload className="h-4 w-4 mr-1" />
                                    New
                                </Button>
                            </div>
                        </div>
                    </Card>

                    {/* Scrollable Canvas Area - All Pages */}
                    <Card className="bg-slate-100 border border-slate-200 relative">
                        {rendering && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm z-10">
                                <div className="flex items-center gap-2 text-slate-600 bg-white p-3 rounded-lg shadow-sm">
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    <span className="text-sm">Rendering {totalPages} pages...</span>
                                </div>
                            </div>
                        )}
                        <div
                            ref={canvasContainerRef}
                            className="overflow-auto max-h-[80vh] p-6 space-y-4"
                            onScroll={handleScroll}
                        >
                            {Array.from({ length: totalPages }, (_, i) => (
                                <div key={i} className="flex flex-col items-center">
                                    <canvas
                                        ref={(el) => { canvasRefs.current[i] = el; }}
                                        className="max-w-full shadow-lg bg-white"
                                    />
                                    <span className="text-xs text-slate-400 mt-2">
                                        Page {i + 1} of {totalPages}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </>
            )}

            {/* Info */}
            <Card className="p-4 bg-blue-50 border border-blue-200">
                <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                        <h4 className="font-semibold text-blue-800 mb-1">PDF Previewer</h4>
                        <p className="text-sm text-blue-700">
                            Preview PDF files with scrollable pages, zoom controls, and rotation.
                            All processing happens locally in your browser for maximum privacy.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
