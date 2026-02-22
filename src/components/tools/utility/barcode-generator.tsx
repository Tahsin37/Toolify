'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download, Copy, RotateCcw, Barcode } from 'lucide-react';

// Code128 encoding tables
const CODE128_START_B = 104;
const CODE128_STOP = 106;

const CODE128B: Record<string, number> = {};
for (let i = 0; i < 95; i++) {
    CODE128B[String.fromCharCode(32 + i)] = i;
}

function calculateChecksum(values: number[]): number {
    let sum = values[0]; // start code
    for (let i = 1; i < values.length; i++) {
        sum += values[i] * i;
    }
    return sum % 103;
}

const CODE128_PATTERNS: number[][] = [
    [2, 1, 2, 2, 2, 2], [2, 2, 2, 1, 2, 2], [2, 2, 2, 2, 2, 1], [1, 2, 1, 2, 2, 3], [1, 2, 1, 3, 2, 2],
    [1, 3, 1, 2, 2, 2], [1, 2, 2, 2, 1, 3], [1, 2, 2, 3, 1, 2], [1, 3, 2, 2, 1, 2], [2, 2, 1, 2, 1, 3],
    [2, 2, 1, 3, 1, 2], [2, 3, 1, 2, 1, 2], [1, 1, 2, 2, 3, 2], [1, 2, 2, 1, 3, 2], [1, 2, 2, 2, 3, 1],
    [1, 1, 3, 2, 2, 2], [1, 2, 3, 1, 2, 2], [1, 2, 3, 2, 2, 1], [2, 2, 3, 2, 1, 1], [2, 2, 1, 1, 3, 2],
    [2, 2, 1, 2, 3, 1], [2, 1, 3, 2, 1, 2], [2, 2, 3, 1, 1, 2], [3, 1, 2, 1, 3, 1], [3, 1, 1, 2, 2, 2],
    [3, 2, 1, 1, 2, 2], [3, 2, 1, 2, 2, 1], [3, 1, 2, 2, 1, 2], [3, 2, 2, 1, 1, 2], [3, 2, 2, 2, 1, 1],
    [2, 1, 2, 1, 2, 3], [2, 1, 2, 3, 2, 1], [2, 3, 2, 1, 2, 1], [1, 1, 1, 3, 2, 3], [1, 3, 1, 1, 2, 3],
    [1, 3, 1, 3, 2, 1], [1, 1, 2, 3, 1, 3], [1, 3, 2, 1, 1, 3], [1, 3, 2, 3, 1, 1], [2, 1, 1, 3, 1, 3],
    [2, 3, 1, 1, 1, 3], [2, 3, 1, 3, 1, 1], [1, 1, 2, 1, 3, 3], [1, 1, 2, 3, 3, 1], [1, 3, 2, 1, 3, 1],
    [1, 1, 3, 1, 2, 3], [1, 1, 3, 3, 2, 1], [1, 3, 3, 1, 2, 1], [3, 1, 3, 1, 2, 1], [2, 1, 1, 3, 3, 1],
    [2, 3, 1, 1, 3, 1], [2, 1, 3, 1, 1, 3], [2, 1, 3, 3, 1, 1], [2, 1, 3, 1, 3, 1], [3, 1, 1, 1, 2, 3],
    [3, 1, 1, 3, 2, 1], [3, 3, 1, 1, 2, 1], [3, 1, 2, 1, 1, 3], [3, 1, 2, 3, 1, 1], [3, 3, 2, 1, 1, 1],
    [3, 1, 4, 1, 1, 1], [2, 2, 1, 4, 1, 1], [4, 3, 1, 1, 1, 1], [1, 1, 1, 2, 2, 4], [1, 1, 1, 4, 2, 2],
    [1, 2, 1, 1, 2, 4], [1, 2, 1, 4, 2, 1], [1, 4, 1, 1, 2, 2], [1, 4, 1, 2, 2, 1], [1, 1, 2, 2, 1, 4],
    [1, 1, 2, 4, 1, 2], [1, 2, 2, 1, 1, 4], [1, 2, 2, 4, 1, 1], [1, 4, 2, 1, 1, 2], [1, 4, 2, 2, 1, 1],
    [2, 4, 1, 2, 1, 1], [2, 2, 1, 1, 1, 4], [4, 1, 3, 1, 1, 1], [2, 4, 1, 1, 1, 2], [1, 3, 4, 1, 1, 1],
    [1, 1, 1, 2, 4, 2], [1, 2, 1, 1, 4, 2], [1, 2, 1, 2, 4, 1], [1, 1, 4, 2, 1, 2], [1, 2, 4, 1, 1, 2],
    [1, 2, 4, 2, 1, 1], [4, 1, 1, 2, 1, 2], [4, 2, 1, 1, 1, 2], [4, 2, 1, 2, 1, 1], [2, 1, 2, 1, 4, 1],
    [2, 1, 4, 1, 2, 1], [4, 1, 2, 1, 2, 1], [1, 1, 1, 1, 4, 3], [1, 1, 1, 3, 4, 1], [1, 3, 1, 1, 4, 1],
    [1, 1, 4, 1, 1, 3], [1, 1, 4, 3, 1, 1], [4, 1, 1, 1, 1, 3], [4, 1, 1, 3, 1, 1], [1, 1, 3, 1, 4, 1],
    [1, 1, 4, 1, 3, 1], [3, 1, 1, 1, 4, 1], [4, 1, 1, 1, 3, 1], [2, 1, 1, 4, 1, 2], [2, 1, 1, 2, 1, 4],
    [2, 1, 1, 2, 3, 2], [2, 3, 3, 1, 1, 1, 2],
];

