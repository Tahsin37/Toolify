'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Download, Image as ImageIcon, Upload } from 'lucide-react';

// Simplified palette of emojis with approximate dominant colors
// In a full implementation, we would analyze these dynamically or have a huge map.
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
    // Add more variations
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
    const [resolution, setResolution] = React.useState(1); // Not really used if we strictly grid by width

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
                        result += '⬜'; // Transparent treated as white/empty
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

    const copyToClipboard = () => {
        if (!emojiArt) return;
        navigator.clipboard.writeText(emojiArt);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Emoji Art Preview</Label>
                        <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={!emojiArt}>
                            <Copy className="h-4 w-4 mr-2" /> Copy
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
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={handleUpload}
                            />
                            <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                                <Upload className="h-4 w-4 mr-2" /> Upload Image
                            </Button>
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
