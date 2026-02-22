'use client';

import * as React from 'react';
import { Label } from '@/components/ui/label';
import { ArrowLeftRight, Copy, Check } from 'lucide-react';

const UNIT_CATEGORIES: Record<string, { name: string; units: { id: string; name: string; factor: number; offset?: number }[] }> = {
    length: {
        name: 'Length',
        units: [
            { id: 'mm', name: 'Millimeters', factor: 0.001 },
            { id: 'cm', name: 'Centimeters', factor: 0.01 },
            { id: 'm', name: 'Meters', factor: 1 },
            { id: 'km', name: 'Kilometers', factor: 1000 },
            { id: 'in', name: 'Inches', factor: 0.0254 },
            { id: 'ft', name: 'Feet', factor: 0.3048 },
            { id: 'yd', name: 'Yards', factor: 0.9144 },
            { id: 'mi', name: 'Miles', factor: 1609.344 },
            { id: 'nm', name: 'Nautical Miles', factor: 1852 },
        ],
    },
    weight: {
        name: 'Weight',
        units: [
            { id: 'mg', name: 'Milligrams', factor: 0.000001 },
            { id: 'g', name: 'Grams', factor: 0.001 },
            { id: 'kg', name: 'Kilograms', factor: 1 },
            { id: 't', name: 'Metric Tons', factor: 1000 },
            { id: 'oz', name: 'Ounces', factor: 0.028349523 },
            { id: 'lb', name: 'Pounds', factor: 0.45359237 },
            { id: 'st', name: 'Stones', factor: 6.35029318 },
        ],
    },
    temperature: {
        name: 'Temperature',
        units: [
            { id: 'c', name: 'Celsius', factor: 1, offset: 0 },
            { id: 'f', name: 'Fahrenheit', factor: 1, offset: 0 },
            { id: 'k', name: 'Kelvin', factor: 1, offset: 0 },
        ],
    },
    area: {
        name: 'Area',
        units: [
            { id: 'mm2', name: 'mm²', factor: 0.000001 },
            { id: 'cm2', name: 'cm²', factor: 0.0001 },
            { id: 'm2', name: 'm²', factor: 1 },
            { id: 'km2', name: 'km²', factor: 1000000 },
            { id: 'in2', name: 'in²', factor: 0.00064516 },
            { id: 'ft2', name: 'ft²', factor: 0.09290304 },
            { id: 'ac', name: 'Acres', factor: 4046.8564224 },
            { id: 'ha', name: 'Hectares', factor: 10000 },
        ],
    },
    volume: {
        name: 'Volume',
        units: [
            { id: 'ml', name: 'Milliliters', factor: 0.001 },
            { id: 'l', name: 'Liters', factor: 1 },
            { id: 'm3', name: 'Cubic Meters', factor: 1000 },
            { id: 'tsp', name: 'Teaspoons', factor: 0.00492892 },
            { id: 'tbsp', name: 'Tablespoons', factor: 0.0147868 },
            { id: 'floz', name: 'Fluid Ounces', factor: 0.0295735 },
            { id: 'cup', name: 'Cups', factor: 0.236588 },
            { id: 'pt', name: 'Pints', factor: 0.473176 },
            { id: 'gal', name: 'Gallons', factor: 3.78541 },
        ],
    },
    speed: {
        name: 'Speed',
        units: [
            { id: 'ms', name: 'm/s', factor: 1 },
            { id: 'kmh', name: 'km/h', factor: 0.277778 },
            { id: 'mph', name: 'mph', factor: 0.44704 },
            { id: 'kn', name: 'Knots', factor: 0.514444 },
            { id: 'fps', name: 'ft/s', factor: 0.3048 },
        ],
    },
    data: {
        name: 'Digital Storage',
        units: [
            { id: 'bit', name: 'Bits', factor: 1 },
            { id: 'byte', name: 'Bytes', factor: 8 },
            { id: 'kb', name: 'Kilobytes', factor: 8000 },
            { id: 'mb', name: 'Megabytes', factor: 8000000 },
            { id: 'gb', name: 'Gigabytes', factor: 8000000000 },
            { id: 'tb', name: 'Terabytes', factor: 8000000000000 },
            { id: 'kib', name: 'Kibibytes', factor: 8192 },
            { id: 'mib', name: 'Mebibytes', factor: 8388608 },
            { id: 'gib', name: 'Gibibytes', factor: 8589934592 },
        ],
    },
    time: {
        name: 'Time',
        units: [
            { id: 'ms', name: 'Milliseconds', factor: 0.001 },
            { id: 's', name: 'Seconds', factor: 1 },
            { id: 'min', name: 'Minutes', factor: 60 },
            { id: 'hr', name: 'Hours', factor: 3600 },
            { id: 'day', name: 'Days', factor: 86400 },
            { id: 'wk', name: 'Weeks', factor: 604800 },
            { id: 'mo', name: 'Months (30d)', factor: 2592000 },
            { id: 'yr', name: 'Years (365d)', factor: 31536000 },
        ],
    },
};

