'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Download, Upload, FileSpreadsheet, Copy } from 'lucide-react';
import * as XLSX from 'xlsx';

interface FormulaItem {
    sheet: string;
    cell: string;
    formula: string;
    value: any;
}

export function ExcelFormulaExtractor() {
    const [formulas, setFormulas] = React.useState<FormulaItem[]>([]);
    const [fileName, setFileName] = React.useState<string | null>(null);
    const [isProcessing, setIsProcessing] = React.useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setIsProcessing(true);

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = event.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });
                const extracted: FormulaItem[] = [];

                workbook.SheetNames.forEach(sheetName => {
                    const worksheet = workbook.Sheets[sheetName];
                    Object.keys(worksheet).forEach(cellKey => {
                        const cell = worksheet[cellKey];
                        if (cell.f) { // .f property contains the formula
                            extracted.push({
                                sheet: sheetName,
                                cell: cellKey,
                                formula: '=' + cell.f,
                                value: cell.v
                            });
                        }
                    });
                });

                setFormulas(extracted);
            } catch (error) {
                console.error('Error reading Excel file:', error);
            } finally {
                setIsProcessing(false);
            }
        };
        reader.readAsBinaryString(file);
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    const downloadCSV = () => {
        if (formulas.length === 0) return;

        const header = ['Sheet', 'Cell', 'Formula', 'Value'];
        const rows = formulas.map(f => [f.sheet, f.cell, `"${f.formula.replace(/"/g, '""')}"`, f.value]);
        const csvContent = [header, ...rows].map(row => row.join(',')).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `formulas-${fileName || 'extracted'}.csv`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-6">
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept=".xlsx,.xls,.xlsm"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                            <Button onClick={() => fileInputRef.current?.click()} className="w-full" disabled={isProcessing}>
                                <Upload className="h-4 w-4 mr-2" /> Upload Excel File
                            </Button>
                            <p className="text-xs text-slate-500 mt-2 text-center">
                                Supports .xlsx, .xls, .xlsm
                            </p>
                        </div>

                        {fileName && (
                            <div className="bg-slate-50 p-3 rounded border border-slate-200">
                                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
                                    <span className="truncate">{fileName}</span>
                                </div>
                                <div className="mt-2 text-xs text-slate-500 flex justify-between">
                                    <span>{formulas.length} formulas found</span>
                                </div>
                            </div>
                        )}

                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={downloadCSV}
                            disabled={formulas.length === 0}
                        >
                            <Download className="h-4 w-4 mr-2" /> Download as CSV
                        </Button>
                    </div>
                </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200 h-[600px] flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Extracted Formulas</Label>
                    </div>

                    <div className="flex-1 overflow-auto border border-slate-100 rounded-md bg-white">
                        {formulas.length > 0 ? (
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">Location</th>
                                        <th className="px-4 py-3 font-medium">Formula</th>
                                        <th className="px-4 py-3 font-medium">Value</th>
                                        <th className="px-4 py-3 font-medium w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {formulas.map((item, index) => (
                                        <tr key={index} className="hover:bg-slate-50">
                                            <td className="px-4 py-2 font-mono text-slate-500 whitespace-nowrap">
                                                {item.sheet}!{item.cell}
                                            </td>
                                            <td className="px-4 py-2 font-mono text-blue-600 break-all">
                                                {item.formula}
                                            </td>
                                            <td className="px-4 py-2 text-slate-600">
                                                {String(item.value)}
                                            </td>
                                            <td className="px-4 py-2 text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => copyToClipboard(item.formula)}
                                                    className="h-6 w-6 p-0"
                                                    title="Copy formula"
                                                >
                                                    <Copy className="h-3 w-3" />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                <FileSpreadsheet className="h-12 w-12 mb-2 opacity-20" />
                                <p>Upload an Excel file to extract formulas</p>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
