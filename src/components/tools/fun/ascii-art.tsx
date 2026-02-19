'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Download, Image as ImageIcon, RefreshCw, Upload } from 'lucide-react';

const DENSITY_SETS = {
    'standard': 'Ñ@#W$9876543210?!abc;:+=-,._ ',
    'simple': '@%#*+=-:. ',
    'blocks': '█▓▒░ ',
    'binary': '01 ',
    'detailed': '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\|()1{}[]?-_+~<>i!lI;:,"^`\'. '
};

export function AsciiArtGenerator() {
    const [image, setImage] = React.useState<string | null>(null);
    const [ascii, setAscii] = React.useState('');
    const [width, setWidth] = React.useState(100);
    const [contrast, setContrast] = React.useState(1);
    const [brightness, setBrightness] = React.useState(0);
    const [checkSet, setCheckSet] = React.useState<keyof typeof DENSITY_SETS>('standard');
    const [inverted, setInverted] = React.useState(false);
    const [color, setColor] = React.useState(false);

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                setImage(event.target.result as string);
            }
        };
        reader.readAsDataURL(file);
    };

    const convertToAscii = React.useCallback(() => {
        if (!image) return;

        const img = new Image();
        img.src = image;
        img.onload = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const aspectRatio = img.height / img.width;
            // Characters are roughly 2x taller than wide, so we scale height by 0.5 to maintain aspect ratio
            const height = Math.floor(width * aspectRatio * 0.5);

            canvas.width = width;
            canvas.height = height;

            ctx.filter = `contrast(${contrast}) brightness(${1 + brightness})`;
            ctx.drawImage(img, 0, 0, width, height);

            const imageData = ctx.getImageData(0, 0, width, height);
            const data = imageData.data;
            let result = '';

            const chars = DENSITY_SETS[checkSet];
            const charLen = chars.length;

            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const offset = (y * width + x) * 4;
                    const r = data[offset];
                    const g = data[offset + 1];
                    const b = data[offset + 2];
                    const a = data[offset + 3];

                    if (a === 0) {
                        result += ' ';
                        continue;
                    }

                    const avg = (r + g + b) / 3;
                    const charIndex = Math.floor((avg / 255) * (charLen - 1));
                    const char = chars[inverted ? charLen - 1 - charIndex : charIndex];

                    result += char;
                }
                result += '\n';
            }
            setAscii(result);
        };
    }, [image, width, contrast, brightness, checkSet, inverted]);

    React.useEffect(() => {
        convertToAscii();
    }, [convertToAscii]);

    const copyToClipboard = () => {
        if (!ascii) return;
        navigator.clipboard.writeText(ascii);
    };

    const downloadAscii = () => {
        if (!ascii) return;
        const blob = new Blob([ascii], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = 'ascii-art.txt';
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>ASCII Preview</Label>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!ascii}>
                                <Copy className="h-4 w-4 mr-2" /> Copy
                            </Button>
                            <Button variant="outline" size="sm" onClick={downloadAscii} disabled={!ascii}>
                                <Download className="h-4 w-4 mr-2" /> Download
                            </Button>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-md p-4 overflow-auto max-h-[600px] border border-slate-800">
                        {ascii ? (
                            <pre className="text-[8px] leading-[8px] font-mono text-green-500 whitespace-pre">
                                {ascii}
                            </pre>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                                <ImageIcon className="h-12 w-12 mb-2 opacity-20" />
                                <p>Upload an image to generate ASCII art</p>
                            </div>
                        )}
                    </div>
                    {/* Hidden canvas for processing */}
                    <canvas ref={canvasRef} className="hidden" />
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-6">
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageUpload}
                            />
                            <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                                <Upload className="h-4 w-4 mr-2" /> Upload Image
                            </Button>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Resolution (Width)</Label>
                                    <span className="text-xs text-slate-500">{width} chars</span>
                                </div>
                                <Slider
                                    value={[width]}
                                    min={20}
                                    max={300}
                                    step={5}
                                    onValueChange={(v) => setWidth(v[0])}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Character Set</Label>
                                <Select value={checkSet} onValueChange={(v: any) => setCheckSet(v)}>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="standard">Standard</SelectItem>
                                        <SelectItem value="detailed">Detailed</SelectItem>
                                        <SelectItem value="simple">Simple</SelectItem>
                                        <SelectItem value="blocks">Blocks</SelectItem>
                                        <SelectItem value="binary">Binary</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Contrast</Label>
                                    <span className="text-xs text-slate-500">{contrast.toFixed(1)}</span>
                                </div>
                                <Slider
                                    value={[contrast]}
                                    min={0.5}
                                    max={3}
                                    step={0.1}
                                    onValueChange={(v) => setContrast(v[0])}
                                />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Brightness</Label>
                                    <span className="text-xs text-slate-500">{brightness.toFixed(1)}</span>
                                </div>
                                <Slider
                                    value={[brightness]}
                                    min={-1}
                                    max={1}
                                    step={0.1}
                                    onValueChange={(v) => setBrightness(v[0])}
                                />
                            </div>

                            <Button
                                variant={inverted ? undefined : "outline"}
                                onClick={() => setInverted(!inverted)}
                                className="w-full"
                            >
                                Invert Colors
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
