'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Check, Copy, Download, FileCode, RefreshCw, Upload, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatFileSize } from '@/lib/core';

export function SvgOptimizer() {
    const [input, setInput] = React.useState('');
    const [output, setOutput] = React.useState('');
    const [stats, setStats] = React.useState({ original: 0, optimized: 0, saved: 0 });
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const optimizeSvg = () => {
        if (!input) return;

        let optimized = input;

        // 1. Remove XML declaration
        optimized = optimized.replace(/<\?xml.*?>/gi, '');

        // 2. Remove comments
        optimized = optimized.replace(/<!--[\s\S]*?-->/g, '');

        // 3. Remove metadata
        optimized = optimized.replace(/<metadata>[\s\S]*?<\/metadata>/gi, '');

        // 4. Remove newlines and excess whitespace
        optimized = optimized.replace(/\n+/g, ' ');
        optimized = optimized.replace(/\s+/g, ' ');
        optimized = optimized.replace(/>\s+</g, '><');

        // 5. Remove empty attributes (basic)
        optimized = optimized.replace(/\s[a-z0-9:-]+=""/gi, '');

        // 6. Trim
        optimized = optimized.trim();

        setOutput(optimized);

        const originalSize = new Blob([input]).size;
        const optimizedSize = new Blob([optimized]).size;

        setStats({
            original: originalSize,
            optimized: optimizedSize,
            saved: Math.round(((originalSize - optimizedSize) / originalSize) * 100) || 0
        });
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const text = event.target?.result as string;
            if (text) {
                setInput(text);
                // Reset output on new file
                setOutput('');
                setStats({ original: 0, optimized: 0, saved: 0 });
            }
        };
        reader.readAsText(file);
    };

    const downloadSvg = () => {
        if (!output) return;
        const blob = new Blob([output], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'optimized.svg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Original SVG</Label>
                        <div className="flex gap-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept=".svg"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                                <Upload className="h-4 w-4 mr-2" /> Upload
                            </Button>
                        </div>
                    </div>
                    <Textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Paste SVG code here..."
                        className="h-64 font-mono text-sm resize-none"
                    />
                    <Button onClick={optimizeSvg} disabled={!input} className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700">
                        <Zap className="h-4 w-4 mr-2" /> Optimize SVG
                    </Button>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Optimized SVG</Label>
                        {output && (
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                                    <Copy className="h-4 w-4 mr-2" /> Copy
                                </Button>
                                <Button variant="default" size="sm" onClick={downloadSvg}>
                                    <Download className="h-4 w-4 mr-2" /> Download
                                </Button>
                            </div>
                        )}
                    </div>
                    <Textarea
                        value={output}
                        readOnly
                        placeholder="Optimized code will appear here..."
                        className="h-64 font-mono text-sm resize-none bg-slate-50 text-slate-600"
                    />
                </Card>

                {stats.optimized > 0 && (
                    <div className="grid grid-cols-3 gap-4">
                        <Card className="p-4 bg-white border border-slate-200 text-center">
                            <div className="text-2xl font-bold text-slate-700">{formatFileSize(stats.original)}</div>
                            <div className="text-xs text-slate-500 uppercase">Original</div>
                        </Card>
                        <Card className="p-4 bg-white border border-slate-200 text-center">
                            <div className="text-2xl font-bold text-emerald-600">{formatFileSize(stats.optimized)}</div>
                            <div className="text-xs text-emerald-500 uppercase">Optimized</div>
                        </Card>
                        <Card className="p-4 bg-emerald-50 border border-emerald-200 text-center">
                            <div className="text-2xl font-bold text-emerald-700">-{stats.saved}%</div>
                            <div className="text-xs text-emerald-600 uppercase">Reduction</div>
                        </Card>
                    </div>
                )}
            </div>

            {/* Visual Comparison */}
            {output && (
                <div className="lg:col-span-2 grid grid-cols-2 gap-8">
                    <Card className="p-6 border border-slate-200 bg-[url('/grid.png')]">
                        <Label className="mb-4 block text-center">Original</Label>
                        <div className="flex justify-center items-center h-[200px] overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(input)))}`} alt="Original" className="max-w-full max-h-full" />
                        </div>
                    </Card>
                    <Card className="p-6 border border-slate-200 bg-[url('/grid.png')]">
                        <Label className="mb-4 block text-center">Optimized</Label>
                        <div className="flex justify-center items-center h-[200px] overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={`data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(output)))}`} alt="Optimized" className="max-w-full max-h-full" />
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
