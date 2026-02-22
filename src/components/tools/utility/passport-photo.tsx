'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, Download, Camera, ZoomIn, ZoomOut, Move } from 'lucide-react';

const PASSPORT_SIZES = [
    { id: 'us', name: 'US Passport (2×2")', width: 600, height: 600, label: '51×51mm' },
    { id: 'uk', name: 'UK Passport (35×45mm)', width: 413, height: 531, label: '35×45mm' },
    { id: 'eu', name: 'EU/Schengen (35×45mm)', width: 413, height: 531, label: '35×45mm' },
    { id: 'india', name: 'India Passport (2×2")', width: 600, height: 600, label: '51×51mm' },
    { id: 'bangladesh', name: 'Bangladesh (45×35mm)', width: 531, height: 413, label: '45×35mm' },
    { id: 'canada', name: 'Canada (50×70mm)', width: 591, height: 827, label: '50×70mm' },
    { id: 'australia', name: 'Australia (35×45mm)', width: 413, height: 531, label: '35×45mm' },
    { id: 'china', name: 'China (33×48mm)', width: 390, height: 567, label: '33×48mm' },
    { id: 'japan', name: 'Japan (35×45mm)', width: 413, height: 531, label: '35×45mm' },
    { id: 'custom', name: 'Custom Size', width: 600, height: 600, label: 'Custom' },
];

