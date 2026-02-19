'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    FileText, Upload, Download, Split, Scissors, Search, Loader2, Info, FileArchive
} from 'lucide-react';
import {
    readFileAsArrayBuffer,
    loadPdfDocument,
    extractTextFromPage,
    splitPdf,
    handleToolError,
    formatFileSize,
    MAX_PDF_SIZE_MB
} from '@/lib/core';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export function PdfSplitText() {
    const [file, setFile] = useState<File | null>(null);
    const [pdfDoc, setPdfDoc] = useState<any>(null);
    const [totalPages, setTotalPages] = useState(0);
    const [searchText, setSearchText] = useState('');
    const [isCaseSensitive, setIsCaseSensitive] = useState(false);
    const [splitPoints, setSplitPoints] = useState<number[]>([]);

    const [analyzing, setAnalyzing] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const processFile = async (f: File) => {
        if (!f.type && !f.name.toLowerCase().endsWith('.pdf')) {
            setError('Please upload a PDF file.');
            return;
        }
        setFile(f);
        setSearchText('');
        setSplitPoints([]);
        setError('');
        setSuccess(false);
        try {
            const data = await readFileAsArrayBuffer(f, MAX_PDF_SIZE_MB);
            const doc = await loadPdfDocument(data);
            setPdfDoc(doc);
            setTotalPages(doc.numPages);
        } catch (err) {
            setError(handleToolError(err));
            setFile(null);
        }
    };

    const analyzePdf = async () => {
        if (!pdfDoc || !searchText.trim()) return;
        setAnalyzing(true);
        setError('');
        setSplitPoints([]);

        try {
            const points: number[] = [];

            // Loop through all pages to find matches
            for (let i = 1; i <= totalPages; i++) {
                const text = await extractTextFromPage(pdfDoc, i);
                const pageContent = isCaseSensitive ? text : text.toLowerCase();
                const query = isCaseSensitive ? searchText : searchText.toLowerCase();

                if (pageContent.includes(query)) {
                    points.push(i);
                }
            }

            if (points.length === 0) {
                setError(`Text "${searchText}" not found in the document.`);
            } else {
                setSplitPoints(points);
            }
        } catch (err) {
            setError(handleToolError(err));
        }
        setAnalyzing(false);
    };

    const handleSplitAndDownload = async () => {
        if (!file || splitPoints.length === 0) return;
        setProcessing(true);
        setError('');

        try {
            const data = await readFileAsArrayBuffer(file, MAX_PDF_SIZE_MB);

            // Calculate ranges based on split points
            // Logic: Split AT key pages. So key page 5 starts a new doc.
            // If points are [1, 5, 10] and total 12:
            // Doc 1: 1-4
            // Doc 2: 5-9
            // Doc 3: 10-12
            // Wait, if 1 is in points, Doc 1 starts at 1.
            // If points are [5, 10]:
            // Doc 1: 1-4 (Implicit start)
            // Doc 2: 5-9
            // Doc 3: 10-12

            const ranges: [number, number][] = [];
            const sortedPoints = [...splitPoints].sort((a, b) => a - b);

            // Ensure we handle the start
            let currentStart = 1;

            // If the first found page is NOT 1, we have a "preamble" section
            // or we consider the first split point as the start of the 2nd doc?
            // Usually "Split by Text" implies "Start a new file every time this text appears".
            // So if text appears on pg 5, pgs 1-4 are one file, 5-... is next.
            // If text appears on pg 1, then 1 begins the first file.

            // Let's assume we iterate through points.
            if (sortedPoints[0] !== 1) {
                // Determine if we should keep 1-(first-1) as a doc?
                // Yes, typically.
                ranges.push([1, sortedPoints[0] - 1]);
            }

            for (let i = 0; i < sortedPoints.length; i++) {
                const start = sortedPoints[i];
                const end = (i + 1 < sortedPoints.length) ? sortedPoints[i + 1] - 1 : totalPages;
                ranges.push([start, end]);
            }

            // Split
            const splitBytes = await splitPdf(data, ranges);

            // Zip
            const zip = new JSZip();
            splitBytes.forEach((bytes, idx) => {
                const range = ranges[idx];
                const name = `${file.name.replace('.pdf', '')}_part_${idx + 1}_pg${range[0]}-${range[1]}.pdf`;
                zip.file(name, bytes);
            });

            const content = await zip.generateAsync({ type: 'blob' });
            saveAs(content, `${file.name.replace('.pdf', '')}-split.zip`);
            setSuccess(true);

        } catch (err) {
            setError(handleToolError(err));
        }
        setProcessing(false);
    };

    return (
        <div className="space-y-6">
            {!file ? (
                /* Upload UI */
                <Card
                    className="p-10 border-2 border-dashed border-slate-300 hover:border-indigo-400 cursor-pointer bg-white text-center transition-all"
                    onClick={() => document.getElementById('pdf-upload')?.click()}
                >
                    <input id="pdf-upload" type="file" accept=".pdf" className="hidden"
                        onChange={(e) => e.target.files?.[0] && processFile(e.target.files[0])} />
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Scissors className="h-8 w-8 text-indigo-600" />
                    </div>
                    <p className="font-semibold text-slate-800 text-lg">Upload PDF to Split by Text</p>
                    <p className="text-slate-500">Auto-split documents when specific text is found</p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Settings Panel */}
                    <Card className="p-6 bg-white border border-slate-200 lg:col-span-1 space-y-6 h-fit">
                        <div>
                            <h3 className="font-semibold text-slate-900 flex items-center mb-4">
                                <Search className="h-4 w-4 mr-2" />
                                1. Find Split Points
                            </h3>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Split Keyword / Phrase</Label>
                                    <Input
                                        placeholder='e.g. "Invoice #"'
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && analyzePdf()}
                                    />
                                    <p className="text-xs text-slate-500">
                                        A new file will be created starting at each page containing this text.
                                    </p>
                                </div>

                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={isCaseSensitive}
                                        onChange={(e) => setIsCaseSensitive(e.target.checked)}
                                        className="rounded text-indigo-600 focus:ring-indigo-500"
                                    />
                                    Case Sensitive
                                </label>

                                <Button
                                    onClick={analyzePdf}
                                    disabled={analyzing || !searchText.trim()}
                                    className="w-full"
                                >
                                    {analyzing ? (
                                        <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Scanning...</>
                                    ) : (
                                        'Find Pages'
                                    )}
                                </Button>
                            </div>
                        </div>

                        {splitPoints.length > 0 && (
                            <div className="pt-6 border-t border-slate-100">
                                <h3 className="font-semibold text-slate-900 flex items-center mb-4">
                                    <Split className="h-4 w-4 mr-2" />
                                    2. Review & Split
                                </h3>
                                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg text-sm mb-4">
                                    Found {splitPoints.length} split points.
                                    <br />
                                    This will create {splitPoints[0] === 1 ? splitPoints.length : splitPoints.length + 1} files.
                                </div>
                                <Button
                                    onClick={handleSplitAndDownload}
                                    disabled={processing}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                                >
                                    {processing ? (
                                        <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing...</>
                                    ) : (
                                        <><Download className="h-4 w-4 mr-2" /> Split & Download ZIP</>
                                    )}
                                </Button>
                            </div>
                        )}

                        <Button variant="ghost" onClick={() => setFile(null)} className="w-full text-slate-500">
                            Upload Different File
                        </Button>
                    </Card>

                    {/* Preview / Results Panel */}
                    <Card className="p-6 bg-slate-50 border border-slate-200 lg:col-span-2 min-h-[400px]">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-slate-900">Document Map</h3>
                            <span className="text-sm text-slate-500">{totalPages} Pages • {formatFileSize(file.size)}</span>
                        </div>

                        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                            {Array.from({ length: totalPages }).map((_, i) => {
                                const pageNum = i + 1;
                                const isSplitPoint = splitPoints.includes(pageNum);
                                return (
                                    <div
                                        key={i}
                                        className={`
                                            aspect-[3/4] rounded border flex flex-col items-center justify-center text-xs relative transition-all
                                            ${isSplitPoint
                                                ? 'bg-indigo-600 border-indigo-700 text-white shadow-md ring-2 ring-indigo-200 z-10 scale-105'
                                                : 'bg-white border-slate-200 text-slate-500'}
                                        `}
                                        title={isSplitPoint ? `Split starts here` : `Page ${pageNum}`}
                                    >
                                        Page {pageNum}
                                        {isSplitPoint && (
                                            <div className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-yellow-900 rounded-full p-0.5">
                                                <Split className="h-3 w-3" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {splitPoints.length === 0 && !analyzing && (
                            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                                <Search className="h-10 w-10 mb-2 opacity-20" />
                                <p>Enter text to identify start pages</p>
                            </div>
                        )}
                    </Card>
                </div>
            )}
        </div>
    );
}
