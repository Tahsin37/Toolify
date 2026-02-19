'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle2, Image as ImageIcon, Search, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageResult {
    src: string;
    alt: string;
    hasAlt: boolean;
    status: 'good' | 'warning' | 'missing';
}

export function ImageAltChecker() {
    const [inputMode, setInputMode] = React.useState<'url' | 'html'>('html');
    const [url, setUrl] = React.useState('');
    const [html, setHtml] = React.useState('');
    const [results, setResults] = React.useState<ImageResult[]>([]);
    const [analyzed, setAnalyzed] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const analyzeHtml = (htmlContent: string) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlContent, 'text/html');
        const images = doc.querySelectorAll('img');

        const analyzedImages: ImageResult[] = Array.from(images).map(img => {
            const src = img.getAttribute('src') || '(no src)';
            const alt = img.getAttribute('alt');
            const hasAlt = alt !== null;

            let status: 'good' | 'warning' | 'missing' = 'good';

            if (!hasAlt) {
                status = 'missing';
            } else if (alt === '') {
                status = 'warning'; // Empty alt can be valid for decorative, but often unintentional
            } else if (alt && alt.length < 5) {
                status = 'warning';
            }

            return { src, alt: alt || '', hasAlt, status };
        });

        setResults(analyzedImages);
        setAnalyzed(true);
        setLoading(false);
    };

    const handleAnalyze = async () => {
        setLoading(true);
        if (inputMode === 'html') {
            analyzeHtml(html);
        } else {
            // For URL, we'd ideally need a proxy. For now, we simulate or show limitation
            // Implementing a simple fetch (will likely fail due to CORS for many sites)
            try {
                const response = await fetch(url);
                const text = await response.text();
                analyzeHtml(text);
            } catch (error) {
                // Fallback / Error
                setLoading(false);
                alert("Could not fetch URL directly due to browser security (CORS). Please View Source on the target page, copy the HTML, and use the 'Paste HTML' option.");
            }
        }
    };

    const stats = {
        total: results.length,
        missing: results.filter(r => r.status === 'missing').length,
        warning: results.filter(r => r.status === 'warning').length,
        good: results.filter(r => r.status === 'good').length,
    };

    return (
        <div className="space-y-6">
            <Card className="p-6 bg-white border border-slate-200">
                <div className="flex gap-4 mb-6">
                    <Button
                        variant={inputMode === 'html' ? undefined : 'outline'}
                        onClick={() => setInputMode('html')}
                        className="flex-1"
                    >
                        Paste HTML
                    </Button>
                    <Button
                        variant={inputMode === 'url' ? undefined : 'outline'}
                        onClick={() => setInputMode('url')}
                        className="flex-1"
                    >
                        Enter URL
                    </Button>
                </div>

                {inputMode === 'url' ? (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Website URL</Label>
                            <div className="flex gap-2">
                                <Input
                                    placeholder="https://example.com"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                />
                                <Button onClick={handleAnalyze} disabled={loading}>
                                    {loading ? 'Fetching...' : 'Analyze'}
                                </Button>
                            </div>
                            <p className="text-xs text-slate-500">
                                Note: Many websites block direct access. Use &quot;Paste HTML&quot; for best results.
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>HTML Source Code</Label>
                            <Textarea
                                placeholder="Paste the HTML code here..."
                                className="h-48 font-mono text-sm"
                                value={html}
                                onChange={(e) => setHtml(e.target.value)}
                            />
                        </div>
                        <Button onClick={handleAnalyze} disabled={loading || !html.trim()} className="w-full">
                            Analyze Images
                        </Button>
                    </div>
                )}
            </Card>

            {analyzed && (
                <div className="space-y-6">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Card className="p-4 bg-slate-50 border-slate-200 text-center">
                            <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
                            <div className="text-xs text-slate-500 uppercase font-semibold">Total Images</div>
                        </Card>
                        <Card className="p-4 bg-red-50 border-red-200 text-center">
                            <div className="text-2xl font-bold text-red-600">{stats.missing}</div>
                            <div className="text-xs text-red-500 uppercase font-semibold">Missing Alt</div>
                        </Card>
                        <Card className="p-4 bg-amber-50 border-amber-200 text-center">
                            <div className="text-2xl font-bold text-amber-600">{stats.warning}</div>
                            <div className="text-xs text-amber-500 uppercase font-semibold">Weak/Empty</div>
                        </Card>
                        <Card className="p-4 bg-emerald-50 border-emerald-200 text-center">
                            <div className="text-2xl font-bold text-emerald-600">{stats.good}</div>
                            <div className="text-xs text-emerald-500 uppercase font-semibold">Optimized</div>
                        </Card>
                    </div>

                    {/* Image List */}
                    <Card className="overflow-hidden border border-slate-200">
                        <div className="p-4 bg-slate-50 border-b border-slate-200 font-medium text-slate-700 flex justify-between items-center">
                            <span>Results</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                            {results.length === 0 ? (
                                <div className="p-8 text-center text-slate-500">
                                    No images found in the provided HTML.
                                </div>
                            ) : (
                                results.map((img, i) => (
                                    <div key={i} className="p-4 flex flex-col md:flex-row gap-4 items-start md:items-center">
                                        <div className="flex-shrink-0 w-full md:w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden border border-slate-200">
                                            {img.src && !img.src.startsWith('data:') ? (
                                                /* eslint-disable-next-line @next/next/no-img-element */
                                                <img src={img.src} alt="" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                                            ) : (
                                                <ImageIcon className="text-slate-400" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0 grid gap-1">
                                            <p className="text-xs text-slate-500 font-mono truncate" title={img.src}>
                                                {img.src}
                                            </p>

                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium text-slate-700">Alt Text:</span>
                                                {img.hasAlt ? (
                                                    img.alt ? (
                                                        <code className="px-2 py-0.5 bg-slate-100 rounded text-sm text-slate-800 break-all">{img.alt}</code>
                                                    ) : (
                                                        <span className="text-sm text-slate-400 italic">(empty)</span>
                                                    )
                                                ) : (
                                                    <span className="text-sm text-red-500 font-medium">Missing attribute</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex-shrink-0">
                                            {img.status === 'good' && (
                                                <div className="flex items-center text-emerald-600 text-sm font-medium bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                                                    <CheckCircle2 className="w-4 h-4 mr-1.5" /> Good
                                                </div>
                                            )}
                                            {img.status === 'warning' && (
                                                <div className="flex items-center text-amber-600 text-sm font-medium bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
                                                    <AlertCircle className="w-4 h-4 mr-1.5" /> {img.alt === '' ? 'Empty' : 'Weak'}
                                                </div>
                                            )}
                                            {img.status === 'missing' && (
                                                <div className="flex items-center text-red-600 text-sm font-medium bg-red-50 px-3 py-1 rounded-full border border-red-100">
                                                    <XCircle className="w-4 h-4 mr-1.5" /> Missing
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
