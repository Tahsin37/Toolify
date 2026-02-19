'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Download, Image as ImageIcon, RotateCcw, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FilterState {
    grayscale: number;
    sepia: number;
    blur: number;
    brightness: number;
    contrast: number;
    hueRotate: number;
    invert: number;
    saturate: number;
}

const DEFAULT_FILTERS: FilterState = {
    grayscale: 0,
    sepia: 0,
    blur: 0,
    brightness: 100,
    contrast: 100,
    hueRotate: 0,
    invert: 0,
    saturate: 100,
};

export function ImageFilters() {
    const [image, setImage] = React.useState<string | null>(null);
    const [filters, setFilters] = React.useState<FilterState>(DEFAULT_FILTERS);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                setImage(event.target.result as string);
                setFilters(DEFAULT_FILTERS);
            }
        };
        reader.readAsDataURL(file);
    };

    const applyFilters = () => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = image;

        img.onload = () => {
            // Reset canvas size to image size
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;

            // Construct filter string
            // Note: blur is px, hue-rotate is deg, others are % (except brightness/contrast/saturate which can be number or percentage, standard seems to be functions)
            // ctx.filter syntax: "blur(5px) grayscale(100%)"
            const filterString = `
                grayscale(${filters.grayscale}%) 
                sepia(${filters.sepia}%) 
                blur(${filters.blur}px) 
                brightness(${filters.brightness}%) 
                contrast(${filters.contrast}%) 
                hue-rotate(${filters.hueRotate}deg) 
                invert(${filters.invert}%) 
                saturate(${filters.saturate}%)
            `.replace(/\s+/g, ' ').trim();

            ctx.filter = filterString;
            ctx.drawImage(img, 0, 0);
        };
    };

    React.useEffect(() => {
        if (image) {
            applyFilters();
        }
    }, [image, filters]);

    const handleDownload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const link = document.createElement('a');
        link.download = 'filtered-image.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    const resetFilters = () => {
        setFilters(DEFAULT_FILTERS);
    };

    const updateFilter = (key: keyof FilterState, value: number) => {
        setFilters(prev => ({ ...prev, [key]: value }));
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
                                <Upload className="h-4 w-4 mr-2" /> Upload
                            </Button>
                            {image && (
                                <Button variant="default" size="sm" onClick={handleDownload}>
                                    <Download className="h-4 w-4 mr-2" /> Download
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden min-h-[400px] flex items-center justify-center">
                        {!image ? (
                            <div className="text-slate-400 flex flex-col items-center">
                                <ImageIcon className="h-12 w-12 mb-2 opacity-20" />
                                <p>Upload an image to start editing</p>
                            </div>
                        ) : (
                            <canvas ref={canvasRef} className="max-w-full max-h-[600px] object-contain" />
                        )}
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200 h-full overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                        <Label className="text-base">Filters</Label>
                        <Button variant="ghost" size="sm" onClick={resetFilters} disabled={!image}>
                            <RotateCcw className="h-3 w-3 mr-1" /> Reset
                        </Button>
                    </div>

                    <div className="space-y-6">
                        {/* Grayscale */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Grayscale</span>
                                <span className="text-slate-500">{filters.grayscale}%</span>
                            </div>
                            <Slider
                                value={[filters.grayscale]}
                                max={100}
                                step={1}
                                onValueChange={([v]) => updateFilter('grayscale', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Sepia */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Sepia</span>
                                <span className="text-slate-500">{filters.sepia}%</span>
                            </div>
                            <Slider
                                value={[filters.sepia]}
                                max={100}
                                step={1}
                                onValueChange={([v]) => updateFilter('sepia', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Blur */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Blur</span>
                                <span className="text-slate-500">{filters.blur}px</span>
                            </div>
                            <Slider
                                value={[filters.blur]}
                                max={20}
                                step={0.5}
                                onValueChange={([v]) => updateFilter('blur', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Brightness */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Brightness</span>
                                <span className="text-slate-500">{filters.brightness}%</span>
                            </div>
                            <Slider
                                value={[filters.brightness]}
                                max={200}
                                step={1}
                                onValueChange={([v]) => updateFilter('brightness', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Contrast */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Contrast</span>
                                <span className="text-slate-500">{filters.contrast}%</span>
                            </div>
                            <Slider
                                value={[filters.contrast]}
                                max={200}
                                step={1}
                                onValueChange={([v]) => updateFilter('contrast', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Saturate */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Saturation</span>
                                <span className="text-slate-500">{filters.saturate}%</span>
                            </div>
                            <Slider
                                value={[filters.saturate]}
                                max={200}
                                step={1}
                                onValueChange={([v]) => updateFilter('saturate', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Hue Rotate */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Hue Rotate</span>
                                <span className="text-slate-500">{filters.hueRotate}deg</span>
                            </div>
                            <Slider
                                value={[filters.hueRotate]}
                                max={360}
                                step={1}
                                onValueChange={([v]) => updateFilter('hueRotate', v)}
                                disabled={!image}
                            />
                        </div>

                        {/* Invert */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                                <span>Invert</span>
                                <span className="text-slate-500">{filters.invert}%</span>
                            </div>
                            <Slider
                                value={[filters.invert]}
                                max={100}
                                step={1}
                                onValueChange={([v]) => updateFilter('invert', v)}
                                disabled={!image}
                            />
                        </div>

                    </div>
                </Card>
            </div>
        </div>
    );
}
