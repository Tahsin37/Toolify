'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ColorContrastChecker() {
    const [foreground, setForeground] = React.useState('#000000');
    const [background, setBackground] = React.useState('#FFFFFF');

    const getLuminance = (r: number, g: number, b: number) => {
        const a = [r, g, b].map(v => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    };

    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
            ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16),
            }
            : null;
    };

    const calculateRatio = (fg: string, bg: string) => {
        const rgb1 = hexToRgb(fg);
        const rgb2 = hexToRgb(bg);

        if (!rgb1 || !rgb2) return 0;

        const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
        const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
        const brightest = Math.max(lum1, lum2);
        const darkest = Math.min(lum1, lum2);

        return (brightest + 0.05) / (darkest + 0.05);
    };

    const ratio = calculateRatio(foreground, background);
    const score = ratio.toFixed(2);

    const getStatus = (ratio: number, size: 'normal' | 'large') => {
        if (size === 'normal') {
            if (ratio >= 7) return 'AAA';
            if (ratio >= 4.5) return 'AA';
            return 'Fail';
        } else {
            if (ratio >= 4.5) return 'AAA';
            if (ratio >= 3) return 'AA';
            return 'Fail';
        }
    };

    const normalStatus = getStatus(ratio, 'normal');
    const largeStatus = getStatus(ratio, 'large');

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex gap-4 mb-6">
                        <div className="flex-1 space-y-2">
                            <Label>Foreground Color</Label>
                            <div className="flex gap-2">
                                <div
                                    className="w-10 h-10 rounded border border-slate-200 shadow-sm"
                                    style={{ backgroundColor: foreground }}
                                />
                                <Input
                                    value={foreground}
                                    onChange={(e) => setForeground(e.target.value)}
                                    maxLength={7}
                                    className="uppercase font-mono"
                                />
                            </div>
                            <input
                                type="color"
                                value={foreground}
                                onChange={(e) => setForeground(e.target.value)}
                                className="w-full h-8 cursor-pointer opacity-0 absolute pointer-events-none"
                            />
                            <div className="relative w-full h-2 mt-2 bg-gradient-to-r from-black to-white rounded-full overflow-hidden">
                                <input
                                    type="color"
                                    value={foreground}
                                    onChange={(e) => setForeground(e.target.value)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent to-transparent" />
                            </div>
                        </div>
                        <div className="flex-1 space-y-2">
                            <Label>Background Color</Label>
                            <div className="flex gap-2">
                                <div
                                    className="w-10 h-10 rounded border border-slate-200 shadow-sm"
                                    style={{ backgroundColor: background }}
                                />
                                <Input
                                    value={background}
                                    onChange={(e) => setBackground(e.target.value)}
                                    maxLength={7}
                                    className="uppercase font-mono"
                                />
                            </div>
                            <div className="relative w-full h-2 mt-2 bg-gradient-to-r from-black to-white rounded-full overflow-hidden">
                                <input
                                    type="color"
                                    value={background}
                                    onChange={(e) => setBackground(e.target.value)}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center items-center py-8">
                        <div className="text-center">
                            <div className="text-6xl font-black text-slate-900 mb-2">
                                {score}
                            </div>
                            <div className="text-slate-500 font-medium">Contrast Ratio</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className={cn(
                            "p-4 rounded-lg border text-center",
                            normalStatus === 'Fail' ? "bg-red-50 border-red-200 text-red-700" : "bg-emerald-50 border-emerald-200 text-emerald-700"
                        )}>
                            <div className="text-xs uppercase font-bold text-slate-500 mb-1">Normal Text</div>
                            <div className="font-bold text-2xl flex items-center justify-center gap-2">
                                {normalStatus === 'Fail' ? <X className="h-6 w-6" /> : <Check className="h-6 w-6" />}
                                {normalStatus}
                            </div>
                        </div>
                        <div className={cn(
                            "p-4 rounded-lg border text-center",
                            largeStatus === 'Fail' ? "bg-red-50 border-red-200 text-red-700" : "bg-emerald-50 border-emerald-200 text-emerald-700"
                        )}>
                            <div className="text-xs uppercase font-bold text-slate-500 mb-1">Large Text</div>
                            <div className="font-bold text-2xl flex items-center justify-center gap-2">
                                {largeStatus === 'Fail' ? <X className="h-6 w-6" /> : <Check className="h-6 w-6" />}
                                {largeStatus}
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className="p-8 border border-slate-200 flex flex-col justify-center items-center text-center transition-colors duration-200" style={{ backgroundColor: background }}>
                    <h2 className="text-2xl font-bold mb-4" style={{ color: foreground }}>
                        Preview Heading
                    </h2>
                    <p className="text-base max-w-sm" style={{ color: foreground }}>
                        This is how your normal text will look like on the background. Check if it is readable enough for users.
                    </p>
                    <div className="mt-8">
                        <button className="px-6 py-2 rounded-md font-medium" style={{ backgroundColor: foreground, color: background }}>
                            Button
                        </button>
                    </div>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-500">
                    <p>
                        <strong>WCAG AA:</strong> Requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.
                    </p>
                    <p>
                        <strong>WCAG AAA:</strong> Requires a contrast ratio of at least 7:1 for normal text and 4.5:1 for large text.
                    </p>
                </div>
            </div>
        </div>
    );
}
