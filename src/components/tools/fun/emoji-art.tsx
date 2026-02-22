'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Copy, Upload, Image as ImageIcon } from 'lucide-react';

const EMOJI_PALETTE = [
    { char: '🔴', r: 255, g: 0, b: 0 },
    { char: '🟠', r: 255, g: 165, b: 0 },
    { char: '🟡', r: 255, g: 255, b: 0 },
    { char: '🟢', r: 0, g: 128, b: 0 },
    { char: '🔵', r: 0, g: 0, b: 255 },
    { char: '🟣', r: 128, g: 0, b: 128 },
    { char: '🟤', r: 165, g: 42, b: 42 },
    { char: '⚫', r: 0, g: 0, b: 0 },
    { char: '⚪', r: 255, g: 255, b: 255 },
    { char: '⬛', r: 50, g: 50, b: 50 },
    { char: '⬜', r: 230, g: 230, b: 230 },
    { char: '🍎', r: 200, g: 50, b: 50 },
    { char: '🍊', r: 255, g: 150, b: 0 },
    { char: '🍋', r: 240, g: 240, b: 50 },
    { char: '🥝', r: 100, g: 180, b: 50 },
    { char: '🫐', r: 50, g: 50, b: 200 },
    { char: '🍇', r: 100, g: 50, b: 150 },
    { char: '🥥', r: 240, g: 240, b: 240 },
    { char: '🌑', r: 30, g: 30, b: 35 },
];

export function EmojiArtGenerator() {
    const [image, setImage] = React.useState<string | null>(null);
    const [emojiArt, setEmojiArt] = React.useState('');
    const [width, setWidth] = React.useState(30);
    const [isDragOver, setIsDragOver] = React.useState(false);
    const [copied, setCopied] = React.useState(false);

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);

    const processFile = (file: File) => {
        if (!file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                setImage(event.target.result as string);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) processFile(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) processFile(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const findBestEmoji = (r: number, g: number, b: number) => {
        let bestEmoji = EMOJI_PALETTE[0];
        let minDist = Infinity;

        for (const emoji of EMOJI_PALETTE) {
            const dr = r - emoji.r;
            const dg = g - emoji.g;
            const db = b - emoji.b;
            const dist = dr * dr + dg * dg + db * db;

            if (dist < minDist) {
                minDist = dist;
                bestEmoji = emoji;
            }
        }
        return bestEmoji.char;
    };

    const generateEmojiArt = React.useCallback(() => {
        if (!image) return;

        const img = new Image();
        img.src = image;
        img.onload = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const aspectRatio = img.height / img.width;
            const height = Math.floor(width * aspectRatio);

            canvas.width = width;
            canvas.height = height;

            ctx.drawImage(img, 0, 0, width, height);

            const imageData = ctx.getImageData(0, 0, width, height);
            const data = imageData.data;
            let result = '';

            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const offset = (y * width + x) * 4;
                    const r = data[offset];
                    const g = data[offset + 1];
                    const b = data[offset + 2];
                    const a = data[offset + 3];

                    if (a < 10) {
                        result += '⬜';
                    } else {
                        result += findBestEmoji(r, g, b);
                    }
                }
                result += '\n';
            }
            setEmojiArt(result);
        };
    }, [image, width]);

    React.useEffect(() => {
        generateEmojiArt();
    }, [generateEmojiArt]);

    const copyToClipboard = async () => {
        if (!emojiArt) return;
        await navigator.clipboard.writeText(emojiArt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Emoji Art Preview</Label>
                        <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!emojiArt}>
                            <Copy className="h-4 w-4 mr-2" />
                            {copied ? 'Copied!' : 'Copy'}
                        </Button>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-auto max-h-[600px] flex items-center justify-center p-4">
                        {!emojiArt ? (
                            <div className="text-slate-400 flex flex-col items-center">
                                <ImageIcon className="h-12 w-12 mb-2 opacity-20" />
                                <p>Upload an image to generate Emoji Art</p>
                            </div>
                        ) : (
                            <pre className="text-xs leading-none whitespace-pre tracking-widest" style={{ lineHeight: '1em' }}>
                                {emojiArt}
                            </pre>
                        )}
                    </div>
                    <canvas ref={canvasRef} className="hidden" />
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-6">
                        {/* Drop zone + upload button */}
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={handleUpload}
                            />
                            <div
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onClick={() => fileInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${isDragOver
                                        ? 'border-indigo-500 bg-indigo-50 scale-[1.02]'
                                        : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50'
                                    }`}
                            >
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 mb-3">
                                    <Upload className="h-5 w-5 text-indigo-500" />
                                </div>
                                <p className="text-sm font-medium text-slate-700 mb-1">
                                    {isDragOver ? 'Drop image here!' : 'Drop image or click to upload'}
                                </p>
                                <p className="text-xs text-slate-400">JPG, PNG, WebP, GIF</p>
                            </div>

                            {image && (
                                <div className="mt-3 flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-200">
                                    <img src={image} alt="Preview" className="w-12 h-12 object-cover rounded-lg" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-medium text-slate-700 truncate">Image loaded</p>
                                        <p className="text-xs text-slate-400">Ready to convert</p>
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setImage(null);
                                            setEmojiArt('');
                                        }}
                                        className="text-xs text-red-400 hover:text-red-600 px-2 py-1"
                                    >
                                        Remove
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label>Width (Emojis)</Label>
                                    <span className="text-xs text-slate-500">{width}</span>
                                </div>
                                <Slider
                                    value={[width]}
                                    min={10}
                                    max={50}
                                    step={1}
                                    onValueChange={(v) => setWidth(v[0])}
                                />
                                <p className="text-xs text-slate-400">Higher width = more emojis = larger output</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
