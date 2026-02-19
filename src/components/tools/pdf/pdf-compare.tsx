'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    FileText, Upload, Download, Split, Eye,
    ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Loader2, Info, ArrowRightLeft, Lock
} from 'lucide-react';
import {
    readFileAsArrayBuffer,
    loadPdfDocument,
    handleToolError,
    formatFileSize,
    MAX_PDF_SIZE_MB
} from '@/lib/core';

export function PdfCompare() {
    // State
    const [file1, setFile1] = useState<File | null>(null);
    const [file2, setFile2] = useState<File | null>(null);
    const [pdfDoc1, setPdfDoc1] = useState<any>(null);
    const [pdfDoc2, setPdfDoc2] = useState<any>(null);

    const [currentPage1, setCurrentPage1] = useState(1);
    const [currentPage2, setCurrentPage2] = useState(1);
    const [totalPages1, setTotalPages1] = useState(0);
    const [totalPages2, setTotalPages2] = useState(0);

    // Sync navigation?
    const [syncNav, setSyncNav] = useState(true);
    const [scale, setScale] = useState(1.0);

    const [loading, setLoading] = useState(false);
    const [rendering1, setRendering1] = useState(false);
    const [rendering2, setRendering2] = useState(false);
    const [error, setError] = useState('');

    // Refs
    const canvasRef1 = useRef<HTMLCanvasElement>(null);
    const canvasRef2 = useRef<HTMLCanvasElement>(null);

    // Load PDF 1
    const processFile1 = async (f: File) => {
        if (!f.type && !f.name.toLowerCase().endsWith('.pdf')) {
            setError('File 1 must be a PDF.');
            return;
        }
        setFile1(f);
        try {
            const data = await readFileAsArrayBuffer(f, MAX_PDF_SIZE_MB);
            const doc = await loadPdfDocument(data);
            setPdfDoc1(doc);
            setTotalPages1(doc.numPages);
            setCurrentPage1(1);
        } catch (err) {
            setError(`Error loading File 1: ${handleToolError(err)}`);
            setFile1(null);
        }
    };

    // Load PDF 2
    const processFile2 = async (f: File) => {
        if (!f.type && !f.name.toLowerCase().endsWith('.pdf')) {
            setError('File 2 must be a PDF.');
            return;
        }
        setFile2(f);
        try {
            const data = await readFileAsArrayBuffer(f, MAX_PDF_SIZE_MB);
            const doc = await loadPdfDocument(data);
            setPdfDoc2(doc);
            setTotalPages2(doc.numPages);
            setCurrentPage2(1);
        } catch (err) {
            setError(`Error loading File 2: ${handleToolError(err)}`);
            setFile2(null);
        }
    };

    // Render Logic
    const renderPage = useCallback(async (doc: any, pageNum: number, canvasRef: React.RefObject<HTMLCanvasElement>, setRendering: (b: boolean) => void) => {
        if (!doc || !canvasRef.current) return;
        setRendering(true);

        try {
            const page = await doc.getPage(pageNum);
            const viewport = page.getViewport({ scale });
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');

            if (context) {
                canvas.height = viewport.height;
                canvas.width = viewport.width;

                await page.render({
                    canvasContext: context,
                    viewport
                }).promise;
            }
        } catch (err) {
            console.error('Render error:', err);
        }
        setRendering(false);
    }, [scale]);

    useEffect(() => {
        if (pdfDoc1) renderPage(pdfDoc1, currentPage1, canvasRef1, setRendering1);
    }, [pdfDoc1, currentPage1, scale, renderPage]);

    useEffect(() => {
        if (pdfDoc2) renderPage(pdfDoc2, currentPage2, canvasRef2, setRendering2);
    }, [pdfDoc2, currentPage2, scale, renderPage]);

    // Navigation Handlers
    const goToPage1 = (p: number) => {
        const newPage = Math.max(1, Math.min(totalPages1, p));
        setCurrentPage1(newPage);
        if (syncNav && totalPages2 > 0) {
            // Map percentage or direct page? Direct page is usually expected for compare.
            setCurrentPage2(Math.min(totalPages2, newPage));
        }
    };

    const goToPage2 = (p: number) => {
        const newPage = Math.max(1, Math.min(totalPages2, p));
        setCurrentPage2(newPage);
        if (syncNav && totalPages1 > 0) {
            setCurrentPage1(Math.min(totalPages1, newPage));
        }
    };

    const reset = () => {
        setFile1(null); setFile2(null);
        setPdfDoc1(null); setPdfDoc2(null);
        setCurrentPage1(1); setCurrentPage2(1);
        setTotalPages1(0); setTotalPages2(0);
        setError('');
    };

    return (
        <div className="space-y-6">
            {(!file1 || !file2) ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Upload 1 */}
                    <Card
                        className={`p-10 border-2 border-dashed text-center cursor-pointer transition-all ${!file1 ? 'border-slate-300 hover:border-indigo-400 bg-white' : 'border-indigo-500 bg-indigo-50'}`}
                        onClick={() => !file1 && document.getElementById('pdf-upload-1')?.click()}
                    >
                        <input id="pdf-upload-1" type="file" accept=".pdf" className="hidden"
                            onChange={(e) => e.target.files?.[0] && processFile1(e.target.files[0])} />
                        {loading ? (
                            <Loader2 className="h-8 w-8 text-indigo-600 animate-spin mx-auto mb-4" />
                        ) : (
                            <FileText className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
                        )}
                        <p className="font-semibold text-slate-800">{file1 ? file1.name : 'Upload First PDF'}</p>
                    </Card>

                    {/* Upload 2 */}
                    <Card
                        className={`p-10 border-2 border-dashed text-center cursor-pointer transition-all ${!file2 ? 'border-slate-300 hover:border-indigo-400 bg-white' : 'border-indigo-500 bg-indigo-50'}`}
                        onClick={() => !file2 && document.getElementById('pdf-upload-2')?.click()}
                    >
                        <input id="pdf-upload-2" type="file" accept=".pdf" className="hidden"
                            onChange={(e) => e.target.files?.[0] && processFile2(e.target.files[0])} />
                        {loading ? (
                            <Loader2 className="h-8 w-8 text-indigo-600 animate-spin mx-auto mb-4" />
                        ) : (
                            <FileText className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
                        )}
                        <p className="font-semibold text-slate-800">{file2 ? file2.name : 'Upload Second PDF'}</p>
                    </Card>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* Toolbar */}
                    <Card className="p-3 sticky top-0 z-20 shadow-sm flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={reset}>
                                <Upload className="h-4 w-4 mr-2" /> New Comparison
                            </Button>
                        </div>

                        <div className="flex items-center gap-4">
                            <Button
                                variant={syncNav ? "primary" : "outline"}
                                size="sm"
                                onClick={() => setSyncNav(!syncNav)}
                                className={syncNav ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                            >
                                <Lock className={`h-3 w-3 mr-2 ${syncNav ? "block" : "hidden"}`} />
                                <ArrowRightLeft className={`h-3 w-3 mr-2 ${!syncNav ? "block" : "hidden"}`} />
                                Sync Navigation
                            </Button>

                            <div className="h-4 w-px bg-slate-200" />

                            <Button variant="outline" size="icon" onClick={() => setScale(s => Math.max(0.5, s - 0.25))}>
                                <ZoomOut className="h-4 w-4" />
                            </Button>
                            <span className="text-xs w-10 text-center">{Math.round(scale * 100)}%</span>
                            <Button variant="outline" size="icon" onClick={() => setScale(s => Math.min(3, s + 0.25))}>
                                <ZoomIn className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>

                    {error && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* Comparison Area */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Left PDF */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-slate-200">
                                <span className="text-sm font-medium truncate max-w-[150px]">{file1?.name}</span>
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" className="h-6 w-6"
                                        onClick={() => goToPage1(currentPage1 - 1)} disabled={currentPage1 <= 1}>
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <span className="text-xs w-16 text-center">{currentPage1} / {totalPages1}</span>
                                    <Button variant="ghost" size="icon" className="h-6 w-6"
                                        onClick={() => goToPage1(currentPage1 + 1)} disabled={currentPage1 >= totalPages1}>
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            <div className="bg-slate-100 p-4 min-h-[500px] flex justify-center overflow-auto rounded-lg border border-slate-200">
                                <div className="relative shadow-lg">
                                    {rendering1 && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-white/50 z-10">
                                            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
                                        </div>
                                    )}
                                    <canvas ref={canvasRef1} className="bg-white block" />
                                </div>
                            </div>
                        </div>

                        {/* Right PDF */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between bg-white p-2 rounded-lg border border-slate-200">
                                <span className="text-sm font-medium truncate max-w-[150px]">{file2?.name}</span>
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" className="h-6 w-6"
                                        onClick={() => goToPage2(currentPage2 - 1)} disabled={currentPage2 <= 1}>
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <span className="text-xs w-16 text-center">{currentPage2} / {totalPages2}</span>
                                    <Button variant="ghost" size="icon" className="h-6 w-6"
                                        onClick={() => goToPage2(currentPage2 + 1)} disabled={currentPage2 >= totalPages2}>
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>

                            <div className="bg-slate-100 p-4 min-h-[500px] flex justify-center overflow-auto rounded-lg border border-slate-200">
                                <div className="relative shadow-lg">
                                    {rendering2 && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-white/50 z-10">
                                            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
                                        </div>
                                    )}
                                    <canvas ref={canvasRef2} className="bg-white block" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Card className="p-4 bg-blue-50 border border-blue-200">
                <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                        <h4 className="font-semibold text-blue-800 mb-1">Visual Comparison</h4>
                        <p className="text-sm text-blue-700">
                            Compare two PDF files side-by-side. Use &quot;Sync Navigation&quot; to scroll both documents simultaneously.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