function convertTemperature(value: number, from: string, to: string): number {
    // Convert to Celsius first
    let celsius: number;
    if (from === 'c') celsius = value;
    else if (from === 'f') celsius = (value - 32) * 5 / 9;
    else celsius = value - 273.15; // kelvin

    // Convert from Celsius
    if (to === 'c') return celsius;
    if (to === 'f') return celsius * 9 / 5 + 32;
    return celsius + 273.15; // kelvin
}

export function UnitConverter() {
    const [category, setCategory] = React.useState('length');
    const [fromUnit, setFromUnit] = React.useState('m');
    const [toUnit, setToUnit] = React.useState('ft');
    const [fromValue, setFromValue] = React.useState('1');
    const [copied, setCopied] = React.useState(false);

    const cat = UNIT_CATEGORIES[category];
    const units = cat.units;

    React.useEffect(() => {
        const u = UNIT_CATEGORIES[category].units;
        setFromUnit(u[0].id);
        setToUnit(u.length > 1 ? u[1].id : u[0].id);
        setFromValue('1');
    }, [category]);

    const convert = (): string => {
        const val = parseFloat(fromValue);
        if (isNaN(val)) return '';

        if (category === 'temperature') {
            return convertTemperature(val, fromUnit, toUnit).toFixed(6).replace(/\.?0+$/, '');
        }

        const from = units.find((u) => u.id === fromUnit);
        const to = units.find((u) => u.id === toUnit);

        if (!from || !to) return '';

        const result = (val * from.factor) / to.factor;

        if (Math.abs(result) > 1e10 || (Math.abs(result) < 0.0001 && result !== 0)) {
            return result.toExponential(6);
        }
        return result.toFixed(6).replace(/\.?0+$/, '');
    };

    const result = convert();

    const swap = () => {
        setFromUnit(toUnit);
        setToUnit(fromUnit);
        setFromValue(result || '1');
    };

    const copyResult = () => {
        if (result) {
            navigator.clipboard.writeText(result);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                    <ArrowLeftRight className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Unit Converter</h2>
                    <p className="text-sm text-slate-500">Convert between 70+ units across 8 categories</p>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
                {Object.entries(UNIT_CATEGORIES).map(([key, cat]) => (
                    <button
                        key={key}
                        onClick={() => setCategory(key)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${category === key
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        {cat.name}
                    </button>
                ))}
            </div>

            {/* Converter */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-end">
                {/* From */}
                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">From</Label>
                    <select
                        value={fromUnit}
                        onChange={(e) => setFromUnit(e.target.value)}
                        className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm bg-white"
                    >
                        {units.map((u) => (
                            <option key={u.id} value={u.id}>{u.name} ({u.id})</option>
                        ))}
                    </select>
                    <input
                        type="number"
                        value={fromValue}
                        onChange={(e) => setFromValue(e.target.value)}
                        className="w-full h-14 rounded-xl border border-slate-200 px-4 text-2xl font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
                        placeholder="Enter value"
                    />
                </div>

                {/* Swap */}
                <div className="flex justify-center pb-4">
                    <button
                        onClick={swap}
                        className="p-3 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-600 transition-colors"
                    >
                        <ArrowLeftRight className="h-5 w-5" />
                    </button>
                </div>

                {/* To */}
                <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">To</Label>
                    <select
                        value={toUnit}
                        onChange={(e) => setToUnit(e.target.value)}
                        className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm bg-white"
                    >
                        {units.map((u) => (
                            <option key={u.id} value={u.id}>{u.name} ({u.id})</option>
                        ))}
                    </select>
                    <div
                        onClick={copyResult}
                        className="w-full h-14 rounded-xl border border-slate-200 px-4 text-2xl font-bold text-indigo-600 bg-indigo-50/50 flex items-center justify-between cursor-pointer hover:bg-indigo-50 transition-colors"
                    >
                        <span className="truncate">{result || '—'}</span>
                        {copied ? <Check className="h-5 w-5 text-emerald-500 flex-shrink-0" /> : <Copy className="h-4 w-4 text-slate-400 flex-shrink-0" />}
                    </div>
                </div>
            </div>

            {/* Formula hint */}
            {fromValue && result && (
                <p className="text-sm text-slate-500 text-center bg-slate-50 rounded-lg py-2">
                    {fromValue} {units.find((u) => u.id === fromUnit)?.name} = <strong className="text-slate-900">{result}</strong> {units.find((u) => u.id === toUnit)?.name}
                </p>
            )}
        </div>
    );
}
