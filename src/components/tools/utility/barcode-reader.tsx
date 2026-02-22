'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, Copy, ScanLine, AlertCircle } from 'lucide-react';

export function BarcodeReader() {
    const [result, setResult] = React.useState<string | null>(null);
    const [error, setError] = React.useState('');
    const [isProcessing, setIsProcessing] = React.useState(false);
    const [preview, setPreview] = React.useState<string | null>(null);
    const [isSupported, setIsSupported] = React.useState(true);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        if (!('BarcodeDetector' in window)) {
            setIsSupported(false);
        }
    }, []);

    const processImage = async (file: File) => {
        setIsProcessing(true);
        setError('');
        setResult(null);

        const url = URL.createObjectURL(file);
        setPreview(url);

        try {
            if (!('BarcodeDetector' in window)) {
                throw new Error('BarcodeDetector API is not supported in this browser.');
            }

            const img = new Image();
            img.src = url;
            await new Promise((resolve, reject) => {
                img.onload = resolve;
                img.onerror = reject;
            });

            // @ts-ignore - BarcodeDetector is not yet in all TS defs
            const detector = new BarcodeDetector({
                formats: ['code_128', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_39', 'code_93', 'codabar', 'itf', 'qr_code', 'data_matrix', 'aztec', 'pdf417'],
            });

            const barcodes = await detector.detect(img);

            if (barcodes.length === 0) {
                setError('No barcode found in the image. Make sure the barcode is clear and well-lit.');
            } else {
                const decoded = barcodes.map((b: { rawValue: string; format: string }) => ({
                    value: b.rawValue,
                    format: b.format,
                }));
                setResult(JSON.stringify(decoded, null, 2));
            }
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to process the image.';
            setError(message);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            processImage(file);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processImage(file);
    };

    const copyResult = async () => {
        if (result) {
            try {
                const parsed = JSON.parse(result);
                const text = parsed.map((b: { value: string; format: string }) => `${b.format}: ${b.value}`).join('\n');
                await navigator.clipboard.writeText(text);
            } catch {
                await navigator.clipboard.writeText(result);
            }
        }
    };

    const parsedResults = React.useMemo(() => {
        if (!result) return [];
        try {
            return JSON.parse(result);
        } catch {
            return [];
        }
    }, [result]);

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                    <ScanLine className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Barcode Reader</h2>
                    <p className="text-sm text-slate-500">Scan and decode barcodes from images</p>
                </div>
            </div>

            {!isSupported && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="text-sm font-medium text-amber-800">Browser Not Supported</p>
                        <p className="text-sm text-amber-700 mt-1">
                            The BarcodeDetector API is required for this tool. Please use <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong> (version 83+) for full support.
                            Firefox and Safari do not yet support this API.
                        </p>
                    </div>
                </div>
            )}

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
                    onChange={handleFileChange}
                    className="hidden"
                />
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 mb-4">
                    <Upload className="h-7 w-7 text-indigo-500" />
                </div>
                <p className="text-sm font-medium text-slate-700 mb-1">Drop an image here or click to upload</p>
                <p className="text-xs text-slate-400">Support JPG, PNG, WebP — max 10MB</p>
            </div>

            {/* Processing */}
            {isProcessing && (
                <div className="flex items-center justify-center gap-3 py-8">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-indigo-500 border-t-transparent" />
                    <span className="text-sm text-slate-600">Scanning for barcodes...</span>
                </div>
            )}

            {/* Preview + Results */}
            {preview && !isProcessing && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-2 block">Uploaded Image</Label>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-center">
                            <img src={preview} alt="Uploaded barcode" className="max-h-64 object-contain rounded" />
                        </div>
                    </div>

                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-2 block">Results</Label>
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}
                        {parsedResults.length > 0 && (
                            <div className="space-y-3">
                                {parsedResults.map((barcode: { value: string; format: string }, i: number) => (
                                    <div key={i} className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                                                {barcode.format.replace(/_/g, ' ')}
                                            </span>
                                        </div>
                                        <p className="text-lg font-mono font-bold text-slate-900 break-all">{barcode.value}</p>
                                    </div>
                                ))}
                                <Button variant="outline" onClick={copyResult} className="w-full">
                                    <Copy className="h-4 w-4 mr-2" />
                                    Copy Results
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
