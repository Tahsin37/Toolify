'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Download, RefreshCw, Trash2 } from 'lucide-react';
import QRCode from 'qrcode';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export function BatchQrGenerator() {
    const [input, setInput] = React.useState('');
    const [generatedQrs, setGeneratedQrs] = React.useState<{ text: string; dataUrl: string }[]>([]);
    const [isGenerating, setIsGenerating] = React.useState(false);

    const generateQRs = async () => {
        setIsGenerating(true);
        const lines = input.split('\n').filter(line => line.trim() !== '');
        const results: { text: string; dataUrl: string }[] = [];

        for (const line of lines) {
            try {
                const dataUrl = await QRCode.toDataURL(line.trim(), {
                    width: 300,
                    margin: 2,
                    color: {
                        dark: '#000000',
                        light: '#ffffff',
                    },
                });
                results.push({ text: line.trim(), dataUrl });
            } catch (err) {
                console.error('Error generating QR for', line, err);
            }
        }
        setGeneratedQrs(results);
        setIsGenerating(false);
    };

    const downloadZip = async () => {
        if (generatedQrs.length === 0) return;

        const zip = new JSZip();
        generatedQrs.forEach((qr, index) => {
            // Remove data:image/png;base64, prefix
            const data = qr.dataUrl.split(',')[1];
            // Safe filename
            const filename = `qr-${index + 1}-${qr.text.replace(/[^a-z0-9]/gi, '_').substring(0, 20)}.png`;
            zip.file(filename, data, { base64: true });
        });

        const content = await zip.generateAsync({ type: 'blob' });
        saveAs(content, 'qr-codes.zip');
    };

    const clearAll = () => {
        setInput('');
        setGeneratedQrs([]);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Enter URLs or Text (One per line)</Label>
                            <Textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={`https://example.com\nhttps://google.com\nHello World`}
                                className="h-64"
                            />
                        </div>
                        <div className="flex gap-4">
                            <Button onClick={generateQRs} disabled={isGenerating || !input.trim()} className="flex-1">
                                <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                                {isGenerating ? 'Generating...' : 'Generate Batch'}
                            </Button>
                            <Button variant="outline" onClick={clearAll} disabled={isGenerating}>
                                <Trash2 className="h-4 w-4 mr-2" /> Clear
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Preview ({generatedQrs.length})</Label>
                        <Button onClick={downloadZip} disabled={generatedQrs.length === 0} variant="secondary">
                            <Download className="h-4 w-4 mr-2" /> Download All (ZIP)
                        </Button>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 h-[500px] overflow-y-auto">
                        {generatedQrs.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {generatedQrs.map((qr, i) => (
                                    <div key={i} className="bg-white p-2 rounded shadow-sm border border-slate-100 flex flex-col items-center">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={qr.dataUrl} alt="QR Code" className="w-full h-auto" />
                                        <div className="mt-2 text-xs text-slate-500 truncate w-full text-center" title={qr.text}>
                                            {qr.text}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full text-slate-400">
                                No QR codes generated yet
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
