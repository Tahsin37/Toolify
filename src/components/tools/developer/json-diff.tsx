'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { compareTexts } from '@/lib/tools/text/diff-checker';
import { cn } from '@/lib/utils';
import { Check, Copy, FileJson, GitCompare, Minus, Plus, RefreshCw, XCircle } from 'lucide-react';

export function JsonDiff() {
    const [leftInput, setLeftInput] = React.useState('');
    const [rightInput, setRightInput] = React.useState('');
    const [leftJson, setLeftJson] = React.useState('');
    const [rightJson, setRightJson] = React.useState('');
    const [error, setError] = React.useState<string | null>(null);
    const [result, setResult] = React.useState<any>(null);

    const formatAndCompare = () => {
        setError(null);
        setResult(null);

        if (!leftInput || !rightInput) return;

        try {
            // Parse and re-stringify to ensure valid JSON and consistent formatting
            let leftObj, rightObj;
            try {
                leftObj = JSON.parse(leftInput);
            } catch (e) {
                throw new Error('Left JSON is invalid');
            }
            try {
                rightObj = JSON.parse(rightInput);
            } catch (e) {
                throw new Error('Right JSON is invalid');
            }

            const leftFormatted = JSON.stringify(leftObj, null, 2);
            const rightFormatted = JSON.stringify(rightObj, null, 2);

            setLeftJson(leftFormatted);
            setRightJson(rightFormatted);

            const diff = compareTexts({
                original: leftFormatted,
                modified: rightFormatted,
                ignoreWhitespace: false,
                ignoreCase: false
            });

            if (diff.success && diff.data) {
                setResult(diff.data);
            }

        } catch (e: any) {
            setError(e.message);
        }
    };

    const loadExample = () => {
        const obj1 = {
            id: 1,
            name: "Product A",
            price: 100,
            tags: ["new", "sale"],
            details: {
                weight: "1kg",
                color: "red"
            }
        };
        const obj2 = {
            id: 1,
            name: "Product A (Updated)",
            price: 120,
            tags: ["sale"],
            details: {
                weight: "1.2kg",
                color: "red"
            },
            stock: 50
        };
        setLeftInput(JSON.stringify(obj1, null, 2));
        setRightInput(JSON.stringify(obj2, null, 2));
        // Auto-trigger compare after state update requires effect or immediate call. 
        // We'll leave it for user to click "Compare" or use effect if we want.
        // For simplicity, let's just set inputs.
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={loadExample}>
                    Load Example
                </Button>
                <Button onClick={formatAndCompare} disabled={!leftInput || !rightInput}>
                    <RefreshCw className="h-4 w-4 mr-2" /> Format & Compare
                </Button>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg flex items-center">
                    <XCircle className="h-5 w-5 mr-2" />
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="p-4 bg-white border border-slate-200 flex flex-col h-[400px]">
                    <div className="mb-2 font-medium text-slate-700 flex justify-between">
                        <span>Original JSON</span>
                        {leftJson && <Badge>Valid</Badge>}
                    </div>
                    <textarea
                        className="flex-1 font-mono text-xs p-2 border rounded-md resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        placeholder='{"key": "value"}'
                        value={leftInput}
                        onChange={(e) => setLeftInput(e.target.value)}
                    />
                </Card>
                <Card className="p-4 bg-white border border-slate-200 flex flex-col h-[400px]">
                    <div className="mb-2 font-medium text-slate-700 flex justify-between">
                        <span>Modified JSON</span>
                        {rightJson && <Badge>Valid</Badge>}
                    </div>
                    <textarea
                        className="flex-1 font-mono text-xs p-2 border rounded-md resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        placeholder='{"key": "value"}'
                        value={rightInput}
                        onChange={(e) => setRightInput(e.target.value)}
                    />
                </Card>
            </div>

            {result && (
                <Card className="overflow-hidden border border-slate-200">
                    <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                        <h3 className="font-bold text-slate-700 flex items-center gap-2">
                            <GitCompare className="h-5 w-5" /> comparison Result
                        </h3>
                        <div className="flex gap-4 text-xs font-mono">
                            <span className="flex items-center text-emerald-600"><Plus className="h-3 w-3 mr-1" /> {result.additions} insertions</span>
                            <span className="flex items-center text-red-600"><Minus className="h-3 w-3 mr-1" /> {result.deletions} deletions</span>
                        </div>
                    </div>
                    <div className="p-0 overflow-x-auto bg-white">
                        <pre className="text-xs font-mono p-4 min-w-max">
                            {result.changes.map((change: any, i: number) => (
                                <div key={i} className={cn(
                                    "flex",
                                    change.type === 'added' ? "bg-emerald-50 text-emerald-900" :
                                        change.type === 'removed' ? "bg-red-50 text-red-900 opacity-70" :
                                            "text-slate-600"
                                )}>
                                    <span className="w-6 shrink-0 select-none text-slate-400 text-right pr-2">
                                        {change.type === 'added' ? '+' : change.type === 'removed' ? '-' : ' '}
                                    </span>
                                    <span>{change.value}</span>
                                </div>
                            ))}
                        </pre>
                    </div>
                </Card>
            )}
        </div>
    );
}

function Badge({ children }: { children: React.ReactNode }) {
    return <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200 font-bold uppercase tracking-wider">{children}</span>;
}