const STOP_PATTERN = [2, 3, 3, 1, 1, 1, 2];

function encodeCode128(text: string): boolean[] {
    const values: number[] = [CODE128_START_B];
    for (const char of text) {
        const val = CODE128B[char];
        if (val === undefined) return [];
        values.push(val);
    }
    const checksum = calculateChecksum(values);
    values.push(checksum);

    const bars: boolean[] = [];
    // Quiet zone
    for (let i = 0; i < 10; i++) bars.push(false);

    for (const val of values) {
        const pattern = CODE128_PATTERNS[val];
        if (!pattern) return [];
        let isBar = true;
        for (const width of pattern) {
            for (let i = 0; i < width; i++) {
                bars.push(isBar);
            }
            isBar = !isBar;
        }
    }

    // Stop pattern
    let isBar = true;
    for (const width of STOP_PATTERN) {
        for (let i = 0; i < width; i++) {
            bars.push(isBar);
        }
        isBar = !isBar;
    }

    // Quiet zone
    for (let i = 0; i < 10; i++) bars.push(false);

    return bars;
}

// EAN-13 encoding
const EAN_L: string[] = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const EAN_G: string[] = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
const EAN_R: string[] = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
const EAN_PARITY: string[] = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];

function encodeEAN13(digits: string): boolean[] {
    if (digits.length !== 13) return [];
    const bars: boolean[] = [];
    // Quiet zone
    for (let i = 0; i < 9; i++) bars.push(false);
    // Start guard: 101
    bars.push(true, false, true);

    const parity = EAN_PARITY[parseInt(digits[0])];
    // Left group (digits 1-6)
    for (let i = 0; i < 6; i++) {
        const d = parseInt(digits[i + 1]);
        const encoding = parity[i] === 'L' ? EAN_L[d] : EAN_G[d];
        for (const bit of encoding) bars.push(bit === '1');
    }
    // Center guard: 01010
    bars.push(false, true, false, true, false);
    // Right group (digits 7-12)
    for (let i = 0; i < 6; i++) {
        const d = parseInt(digits[i + 7]);
        for (const bit of EAN_R[d]) bars.push(bit === '1');
    }
    // End guard: 101
    bars.push(true, false, true);
    // Quiet zone
    for (let i = 0; i < 9; i++) bars.push(false);
    return bars;
}

function calculateEAN13Checksum(digits12: string): string {
    let sum = 0;
    for (let i = 0; i < 12; i++) {
        sum += parseInt(digits12[i]) * (i % 2 === 0 ? 1 : 3);
    }
    const check = (10 - (sum % 10)) % 10;
    return digits12 + check;
}

type BarcodeType = 'code128' | 'ean13';

