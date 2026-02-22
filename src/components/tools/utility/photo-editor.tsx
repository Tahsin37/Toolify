'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Upload, Download, RotateCw, FlipHorizontal, FlipVertical,
    Crop, Sun, Contrast, Droplets, Undo2, Redo2, ImageIcon
} from 'lucide-react';

interface EditState {
    brightness: number;
    contrast: number;
    saturation: number;
    blur: number;
    sharpen: number;
    rotation: number;
    flipH: boolean;
    flipV: boolean;
    filter: string;
    cropMode: boolean;
}

const DEFAULT_STATE: EditState = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sharpen: 0,
    rotation: 0,
    flipH: false,
    flipV: false,
    filter: 'none',
    cropMode: false,
};

const FILTERS = [
    { id: 'none', name: 'Original', css: '' },
    { id: 'grayscale', name: 'Grayscale', css: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', css: 'sepia(80%)' },
    { id: 'vintage', name: 'Vintage', css: 'sepia(40%) contrast(90%) brightness(90%)' },
    { id: 'warm', name: 'Warm', css: 'sepia(20%) saturate(120%) brightness(105%)' },
    { id: 'cool', name: 'Cool', css: 'hue-rotate(180deg) saturate(80%)' },
    { id: 'dramatic', name: 'Dramatic', css: 'contrast(130%) brightness(90%) saturate(110%)' },
    { id: 'fade', name: 'Fade', css: 'contrast(80%) brightness(110%) saturate(80%)' },
    { id: 'vivid', name: 'Vivid', css: 'saturate(160%) contrast(110%)' },
    { id: 'noir', name: 'Noir', css: 'grayscale(100%) contrast(130%) brightness(90%)' },
];

export function PhotoEditor() {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [image, setImage] = React.useState<HTMLImageElement | null>(null);
    const [editState, setEditState] = React.useState<EditState>({ ...DEFAULT_STATE });
    const [history, setHistory] = React.useState<EditState[]>([{ ...DEFAULT_STATE }]);
    const [historyIndex, setHistoryIndex] = React.useState(0);
    const [exportFormat, setExportFormat] = React.useState<'png' | 'jpeg' | 'webp'>('png');
    const [exportQuality, setExportQuality] = React.useState(92);

    // Crop state
    const [cropStart, setCropStart] = React.useState<{ x: number; y: number } | null>(null);
    const [cropEnd, setCropEnd] = React.useState<{ x: number; y: number } | null>(null);
    const [isCropping, setIsCropping] = React.useState(false);

    const pushHistory = (newState: EditState) => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(newState);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
        setEditState(newState);
    };

    const undo = () => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setEditState(history[newIndex]);
        }
    };

    const redo = () => {
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setEditState(history[newIndex]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const img = new Image();
        img.onload = () => {
            setImage(img);
            const reset = { ...DEFAULT_STATE };
            setEditState(reset);
            setHistory([reset]);
            setHistoryIndex(0);
        };
        img.src = URL.createObjectURL(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const img = new Image();
            img.onload = () => {
                setImage(img);
                const reset = { ...DEFAULT_STATE };
                setEditState(reset);
                setHistory([reset]);
                setHistoryIndex(0);
            };
            img.src = URL.createObjectURL(file);
        }
    };

    // Render canvas
    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const isRotated = editState.rotation % 180 !== 0;
        const w = isRotated ? image.height : image.width;
        const h = isRotated ? image.width : image.height;

        // Scale for preview
        const maxSize = 700;
        const scale = Math.min(maxSize / w, maxSize / h, 1);
        canvas.width = w * scale;
        canvas.height = h * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();

        // Center and rotate
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((editState.rotation * Math.PI) / 180);
        if (editState.flipH) ctx.scale(-1, 1);
        if (editState.flipV) ctx.scale(1, -1);

        // CSS-like filters
        const filters: string[] = [];
        filters.push(`brightness(${editState.brightness}%)`);
        filters.push(`contrast(${editState.contrast}%)`);
        filters.push(`saturate(${editState.saturation}%)`);
        if (editState.blur > 0) filters.push(`blur(${editState.blur}px)`);

        const selectedFilter = FILTERS.find((f) => f.id === editState.filter);
        if (selectedFilter && selectedFilter.css) {
            filters.push(selectedFilter.css);
        }

        ctx.filter = filters.join(' ');
        ctx.drawImage(image, -image.width * scale / 2, -image.height * scale / 2, image.width * scale, image.height * scale);
        ctx.restore();

        // Crop overlay
        if (editState.cropMode && cropStart && cropEnd) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const x = Math.min(cropStart.x, cropEnd.x);
            const y = Math.min(cropStart.y, cropEnd.y);
            const cw = Math.abs(cropEnd.x - cropStart.x);
            const ch = Math.abs(cropEnd.y - cropStart.y);

            ctx.clearRect(x, y, cw, ch);
            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate((editState.rotation * Math.PI) / 180);
            if (editState.flipH) ctx.scale(-1, 1);
            if (editState.flipV) ctx.scale(1, -1);
            ctx.filter = filters.join(' ');

            ctx.beginPath();
            // Transform crop rect back
            ctx.rect(
                x - canvas.width / 2,
                y - canvas.height / 2,
                cw, ch
            );
            ctx.clip();
            ctx.drawImage(image, -image.width * scale / 2, -image.height * scale / 2, image.width * scale, image.height * scale);
            ctx.restore();

            ctx.strokeStyle = '#6366f1';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 4]);
            ctx.strokeRect(x, y, cw, ch);
        }
    }, [image, editState, cropStart, cropEnd]);

    const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!editState.cropMode) return;
        const rect = canvasRef.current!.getBoundingClientRect();
        const scaleX = canvasRef.current!.width / rect.width;
        const scaleY = canvasRef.current!.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        setCropStart({ x, y });
        setCropEnd({ x, y });
        setIsCropping(true);
    };

    const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isCropping || !editState.cropMode) return;
        const rect = canvasRef.current!.getBoundingClientRect();
        const scaleX = canvasRef.current!.width / rect.width;
        const scaleY = canvasRef.current!.height / rect.height;
        setCropEnd({
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY,
        });
    };

    const handleCanvasMouseUp = () => {
        setIsCropping(false);
    };

    const applyCrop = () => {
        if (!image || !cropStart || !cropEnd || !canvasRef.current) return;
        const canvas = canvasRef.current;

        const x = Math.min(cropStart.x, cropEnd.x);
        const y = Math.min(cropStart.y, cropEnd.y);
        const cw = Math.abs(cropEnd.x - cropStart.x);
        const ch = Math.abs(cropEnd.y - cropStart.y);

        if (cw < 10 || ch < 10) return;

        // Create a temp canvas with the current render
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d')!;

        // Redraw without crop overlay
        const isRotated = editState.rotation % 180 !== 0;
        const scale = Math.min(700 / (isRotated ? image.height : image.width), 700 / (isRotated ? image.width : image.height), 1);

        tempCtx.translate(tempCanvas.width / 2, tempCanvas.height / 2);
        tempCtx.rotate((editState.rotation * Math.PI) / 180);
        if (editState.flipH) tempCtx.scale(-1, 1);
        if (editState.flipV) tempCtx.scale(1, -1);

        const filters: string[] = [];
        filters.push(`brightness(${editState.brightness}%)`);
        filters.push(`contrast(${editState.contrast}%)`);
        filters.push(`saturate(${editState.saturation}%)`);
        if (editState.blur > 0) filters.push(`blur(${editState.blur}px)`);
        const selectedFilter = FILTERS.find((f) => f.id === editState.filter);
        if (selectedFilter?.css) filters.push(selectedFilter.css);
        tempCtx.filter = filters.join(' ');
        tempCtx.drawImage(image, -image.width * scale / 2, -image.height * scale / 2, image.width * scale, image.height * scale);

        // Extract cropped region
        const cropCanvas = document.createElement('canvas');
        cropCanvas.width = cw;
        cropCanvas.height = ch;
        const cropCtx = cropCanvas.getContext('2d')!;
        cropCtx.drawImage(tempCanvas, x, y, cw, ch, 0, 0, cw, ch);

        const newImg = new Image();
        newImg.onload = () => {
            setImage(newImg);
            const newState = { ...DEFAULT_STATE };
            pushHistory(newState);
            setCropStart(null);
            setCropEnd(null);
        };
        newImg.src = cropCanvas.toDataURL('image/png');
    };

    const updateEdit = (key: keyof EditState, value: number | boolean | string) => {
        const newState = { ...editState, [key]: value };
        pushHistory(newState);
    };

    const rotate90 = () => {
        const newRotation = (editState.rotation + 90) % 360;
        updateEdit('rotation', newRotation);
    };

    const downloadImage = () => {
        if (!image || !canvasRef.current) return;

        // Render at full resolution
        const canvas = document.createElement('canvas');
        const isRotated = editState.rotation % 180 !== 0;
        canvas.width = isRotated ? image.height : image.width;
        canvas.height = isRotated ? image.width : image.height;
        const ctx = canvas.getContext('2d')!;

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((editState.rotation * Math.PI) / 180);
        if (editState.flipH) ctx.scale(-1, 1);
        if (editState.flipV) ctx.scale(1, -1);

        const filters: string[] = [];
        filters.push(`brightness(${editState.brightness}%)`);
        filters.push(`contrast(${editState.contrast}%)`);
        filters.push(`saturate(${editState.saturation}%)`);
        if (editState.blur > 0) filters.push(`blur(${editState.blur}px)`);
        const selectedFilter = FILTERS.find((f) => f.id === editState.filter);
        if (selectedFilter?.css) filters.push(selectedFilter.css);
        ctx.filter = filters.join(' ');

        ctx.drawImage(image, -image.width / 2, -image.height / 2);

        const link = document.createElement('a');
        link.download = `edited-photo.${exportFormat}`;
        link.href = canvas.toDataURL(`image/${exportFormat}`, exportQuality / 100);
        link.click();
    };

    const sliders = [
        { key: 'brightness' as const, label: 'Brightness', icon: Sun, min: 0, max: 200, unit: '%' },
        { key: 'contrast' as const, label: 'Contrast', icon: Contrast, min: 0, max: 200, unit: '%' },
        { key: 'saturation' as const, label: 'Saturation', icon: Droplets, min: 0, max: 200, unit: '%' },
        { key: 'blur' as const, label: 'Blur', icon: ImageIcon, min: 0, max: 20, unit: 'px' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white">
                    <ImageIcon className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Photo Editor</h2>
                    <p className="text-sm text-slate-500">Crop, rotate, adjust, and apply filters — all in your browser</p>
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
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-50 mb-4">
                        <Upload className="h-7 w-7 text-violet-500" />
                    </div>
                    <p className="text-sm font-medium text-slate-700 mb-1">Upload an image to edit</p>
                    <p className="text-xs text-slate-400">JPG, PNG, WebP supported</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Canvas */}
                    <div className="lg:col-span-2 space-y-3">
                        {/* Toolbar */}
                        <div className="flex flex-wrap gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                            <Button variant={editState.cropMode ? 'primary' : 'outline'} size="sm" onClick={() => updateEdit('cropMode', !editState.cropMode)}>
                                <Crop className="h-4 w-4 mr-1.5" /> Crop
                            </Button>
                            {editState.cropMode && cropStart && cropEnd && (
                                <Button variant="primary" size="sm" onClick={applyCrop}>
                                    Apply Crop
                                </Button>
                            )}
                            <Button variant="outline" size="sm" onClick={rotate90}>
                                <RotateCw className="h-4 w-4 mr-1.5" /> Rotate
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => updateEdit('flipH', !editState.flipH)}>
                                <FlipHorizontal className="h-4 w-4 mr-1.5" /> Flip H
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => updateEdit('flipV', !editState.flipV)}>
                                <FlipVertical className="h-4 w-4 mr-1.5" /> Flip V
                            </Button>
                            <div className="flex-1" />
                            <Button variant="ghost" size="sm" onClick={undo} disabled={historyIndex === 0}>
                                <Undo2 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={redo} disabled={historyIndex === history.length - 1}>
                                <Redo2 className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 flex items-center justify-center min-h-[400px]">
                            <canvas
                                ref={canvasRef}
                                className={`max-w-full rounded shadow ${editState.cropMode ? 'cursor-crosshair' : ''}`}
                                onMouseDown={handleCanvasMouseDown}
                                onMouseMove={handleCanvasMouseMove}
                                onMouseUp={handleCanvasMouseUp}
                                onMouseLeave={handleCanvasMouseUp}
                            />
                        </div>
                    </div>

                    {/* Controls Panel */}
                    <div className="space-y-5">
                        {/* Adjustments */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Adjustments</h3>
                            {sliders.map(({ key, label, icon: Icon, min, max, unit }) => (
                                <div key={key}>
                                    <div className="flex items-center justify-between mb-1">
                                        <Label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                                            <Icon className="h-3.5 w-3.5" /> {label}
                                        </Label>
                                        <span className="text-xs font-mono text-slate-400">
                                            {editState[key]}{unit}
                                        </span>
                                    </div>
                                    <input
                                        type="range"
                                        min={min}
                                        max={max}
                                        value={editState[key] as number}
                                        onChange={(e) => updateEdit(key, Number(e.target.value))}
                                        className="w-full"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Filters */}
                        <div>
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Filters</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {FILTERS.map((filter) => (
                                    <button
                                        key={filter.id}
                                        onClick={() => updateEdit('filter', filter.id)}
                                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${editState.filter === filter.id
                                                ? 'bg-violet-50 border-violet-300 text-violet-700'
                                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                            }`}
                                    >
                                        {filter.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Export */}
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Export</h3>
                            <div className="flex gap-2">
                                {(['png', 'jpeg', 'webp'] as const).map((fmt) => (
                                    <button
                                        key={fmt}
                                        onClick={() => setExportFormat(fmt)}
                                        className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold uppercase transition-all border ${exportFormat === fmt
                                                ? 'bg-violet-50 border-violet-300 text-violet-700'
                                                : 'bg-white border-slate-200 text-slate-500'
                                            }`}
                                    >
                                        {fmt}
                                    </button>
                                ))}
                            </div>
                            {exportFormat !== 'png' && (
                                <div>
                                    <Label className="text-xs text-slate-500 mb-1 block">Quality: {exportQuality}%</Label>
                                    <input
                                        type="range"
                                        min={10}
                                        max={100}
                                        value={exportQuality}
                                        onChange={(e) => setExportQuality(Number(e.target.value))}
                                        className="w-full"
                                    />
                                </div>
                            )}
                            <Button variant="primary" onClick={downloadImage} className="w-full">
                                <Download className="h-4 w-4 mr-2" />
                                Download {exportFormat.toUpperCase()}
                            </Button>
                        </div>

                        <Button
                            variant="ghost"
                            onClick={() => { setImage(null); fileInputRef.current?.click(); }}
                            className="w-full"
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Different Image
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