export function PassportPhoto() {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const previewCanvasRef = React.useRef<HTMLCanvasElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [image, setImage] = React.useState<HTMLImageElement | null>(null);
    const [selectedSize, setSelectedSize] = React.useState(PASSPORT_SIZES[0]);
    const [customWidth, setCustomWidth] = React.useState(600);
    const [customHeight, setCustomHeight] = React.useState(600);
    const [zoom, setZoom] = React.useState(1);
    const [offset, setOffset] = React.useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = React.useState(false);
    const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });
    const [bgColor, setBgColor] = React.useState('#ffffff');
    const [showGrid, setShowGrid] = React.useState(true);
    const [copies, setCopies] = React.useState(4);


    const targetWidth = selectedSize.id === 'custom' ? customWidth : selectedSize.width;
    const targetHeight = selectedSize.id === 'custom' ? customHeight : selectedSize.height;

    const loadImage = (file: File) => {
        const img = new Image();
        img.onload = () => {
            setImage(img);
            setZoom(1);
            setOffset({ x: 0, y: 0 });
        };
        img.src = URL.createObjectURL(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) loadImage(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) loadImage(file);
    };


    // Draw preview
    React.useEffect(() => {
        const canvas = previewCanvasRef.current;
        if (!canvas || !image) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const scale = Math.min(400 / targetWidth, 400 / targetHeight);
        canvas.width = targetWidth * scale;
        canvas.height = targetHeight * scale;

        // Background
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Image
        const imgScale = Math.max(canvas.width / image.width, canvas.height / image.height) * zoom;
        const drawWidth = image.width * imgScale;
        const drawHeight = image.height * imgScale;
        const x = (canvas.width - drawWidth) / 2 + offset.x * scale;
        const y = (canvas.height - drawHeight) / 2 + offset.y * scale;
        ctx.drawImage(image, x, y, drawWidth, drawHeight);

        // Grid overlay
        if (showGrid) {
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.3)';
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(0, canvas.height / 3);
            ctx.lineTo(canvas.width, canvas.height / 3);
            ctx.moveTo(0, (canvas.height * 2) / 3);
            ctx.lineTo(canvas.width, (canvas.height * 2) / 3);
            ctx.moveTo(canvas.width / 3, 0);
            ctx.lineTo(canvas.width / 3, canvas.height);
            ctx.moveTo((canvas.width * 2) / 3, 0);
            ctx.lineTo((canvas.width * 2) / 3, canvas.height);
            ctx.stroke();
            ctx.setLineDash([]);

            // Face guide
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.5)';
            ctx.lineWidth = 1;
            const cx = canvas.width / 2;
            const headY = canvas.height * 0.32;
            const headRadius = Math.min(canvas.width, canvas.height) * 0.22;
            ctx.beginPath();
            ctx.ellipse(cx, headY, headRadius * 0.7, headRadius, 0, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Border
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 2;
        ctx.strokeRect(0, 0, canvas.width, canvas.height);
    }, [image, zoom, offset, bgColor, showGrid, targetWidth, targetHeight]);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    };

    const handleMouseUp = () => setIsDragging(false);

    const downloadSingle = () => {
        if (!image) return;
        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d')!;

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, targetWidth, targetHeight);

        const imgScale = Math.max(targetWidth / image.width, targetHeight / image.height) * zoom;
        const drawWidth = image.width * imgScale;
        const drawHeight = image.height * imgScale;
        const x = (targetWidth - drawWidth) / 2 + offset.x;
        const y = (targetHeight - drawHeight) / 2 + offset.y;
        ctx.drawImage(image, x, y, drawWidth, drawHeight);

        const link = document.createElement('a');
        link.download = `passport-photo-${selectedSize.id}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.95);
        link.click();
    };

    const downloadSheet = () => {
        if (!image) return;
        const gap = 20;
        const cols = Math.ceil(Math.sqrt(copies));
        const rows = Math.ceil(copies / cols);
        const sheetWidth = cols * targetWidth + (cols + 1) * gap;
        const sheetHeight = rows * targetHeight + (rows + 1) * gap;

        const canvas = document.createElement('canvas');
        canvas.width = sheetWidth;
        canvas.height = sheetHeight;
        const ctx = canvas.getContext('2d')!;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, sheetWidth, sheetHeight);

        const imgScale = Math.max(targetWidth / image.width, targetHeight / image.height) * zoom;
        const drawWidth = image.width * imgScale;
        const drawHeight = image.height * imgScale;

        let count = 0;
        for (let r = 0; r < rows && count < copies; r++) {
            for (let c = 0; c < cols && count < copies; c++) {
                const px = gap + c * (targetWidth + gap);
                const py = gap + r * (targetHeight + gap);

                ctx.fillStyle = bgColor;
                ctx.fillRect(px, py, targetWidth, targetHeight);

                ctx.save();
                ctx.beginPath();
                ctx.rect(px, py, targetWidth, targetHeight);
                ctx.clip();

                const x = px + (targetWidth - drawWidth) / 2 + offset.x;
                const y = py + (targetHeight - drawHeight) / 2 + offset.y;
                ctx.drawImage(image, x, y, drawWidth, drawHeight);
                ctx.restore();

                ctx.strokeStyle = '#e2e8f0';
                ctx.lineWidth = 1;
                ctx.strokeRect(px, py, targetWidth, targetHeight);

                count++;
            }
        }

        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 0.5;
        for (let r = 0; r <= rows; r++) {
            const y = gap / 2 + r * (targetHeight + gap);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(sheetWidth, y);
            ctx.stroke();
        }
        for (let c = 0; c <= cols; c++) {
            const x = gap / 2 + c * (targetWidth + gap);
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, sheetHeight);
            ctx.stroke();
        }

        const link = document.createElement('a');
        link.download = `passport-photo-sheet-${selectedSize.id}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.95);
        link.click();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                    <Camera className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Passport Size Photo Maker</h2>
                    <p className="text-sm text-slate-500">Crop photos to official passport dimensions for any country</p>
                </div>
            </div>

            {!image ? (
                <div
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    className="border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center hover:border-indigo-400 transition-colors cursor-pointer bg-slate-50/50"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 mb-4">
                        <Upload className="h-7 w-7 text-indigo-500" />
                    </div>
                    <p className="text-sm font-medium text-slate-700 mb-1">Upload your photo</p>
                    <p className="text-xs text-slate-400">A front-facing photo with good lighting works best</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Controls */}
                    <div className="space-y-5">
                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Passport Size</Label>
                            <select
                                value={selectedSize.id}
                                onChange={(e) => {
                                    const size = PASSPORT_SIZES.find((s) => s.id === e.target.value)!;
                                    setSelectedSize(size);
                                }}
                                className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm bg-white"
                            >
                                {PASSPORT_SIZES.map((size) => (
                                    <option key={size.id} value={size.id}>
                                        {size.name} ({size.label})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {selectedSize.id === 'custom' && (
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <Label className="text-xs text-slate-500 mb-1 block">Width (px)</Label>
                                    <input type="number" value={customWidth} onChange={(e) => setCustomWidth(Number(e.target.value))} className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm" />
                                </div>
                                <div>
                                    <Label className="text-xs text-slate-500 mb-1 block">Height (px)</Label>
                                    <input type="number" value={customHeight} onChange={(e) => setCustomHeight(Number(e.target.value))} className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm" />
                                </div>
                            </div>
                        )}

                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">
                                Zoom: {zoom.toFixed(2)}x
                            </Label>
                            <div className="flex items-center gap-3">
                                <ZoomOut className="h-4 w-4 text-slate-400" />
                                <input
                                    type="range"
                                    min={0.5}
                                    max={3}
                                    step={0.05}
                                    value={zoom}
                                    onChange={(e) => setZoom(Number(e.target.value))}
                                    className="flex-1"
                                />
                                <ZoomIn className="h-4 w-4 text-slate-400" />
                            </div>
                        </div>

                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Background</Label>
                            <div className="flex gap-2 flex-wrap">
                                {['#ffffff', '#e0f2ff', '#e8e8e8'].map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setBgColor(color)}
                                        className={`w-10 h-10 rounded-xl border-2 transition-all ${bgColor === color ? 'border-indigo-500 scale-110 shadow-md' : 'border-slate-200'}`}
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                                <input
                                    type="color"
                                    value={bgColor}
                                    onChange={(e) => setBgColor(e.target.value)}
                                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-200"
                                />
                            </div>
                        </div>



                        <div className="flex items-center gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} className="w-4 h-4 rounded border-slate-300 text-indigo-600" />
                                <span className="text-sm text-slate-700">Face guide overlay</span>
                            </label>
                        </div>

                        <div>
                            <Label className="text-sm font-semibold text-slate-700 mb-1.5 block">Print Sheet Copies</Label>
                            <select
                                value={copies}
                                onChange={(e) => setCopies(Number(e.target.value))}
                                className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm bg-white"
                            >
                                {[1, 2, 4, 6, 8, 9].map((n) => (
                                    <option key={n} value={n}>{n} {n === 1 ? 'copy' : 'copies'}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="primary" onClick={downloadSingle} className="flex-1">
                                <Download className="h-4 w-4 mr-2" />
                                Single Photo
                            </Button>
                            <Button variant="outline" onClick={downloadSheet} className="flex-1">
                                <Download className="h-4 w-4 mr-2" />
                                Print Sheet
                            </Button>
                        </div>

                        <Button
                            variant="ghost"
                            onClick={() => { setImage(null); fileInputRef.current?.click(); }}
                            className="w-full"
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Different Photo
                        </Button>
                    </div>

                    {/* Preview */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <Move className="h-4 w-4" />
                            <span>Drag to position your face</span>
                        </div>
                        <div
                            className="bg-slate-100 border border-slate-200 rounded-2xl p-6 flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                        >
                            <canvas ref={previewCanvasRef} className="max-w-full shadow-lg rounded" />
                        </div>
                        <p className="text-xs text-slate-400 text-center">
                            Output: {targetWidth}×{targetHeight}px ({selectedSize.label})
                        </p>
                    </div>
                </div>
            )}
            <canvas ref={canvasRef} className="hidden" />
        </div>
    );
}