export function BarcodeGenerator() {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const [text, setText] = React.useState('Hello World 123');
    const [barcodeType, setBarcodeType] = React.useState<BarcodeType>('code128');
    const [barWidth, setBarWidth] = React.useState(2);
    const [height, setHeight] = React.useState(100);
    const [showLabel, setShowLabel] = React.useState(true);
    const [bgColor, setBgColor] = React.useState('#ffffff');
    const [barColor, setBarColor] = React.useState('#000000');
    const [error, setError] = React.useState('');

    const generateBarcode = React.useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        setError('');
        let bars: boolean[] = [];
        let displayText = text;

        if (barcodeType === 'code128') {
            bars = encodeCode128(text);
            if (bars.length === 0) {
                setError('Invalid characters for Code 128. Use ASCII 32-126.');
                return;
            }
        } else if (barcodeType === 'ean13') {
            const cleaned = text.replace(/\D/g, '');
            if (cleaned.length < 12 || cleaned.length > 13) {
                setError('EAN-13 requires exactly 12 or 13 digits.');
                return;
            }
            const full = cleaned.length === 12 ? calculateEAN13Checksum(cleaned) : cleaned;
            displayText = full;
            bars = encodeEAN13(full);
            if (bars.length === 0) {
                setError('Failed to encode EAN-13.');
                return;
            }
        }

        const totalWidth = bars.length * barWidth;
        const labelHeight = showLabel ? 28 : 0;
        const padding = 20;
        canvas.width = totalWidth + padding * 2;
        canvas.height = height + labelHeight + padding * 2;

        // Background
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Bars
        ctx.fillStyle = barColor;
        for (let i = 0; i < bars.length; i++) {
            if (bars[i]) {
                ctx.fillRect(padding + i * barWidth, padding, barWidth, height);
            }
        }

        // Label
        if (showLabel) {
            ctx.fillStyle = barColor;
            ctx.font = `bold ${Math.max(14, barWidth * 6)}px "JetBrains Mono", monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(displayText, canvas.width / 2, padding + height + 6);
        }
    }, [text, barcodeType, barWidth, height, showLabel, bgColor, barColor]);

    React.useEffect(() => {
        generateBarcode();
    }, [generateBarcode]);

    const downloadBarcode = (format: 'png' | 'svg') => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        if (format === 'png') {
            const link = document.createElement('a');
            link.download = `barcode-${barcodeType}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } else {
            // SVG export
            const svgData = canvas.toDataURL('image/png');
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}">
                <image href="${svgData}" width="${canvas.width}" height="${canvas.height}"/>
            </svg>`;
            const blob = new Blob([svg], { type: 'image/svg+xml' });
            const link = document.createElement('a');
            link.download = `barcode-${barcodeType}.svg`;
            link.href = URL.createObjectURL(blob);
            link.click();
        }
    };

    const copyToClipboard = async () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        try {
            const blob = await new Promise<Blob>((resolve) =>
                canvas.toBlob((b) => resolve(b!), 'image/png')
            );
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        } catch {
            // Fallback
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    <Barcode className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Barcode Generator</h2>
                    <p className="text-sm text-slate-500">Generate professional barcodes from text or numbers</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Settings */}
                <div className="space-y-5">
                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Barcode Type</Label>
                        <div className="grid grid-cols-2 gap-2">
                            {(['code128', 'ean13'] as BarcodeType[]).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setBarcodeType(type)}
                                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${barcodeType === type
                                            ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-sm'
                                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    {type === 'code128' ? 'Code 128' : 'EAN-13'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                            {barcodeType === 'ean13' ? 'Enter 12-13 Digits' : 'Enter Text'}
                        </Label>
                        <Input
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder={barcodeType === 'ean13' ? '4006381333931' : 'Enter text to encode...'}
                            className="h-12"
                        />
                        {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Bar Width</Label>
                            <Input
                                type="number"
                                min={1}
                                max={5}
                                value={barWidth}
                                onChange={(e) => setBarWidth(Number(e.target.value))}
                            />
                        </div>
                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Height (px)</Label>
                            <Input
                                type="number"
                                min={40}
                                max={300}
                                value={height}
                                onChange={(e) => setHeight(Number(e.target.value))}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Bar Color</Label>
                            <div className="flex items-center gap-2">
                                <input type="color" value={barColor} onChange={(e) => setBarColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border border-slate-200" />
                                <Input value={barColor} onChange={(e) => setBarColor(e.target.value)} className="font-mono text-sm" />
                            </div>
                        </div>
                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Background</Label>
                            <div className="flex items-center gap-2">
                                <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border border-slate-200" />
                                <Input value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="font-mono text-sm" />
                            </div>
                        </div>
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={showLabel}
                            onChange={(e) => setShowLabel(e.target.checked)}
                            className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm font-medium text-slate-700">Show text label below barcode</span>
                    </label>
                </div>

                {/* Preview */}
                <div className="space-y-4">
                    <Label className="text-sm font-semibold text-slate-700 block">Preview</Label>
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex items-center justify-center min-h-[200px]">
                        <canvas ref={canvasRef} className="max-w-full" />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button variant="primary" onClick={() => downloadBarcode('png')} className="flex-1">
                            <Download className="h-4 w-4 mr-2" />
                            Download PNG
                        </Button>
                        <Button variant="outline" onClick={() => downloadBarcode('svg')}>
                            <Download className="h-4 w-4 mr-2" />
                            SVG
                        </Button>
                        <Button variant="outline" onClick={copyToClipboard}>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                        </Button>
                        <Button variant="ghost" onClick={() => { setText(''); setError(''); }}>
                            <RotateCcw className="h-4 w-4 mr-2" />
                            Reset
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
