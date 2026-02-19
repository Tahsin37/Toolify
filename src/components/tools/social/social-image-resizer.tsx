'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Image as ImageIcon, Upload } from 'lucide-react';

const SIZE_PRESETS = {
    'ig-post-square': { label: 'Instagram Post (Square)', width: 1080, height: 1080 },
    'ig-post-portrait': { label: 'Instagram Post (Portrait)', width: 1080, height: 1350 },
    'ig-story': { label: 'Instagram Story', width: 1080, height: 1920 },
    'fb-post': { label: 'Facebook Post', width: 1200, height: 630 },
    'twitter-post': { label: 'Twitter/X Post', width: 1200, height: 675 },
    'twitter-header': { label: 'Twitter/X Header', width: 1500, height: 500 },
    'linkedin-post': { label: 'LinkedIn Post', width: 1200, height: 627 },
    'youtube-thumb': { label: 'YouTube Thumbnail', width: 1280, height: 720 },
};

type PresetKey = keyof typeof SIZE_PRESETS;

export function SocialImageResizer() {
    const [image, setImage] = React.useState<string | null>(null);
    const [originalDimensions, setOriginalDimensions] = React.useState({ width: 0, height: 0 });
    const [preset, setPreset] = React.useState<PresetKey>('ig-post-square');
    const [fit, setFit] = React.useState<'contain' | 'cover'>('cover');
    const [backgroundColor, setBackgroundColor] = React.useState('#FFFFFF');
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                const img = new Image();
                img.onload = () => {
                    setOriginalDimensions({ width: img.naturalWidth, height: img.naturalHeight });
                    setImage(event.target?.result as string);
                };
                img.src = event.target?.result as string;
            }
        };
        reader.readAsDataURL(file);
    };

    const drawPreview = React.useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const target = SIZE_PRESETS[preset];
        canvas.width = target.width;
        canvas.height = target.height;

        // Fill background
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const img = new Image();
        img.src = image;

        img.onload = () => {
            const scale = fit === 'cover'
                ? Math.max(target.width / img.naturalWidth, target.height / img.naturalHeight)
                : Math.min(target.width / img.naturalWidth, target.height / img.naturalHeight);

            const w = img.naturalWidth * scale;
            const h = img.naturalHeight * scale;
            const x = (target.width - w) / 2;
            const y = (target.height - h) / 2;

            ctx.drawImage(img, x, y, w, h);
        };
    }, [image, preset, fit, backgroundColor]);

    React.useEffect(() => {
        if (image) {
            drawPreview();
        }
    }, [image, preset, fit, backgroundColor, drawPreview]);

    const handleDownload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const link = document.createElement('a');
        link.download = `resized-${preset}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Image Preview</Label>
                        <div className="flex gap-2">
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                                <Upload className="h-4 w-4 mr-2" /> Upload Image
                            </Button>
                            {image && (
                                <Button variant="default" size="sm" onClick={handleDownload}>
                                    <Download className="h-4 w-4 mr-2" /> Download Resized
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden min-h-[400px] flex items-center justify-center p-4">
                        {!image ? (
                            <div className="text-slate-400 flex flex-col items-center">
                                <ImageIcon className="h-12 w-12 mb-2 opacity-20" />
                                <p>Upload an image to resize</p>
                            </div>
                        ) : (
                            <div className="relative shadow-lg border border-slate-200 bg-white" style={{ maxWidth: '100%', maxHeight: '600px', aspectRatio: `${SIZE_PRESETS[preset].width}/${SIZE_PRESETS[preset].height}` }}>
                                <canvas ref={canvasRef} className="w-full h-full object-contain" />
                            </div>
                        )}
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Platform & Size</Label>
                            <Select value={preset} onValueChange={(v) => setPreset(v as PresetKey)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(SIZE_PRESETS).map(([key, value]) => (
                                        <SelectItem key={key} value={key}>
                                            {value.label} ({value.width}x{value.height})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Fit Mode</Label>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    variant={fit === 'cover' ? 'default' : 'outline'}
                                    onClick={() => setFit('cover')}
                                    className="w-full"
                                >
                                    Cover (Crop)
                                </Button>
                                <Button
                                    variant={fit === 'contain' ? 'default' : 'outline'}
                                    onClick={() => setFit('contain')}
                                    className="w-full"
                                >
                                    Contain (Fit)
                                </Button>
                            </div>
                        </div>

                        {fit === 'contain' && (
                            <div className="space-y-2">
                                <Label>Background Color</Label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        value={backgroundColor}
                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                        className="h-9 w-12 p-1 rounded border border-input cursor-pointer"
                                    />
                                    <input
                                        value={backgroundColor}
                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors uppercase"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-500">
                            <div>Original: {originalDimensions.width} x {originalDimensions.height}</div>
                            <div>Target: {SIZE_PRESETS[preset].width} x {SIZE_PRESETS[preset].height}</div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
