'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, CheckCircle2, Code2, Copy, FileJson } from 'lucide-react';
import { cn } from '@/lib/utils';
import { handleToolError } from '@/lib/core';

export function StructuredDataValidator() {
    const [input, setInput] = React.useState('');
    const [result, setResult] = React.useState<{ valid: boolean; message: string; formatted?: string } | null>(null);

    const validateJson = () => {
        if (!input.trim()) {
            setResult(null);
            return;
        }

        try {
            const parsed = JSON.parse(input);

            // Basic Schema.org validation checks
            const errors: string[] = [];

            if (!parsed['@context']) {
                errors.push('Missing "@context": "https://schema.org"');
            } else if (parsed['@context'] !== 'https://schema.org' && parsed['@context'] !== 'http://schema.org') {
                errors.push('Invalid "@context". Should be "https://schema.org"');
            }

            if (!parsed['@type']) {
                errors.push('Missing "@type" property');
            }

            if (errors.length > 0) {
                setResult({
                    valid: false,
                    message: `Valid JSON, but missing Schema properties:\n- ${errors.join('\n- ')}`,
                    formatted: JSON.stringify(parsed, null, 2)
                });
            } else {
                setResult({
                    valid: true,
                    message: 'Valid Structured Data (JSON-LD)',
                    formatted: JSON.stringify(parsed, null, 2)
                });
            }

        } catch (e: any) {
            setResult({
                valid: false,
                message: `Invalid JSON Syntax:\n${e.message}`
            });
        }
    };

    const copyToClipboard = () => {
        if (result?.formatted) {
            navigator.clipboard.writeText(result.formatted);
        }
    };

    const loadExample = () => {
        setInput(JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "url": "https://www.example.com",
            "name": "Unlimited Ball Bearings Corp.",
            "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-401-555-1212",
                "contactType": "Customer service"
            }
        }, null, 2));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-medium text-slate-900">Input JSON-LD</h3>
                        <Button variant="outline" size="sm" onClick={loadExample}>Load Example</Button>
                    </div>
                    <Textarea
                        placeholder="Paste your JSON-LD code here..."
                        className="h-96 font-mono text-sm"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <div className="mt-4">
                        <Button
                            className="w-full bg-indigo-600 hover:bg-indigo-700"
                            onClick={validateJson}
                        >
                            Validate Structure
                        </Button>
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <Card className={cn(
                    "p-6 border h-full flex flex-col",
                    !result ? "bg-slate-50 border-slate-200" :
                        result.valid ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
                )}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-medium text-slate-900 flex items-center gap-2">
                            {result ? (
                                result.valid ? <CheckCircle2 className="text-emerald-600" /> : <AlertCircle className="text-red-600" />
                            ) : (
                                <FileJson className="text-slate-400" />
                            )}
                            Validation Result
                        </h3>
                        {result?.formatted && (
                            <Button variant="ghost" size="sm" onClick={copyToClipboard}>
                                <Copy className="h-4 w-4 mr-2" /> Copy
                            </Button>
                        )}
                    </div>

                    <div className="flex-1">
                        {result ? (
                            <div className="space-y-4">
                                <div className={cn(
                                    "p-4 rounded-lg text-sm whitespace-pre-wrap font-medium",
                                    result.valid ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                                )}>
                                    {result.message}
                                </div>
                                {result.formatted && (
                                    <pre className="p-4 bg-slate-900 text-slate-50 rounded-lg overflow-auto text-sm font-mono max-h-[400px]">
                                        {result.formatted}
                                    </pre>
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400">
                                <Code2 className="h-12 w-12 mb-3 opacity-20" />
                                <p>Enter JSON-LD code to validate</p>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
