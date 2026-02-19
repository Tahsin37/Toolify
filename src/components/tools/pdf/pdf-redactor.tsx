'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    FileText, Upload, Download, Eraser, Undo, Redo,
    ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Loader2, Info
} from 'lucide-react';
import {
    readFileAsArrayBuffer,
    loadPdfDocument,
    loadPdfForEdit,
    handleToolError,
    downloadUint8Array,
    formatFileSize,
    MAX_PDF_SIZE_MB
} from '@/lib/core';
import { PDFDocument, rgb } from 'pdf-lib';

interface RedactionRect {
    x: number;
    y: number;
    width: number;
    height: number;
    pageIndex: number;
    // Store scale at creation time to normalize later if needed, 
    // but simpler to normalize to PDF 0-1 coords 
    // For now, let's store Canvas coords and assume we re-calculate on save 
    // by comparing current canvas size to PDF page size.
    // Actually, best is to store % coordinates (0-1).
    xPct: number;
    yPct: number;
    wPct: number;
    hPct: number;
}

export function PdfRedactor() {
    // State
    const [file, setFile] = useState<File | null>(null);
    const [pdfDoc, setPdfDoc] = useState<any>(null);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [scale, setScale] = useState(1.5);
    const [redactions, setRedactions] = useState<RedactionRect[]>([]);
    const [history, setHistory] = useState<RedactionRect[][]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isDrawing, setIsDrawing] = useState(false);
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });
    const [currentRect, setCurrentRect] = useState<Partial<RedactionRect> | null>(null);
    const [loading, setLoading] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [rendering, setRendering] = useState(false);
    const [error, setError] = useState('');
    const [dragOver, setDragOver] = useState(false);

    // Refs
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Load PDF
    const processFile = async (f: File) => {
        if (!f.type && !f.name.toLowerCase().endsWith('.pdf')) {
            setError('Please upload a PDF file.');
            return;
        }

        setLoading(true);
        setError('');
        setFile(f);

        try {
            const data = await readFileAsArrayBuffer(f, MAX_PDF_SIZE_MB);
            const doc = await loadPdfDocument(data);
            setPdfDoc(doc);
            setTotalPages(doc.numPages);
            setCurrentPage(1);
            setRedactions([]);
            setHistory([]);
            setHistoryIndex(-1);
        } catch (err) {
            setError(handleToolError(err));
            setFile(null);
        }
        setLoading(false);
    };

    // Render Page
    const renderPage = useCallback(async () => {
        if (!pdfDoc || !canvasRef.current) return;
        setRendering(true);

        try {
            const page = await pdfDoc.getPage(currentPage);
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
    }, [pdfDoc, currentPage, scale]);

    useEffect(() => {
        if (pdfDoc) renderPage();
    }, [renderPage]);

    // Rectangle Drawing Handlers
    const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
        if (!overlayRef.current) return { x: 0, y: 0 };
        const rect = overlayRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDrawing(true);
        const { x, y } = getCoords(e);
        setStartPos({ x, y });
        setCurrentRect({ x, y, width: 0, height: 0 });
    };

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        const { x, y } = getCoords(e);
        const width = Math.abs(x - startPos.x);
        const height = Math.abs(y - startPos.y);
        const left = Math.min(x, startPos.x);
        const top = Math.min(y, startPos.y);

        setCurrentRect({
            x: left,
            y: top,
            width,
            height
        });
    };

    const handleMouseUp = () => {
        if (!isDrawing || !currentRect || !overlayRef.current) return;
        setIsDrawing(false);

        // Convert to percentage coordinates for resolution independence
        const containerWidth = overlayRef.current.clientWidth;
        const containerHeight = overlayRef.current.clientHeight;

        if (currentRect.width! > 5 && currentRect.height! > 5) {
            const newRect: RedactionRect = {
                x: currentRect.x!,
                y: currentRect.y!,
                width: currentRect.width!,
                height: currentRect.height!,
                pageIndex: currentPage - 1,
                xPct: currentRect.x! / containerWidth,
                yPct: currentRect.y! / containerHeight,
                wPct: currentRect.width! / containerWidth,
                hPct: currentRect.height! / containerHeight,
            };
            addToHistory([...redactions, newRect]);
        }
        setCurrentRect(null);
    };

    // Undo/Redo
    const addToHistory = (newRedactions: RedactionRect[]) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(newRedactions);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
        setRedactions(newRedactions);
    };

    const undo = () => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setRedactions(history[newIndex]);
        } else if (historyIndex === 0) {
            setHistoryIndex(-1);
            setRedactions([]);
        }
    };

    const redo = () => {
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setRedactions(history[newIndex]);
        }
    };

    // Save & Download
    const handleSave = async () => {
        if (!file || redactions.length === 0) return;
        setProcessing(true);

        try {
            const data = await readFileAsArrayBuffer(file, MAX_PDF_SIZE_MB);
            const pdfDocLib = await loadPdfForEdit(data, { ignoreEncryption: true });
            const pages = pdfDocLib.getPages();

            // Group redactions by page
            const redactionsByPage = new Map<number, RedactionRect[]>();
            redactions.forEach(r => {
                const list = redactionsByPage.get(r.pageIndex) || [];
                list.push(r);
                redactionsByPage.set(r.pageIndex, list);
            });

            // Apply redactions
            for (const [pageIndex, rects] of redactionsByPage.entries()) {
                if (pageIndex >= pages.length) continue;
                const page = pages[pageIndex];
                const { width: pageWidth, height: pageHeight } = page.getSize();

                for (const rect of rects) {
                    // Convert % coordinates back to PDF points
                    const x = rect.xPct * pageWidth;
                    const w = rect.wPct * pageWidth;
                    const h = rect.hPct * pageHeight;

                    // PDF coordinates: (0,0) is bottom-left
                    // We need to flip Y
                    // rect.yPct is from top
                    // y from bottom = pageHeight - (rect.yPct * pageHeight) - h
                    // Actually: y = pageHeight - (y_top + height)

                    const yTop = rect.yPct * pageHeight;
                    const y = pageHeight - yTop - h;

                    page.drawRectangle({
                        x,
                        y,
                        width: w,
                        height: h,
                        color: rgb(0, 0, 0),
                    });
                }
            }

            const pdfBytes = await pdfDocLib.save();
            downloadUint8Array(
                pdfBytes,
                `redacted-${file.name}`,
                'application/pdf'
            );

        } catch (err) {
            setError(handleToolError(err));
        }
        setProcessing(false);
    };

    return (
        <div className="space-y-6">
            {!file ? (
                <Card
                    className={`p-10 border-2 border-dashed text-center cursor-pointer transition-all ${dragOver ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400 bg-white'}`}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setDragOver(false);
                        if (e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
                    }}
                    onClick={() => document.getElementById('pdf-upload')?.click()}
                >
                    <input id="pdf-upload" type="file" accept=".pdf" className="hidden"
                        onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])} />
                    <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Eraser className="h-8 w-8 text-rose-600" />
                    </div>
                    <p className="text-lg font-semibold text-slate-800 mb-1">Upload PDF to Redact</p>
                    <p className="text-sm text-slate-500">Permanently remove sensitive information</p>
                </Card>
            ) : (
                <div className="space-y-4">
                    {/* Toolbar */}
                    <Card className="p-3 sticky top-0 z-20 shadow-sm flex flex-wrap gap-2 items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => setFile(null)}>
                                <Upload className="h-4 w-4 mr-2" /> New
                            </Button>
                            <div className="h-4 w-px bg-slate-200" />
                            <span className="text-sm font-medium truncate max-w-[200px]">{file.name}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={undo} disabled={historyIndex < 0}>
                                <Undo className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={redo} disabled={historyIndex >= history.length - 1}>
                                <Redo className="h-4 w-4" />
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

                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm"
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage <= 1}>
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <span className="text-sm">
                                Page {currentPage} of {totalPages}
                            </span>
                            <Button variant="outline" size="sm"
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage >= totalPages}>
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>

                        <Button
                            onClick={handleSave}
                            disabled={processing || redactions.length === 0}
                            className="bg-rose-600 hover:bg-rose-700 text-white"
                        >
                            {processing ? (
                                <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> ...</>
                            ) : (
                                <><Download className="h-4 w-4 mr-2" /> Save</>
                            )}
                        </Button>
                    </Card>

                    {/* Canvas Area */}
                    <div className="relative bg-slate-100 p-8 min-h-[600px] overflow-auto flex justify-center">
                        <div className="relative shadow-lg" ref={containerRef}>
                            <canvas ref={canvasRef} className="bg-white block" />
                            {/* Overlay needs to exactly match canvas size */}
                            <div
                                ref={overlayRef}
                                className="absolute inset-0 cursor-crosshair touch-none"
                                onMouseDown={handleMouseDown}
                                onMouseMove={handleMouseMove}
                                onMouseUp={handleMouseUp}
                                onMouseLeave={handleMouseUp}
                                onTouchStart={handleMouseDown}
                                onTouchMove={handleMouseMove}
                                onTouchEnd={handleMouseUp}
                            >
                                {/* Previous redactions on this page */}
                                {redactions.filter(r => r.pageIndex === currentPage - 1).map((r, i) => (
                                    <div key={i}
                                        style={{
                                            position: 'absolute',
                                            left: `${r.xPct * 100}%`,
                                            top: `${r.yPct * 100}%`,
                                            width: `${r.wPct * 100}%`,
                                            height: `${r.hPct * 100}%`,
                                            backgroundColor: 'black'
                                        }}
                                    />
                                ))}
                                {/* Current drawing rect */}
                                {currentRect && currentRect.x !== undefined && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: currentRect.x, top: currentRect.y,
                                            width: currentRect.width, height: currentRect.height,
                                            backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid black'
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
