'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Upload, X, Copy, Pipette, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming cn utility exists

export function ImageColorPicker() {
    const [image, setImage] = React.useState<string | null>(null);
    const [color, setColor] = React.useState<string>('#FFFFFF');
    const [rgb, setRgb] = React.useState<string>('rgb(255, 255, 255)');
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader(); // Define reader here
        reader.onload = (event) => {
            if (event.target?.result) {
                setImage(event.target.result as string);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleImageLoad = (img: HTMLImageElement) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas dimensions to match image natural dimensions
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        ctx.drawImage(img, 0, 0);
    };

    const pickColor = (e: React.MouseEvent<HTMLDivElement>) => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container || !image) return;

        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate actual coordinates on the canvas
        // We need to account for the object-fit: contain scaling if we displayed the image directly
        // But here we will display the canvas scaled with CSS.

        // Let's get the scale factor
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        const canvasX = Math.floor(x * scaleX);
        const canvasY = Math.floor(y * scaleY);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Get pixel data
        const pixel = ctx.getImageData(canvasX, canvasY, 1, 1).data;
        const r = pixel[0];
        const g = pixel[1];
        const b = pixel[2];

        const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
        const rgbVal = `rgb(${r}, ${g}, ${b})`;

        setColor(hex);
        setRgb(rgbVal);
        setPosition({ x, y });
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <Label className="flex items-center gap-2">
                            <Pipette className="h-4 w-4" /> Pick a Color
                        </Label>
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
                                <Button variant="ghost" size="sm" onClick={() => setImage(null)}>
                                    <X className="h-4 w-4" /> Clear
                                </Button>
                            )}
                        </div>
                    </div>

                    <div
                        ref={containerRef}
                        className={cn(
                            "relative w-full h-[400px] border border-dashed border-slate-300 rounded-lg bg-slate-50 overflow-hidden cursor-crosshair flex items-center justify-center",
                            !image && "cursor-default"
                        )}
                        onClick={pickColor}
                        onMouseMove={(e) => { if (e.buttons === 1) pickColor(e); }}
                    >
                        {!image ? (
                            <div className="text-slate-400 flex flex-col items-center">
                                <ImageIcon className="h-12 w-12 mb-2 opacity-20" />
                                <p>Upload an image to pick colors</p>
                            </div>
                        ) : (
                            <>
                                {/* Hidden canvas for data extraction */}
                                <canvas ref={canvasRef} className="hidden" />
                                {/* Visible image for interaction - we use a standard img for display to handle sizing easily, 
                                    but we need to ensure the click coordinates map correctly. 
                                    actually, using the canvas for display is tricky with responsiveness.
                                    Better approach: Draw image on canvas, allow canvas to scale with CSS 'width: 100%; height: 100%; object-fit: contain'.
                                    However, getting context from scaled canvas coordinates is standard.
                                */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={image}
                                    alt="Target"
                                    className="w-full h-full object-contain"
                                    onLoad={(e) => handleImageLoad(e.currentTarget)}
                                    // Pointer events passed through to container
                                    style={{ pointerEvents: 'none' }}
                                />

                                {/* Magnifier / Cursor Indicator could go here */}
                                <div
                                    className="absolute w-4 h-4 rounded-full border-2 border-white shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                                    style={{
                                        left: position.x,
                                        top: position.y,
                                        backgroundColor: color,
                                        display: image ? 'block' : 'none'
                                    }}
                                />
                            </>
                        )}
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <Label className="mb-4 block">Selected Color</Label>
                    <div
                        className="w-full h-24 rounded-lg shadow-inner border border-slate-200 mb-6 transition-colors"
                        style={{ backgroundColor: color }}
                    />

                    <div className="space-y-4">
                        <div>
                            <Label className="text-xs text-slate-500 uppercase mb-1 block">HEX</Label>
                            <div className="flex gap-2">
                                <Input value={color} readOnly className="font-mono" />
                                <Button size="icon" variant="outline" onClick={() => copyToClipboard(color)}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div>
                            <Label className="text-xs text-slate-500 uppercase mb-1 block">RGB</Label>
                            <div className="flex gap-2">
                                <Input value={rgb} readOnly className="font-mono" />
                                <Button size="icon" variant="outline" onClick={() => copyToClipboard(rgb)}>
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
