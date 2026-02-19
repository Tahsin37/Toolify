'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Copy, FileCode, Upload, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatFileSize } from '@/lib/core';

export function SvgToBase64() {
    const [svgInput, setSvgInput] = React.useState('');
    const [encoded, setEncoded] = React.useState('');
    const [dataUri, setDataUri] = React.useState('');
    const [stats, setStats] = React.useState({ originalSize: 0, encodedSize: 0 });
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleConvert = () => {
        if (!svgInput) return;

        try {
            const base64 = btoa(unescape(encodeURIComponent(svgInput)));
            const uri = `data:image/svg+xml;base64,${base64}`;

            setEncoded(base64);
            setDataUri(uri);

            setStats({
                originalSize: new Blob([svgInput]).size,
                encodedSize: new Blob([base64]).size
            });
        } catch (e) {
            console.error("Conversion failed", e);
        }
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target?.result as string;
            if (text) {
                setSvgInput(text);
            }
        };
        reader.readAsText(file);
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    React.useEffect(() => {
        handleConvert();
    }, [svgInput]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>SVG Source</Label>
                        <div className="flex gap-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept=".svg"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                                <Upload className="h-4 w-4 mr-2" /> Upload File
                            </Button>
                        </div>
                    </div>
                    <Textarea
                        value={svgInput}
                        onChange={(e) => setSvgInput(e.target.value)}
                        placeholder="<svg ...> ... </svg>"
                        className="h-64 font-mono text-sm resize-none"
                    />
                    <p className="text-xs text-slate-500 mt-2">
                        Paste your SVG code or upload a .svg file.
                    </p>
                </Card>

                {svgInput && (
                    <Card className="p-4 bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <div className="text-sm">
                            <span className="text-slate-500">Original Size:</span> <span className="font-medium">{formatFileSize(stats.originalSize)}</span>
                        </div>
                        <div className="text-sm">
                            <span className="text-slate-500">Base64 Size:</span> <span className="font-medium">{formatFileSize(stats.encodedSize)}</span>
                        </div>
                        <div className="text-xs text-slate-400">
                            (~{Math.round((stats.encodedSize / stats.originalSize) * 100)}%)
                        </div>
                    </Card>
                )}
            </div>

            <div className="space-y-6">
                {/* Preview */}
                <Card className="p-6 bg-white border border-slate-200 flex flex-col items-center justify-center min-h-[200px]">
                    <Label className="w-full text-left mb-4">Live Preview</Label>
                    {dataUri ? (
                        <div className="p-4 border border-dashed border-slate-300 rounded-lg bg-slate-50 w-full flex items-center justify-center overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={dataUri} alt="SVG Preview" className="max-w-full max-h-[200px] object-contain" />
                        </div>
                    ) : (
                        <div className="text-slate-400 flex flex-col items-center">
                            <FileCode className="h-12 w-12 mb-2 opacity-20" />
                            <p>No SVG to preview</p>
                        </div>
                    )}
                </Card>

                {/* Outputs */}
                {encoded && (
                    <div className="space-y-4">
                        <Card className="p-4 bg-white border border-slate-200">
                            <div className="flex justify-between items-center mb-2">
                                <Label className="flex items-center gap-2"><Zap className="h-3 w-3 text-amber-500" /> Data URI</Label>
                                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(dataUri)}>
                                    <Copy className="h-3 w-3 mr-1" /> Copy
                                </Button>
                            </div>
                            <div className="bg-slate-50 p-3 rounded border border-slate-200 font-mono text-xs text-slate-600 truncate">
                                {dataUri}
                            </div>
                        </Card>

                        <Card className="p-4 bg-white border border-slate-200">
                            <div className="flex justify-between items-center mb-2">
                                <Label className="flex items-center gap-2"><FileCode className="h-3 w-3 text-indigo-500" /> Base64 String</Label>
                                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(encoded)}>
                                    <Copy className="h-3 w-3 mr-1" /> Copy
                                </Button>
                            </div>
                            <div className="bg-slate-50 p-3 rounded border border-slate-200 font-mono text-xs text-slate-600 break-all max-h-[100px] overflow-y-auto">
                                {encoded}
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}
