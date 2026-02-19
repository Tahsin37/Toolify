'use client';

import React, { useState, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    FileText, Upload, Download, Save, Loader2, Info, RefreshCw, FileType
} from 'lucide-react';
import {
    readFileAsArrayBuffer,
    loadPdfForEdit,
    handleToolError,
    downloadUint8Array,
    formatFileSize,
    MAX_PDF_SIZE_MB
} from '@/lib/core';

interface PdfMetadata {
    title: string;
    author: string;
    subject: string;
    keywords: string;
    creator: string;
    producer: string;
    creationDate: string;
    modificationDate: string;
}

export function PdfMetadataEditor() {
    const [file, setFile] = useState<File | null>(null);
    const [pdfDoc, setPdfDoc] = useState<any>(null);
    const [metadata, setMetadata] = useState<PdfMetadata>({
        title: '',
        author: '',
        subject: '',
        keywords: '',
        creator: '',
        producer: '',
        creationDate: '',
        modificationDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [dragOver, setDragOver] = useState(false);

    const handleFile = useCallback(async (f: File) => {
        if (!f.type && !f.name.toLowerCase().endsWith('.pdf')) {
            setError('Please upload a PDF file.');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess(false);
        setFile(f);

        try {
            const data = await readFileAsArrayBuffer(f, MAX_PDF_SIZE_MB);
            const doc = await loadPdfForEdit(data, { ignoreEncryption: true });
            setPdfDoc(doc);

            // Extract metadata
            setMetadata({
                title: doc.getTitle() || '',
                author: doc.getAuthor() || '',
                subject: doc.getSubject() || '',
                keywords: doc.getKeywords() || '',
                creator: doc.getCreator() || '',
                producer: doc.getProducer() || '',
                creationDate: doc.getCreationDate()?.toISOString().split('T')[0] || '',
                modificationDate: doc.getModificationDate()?.toISOString().split('T')[0] || '',
            });

        } catch (err) {
            setError(handleToolError(err));
            setFile(null);
            setPdfDoc(null);
        }

        setLoading(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        const f = e.dataTransfer.files[0];
        if (f) handleFile(f);
    }, [handleFile]);

    const handleSave = async () => {
        if (!pdfDoc || !file) return;
        setProcessing(true);
        setError('');

        try {
            // Update metadata
            if (metadata.title) pdfDoc.setTitle(metadata.title);
            if (metadata.author) pdfDoc.setAuthor(metadata.author);
            if (metadata.subject) pdfDoc.setSubject(metadata.subject);
            if (metadata.keywords) pdfDoc.setKeywords(metadata.keywords.split(',').map(k => k.trim()));
            if (metadata.creator) pdfDoc.setCreator(metadata.creator);
            if (metadata.producer) pdfDoc.setProducer(metadata.producer);

            // Set modification date to now
            pdfDoc.setModificationDate(new Date());

            const pdfBytes = await pdfDoc.save();
            downloadUint8Array(
                pdfBytes,
                `metadata-${file.name}`,
                'application/pdf'
            );
            setSuccess(true);
        } catch (err) {
            setError(handleToolError(err));
        }

        setProcessing(false);
    };

    const reset = () => {
        setFile(null);
        setPdfDoc(null);
        setMetadata({
            title: '', author: '', subject: '', keywords: '',
            creator: '', producer: '', creationDate: '', modificationDate: ''
        });
        setError('');
        setSuccess(false);
    };

    return (
        <div className="space-y-6">
            {!file ? (
                <Card
                    className={`p-10 border-2 border-dashed text-center cursor-pointer transition-all ${dragOver ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400 bg-white'
                        }`}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('pdf-upload')?.click()}
                >
                    <input
                        id="pdf-upload"
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    />
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        {loading ? (
                            <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
                        ) : (
                            <Upload className="h-8 w-8 text-indigo-600" />
                        )}
                    </div>
                    <p className="text-lg font-semibold text-slate-800 mb-1">
                        {loading ? 'Reading PDF...' : 'Upload PDF to Edit Metadata'}
                    </p>
                    <p className="text-sm text-slate-500">
                        Drag & drop or click to browse
                    </p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Metadata Form */}
                    <Card className="lg:col-span-2 p-6 bg-white border border-slate-200">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900 flex items-center">
                                <FileText className="h-5 w-5 mr-2 text-indigo-600" />
                                Edit Metadata
                            </h3>
                            <span className="text-sm text-slate-500">{formatFileSize(file.size)}</span>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Title</Label>
                                    <Input
                                        value={metadata.title}
                                        onChange={(e) => setMetadata({ ...metadata, title: e.target.value })}
                                        placeholder="PDF Title"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Author</Label>
                                    <Input
                                        value={metadata.author}
                                        onChange={(e) => setMetadata({ ...metadata, author: e.target.value })}
                                        placeholder="Author Name"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Subject</Label>
                                <Input
                                    value={metadata.subject}
                                    onChange={(e) => setMetadata({ ...metadata, subject: e.target.value })}
                                    placeholder="Subject or Description"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Keywords (comma separated)</Label>
                                <Input
                                    value={metadata.keywords}
                                    onChange={(e) => setMetadata({ ...metadata, keywords: e.target.value })}
                                    placeholder="invoice, 2024, finance"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Creator Application</Label>
                                    <Input
                                        value={metadata.creator}
                                        onChange={(e) => setMetadata({ ...metadata, creator: e.target.value })}
                                        placeholder="e.g. Microsoft Word"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>PDF Producer</Label>
                                    <Input
                                        value={metadata.producer}
                                        onChange={(e) => setMetadata({ ...metadata, producer: e.target.value })}
                                        placeholder="e.g. Adobe Acrobat"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                                <div className="space-y-2 opacity-70">
                                    <Label>Creation Date (Read Only)</Label>
                                    <Input value={metadata.creationDate} disabled />
                                </div>
                                <div className="space-y-2 opacity-70">
                                    <Label>Modification Date (Read Only)</Label>
                                    <Input value={metadata.modificationDate} disabled />
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Actions */}
                    <div className="space-y-6">
                        <Card className="p-6 bg-slate-50 border border-slate-200">
                            <h4 className="font-semibold text-slate-900 mb-4">Actions</h4>

                            {error && (
                                <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg mb-4 text-sm text-emerald-700">
                                    Metadata saved successfully!
                                </div>
                            )}

                            <div className="space-y-3">
                                <Button
                                    onClick={handleSave}
                                    disabled={processing}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                                >
                                    {processing ? (
                                        <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving...</>
                                    ) : (
                                        <><Save className="h-4 w-4 mr-2" /> Save & Download</>
                                    )}
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={reset}
                                    className="w-full"
                                >
                                    <RefreshCw className="h-4 w-4 mr-2" /> Upload New File
                                </Button>
                            </div>
                        </Card>

                        <Card className="p-4 bg-blue-50 border border-blue-200">
                            <div className="flex items-start gap-2">
                                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-blue-800 mb-1">Privacy Note</h4>
                                    <p className="text-sm text-blue-700">
                                        Metadata editing happens entirely in your browser. Your files are never uploaded to any server.
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}
