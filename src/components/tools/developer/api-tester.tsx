'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Play, Copy, Check, AlertCircle, Clock, Loader2, Globe, ChevronDown, ChevronUp } from 'lucide-react';

interface HeaderEntry {
    key: string;
    value: string;
}

interface ResponseData {
    status: number;
    statusText: string;
    headers: Record<string, string>;
    body: string;
    time: number;
    size: number;
}

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'] as const;

const METHOD_COLORS: Record<string, string> = {
    GET: 'bg-emerald-500',
    POST: 'bg-blue-500',
    PUT: 'bg-amber-500',
    DELETE: 'bg-red-500',
    PATCH: 'bg-purple-500',
    HEAD: 'bg-slate-500',
    OPTIONS: 'bg-cyan-500',
};

const PRESET_HEADERS = [
    { key: 'Content-Type', value: 'application/json' },
    { key: 'Authorization', value: 'Bearer <token>' },
    { key: 'Accept', value: 'application/json' },
    { key: 'X-API-Key', value: '<your-api-key>' },
];

export function ApiRequestTester() {
    const [method, setMethod] = React.useState('GET');
    const [url, setUrl] = React.useState('https://jsonplaceholder.typicode.com/posts/1');
    const [headers, setHeaders] = React.useState<HeaderEntry[]>([{ key: 'Content-Type', value: 'application/json' }]);
    const [body, setBody] = React.useState('');
    const [activeTab, setActiveTab] = React.useState<'headers' | 'body' | 'presets'>('headers');
    const [responseTab, setResponseTab] = React.useState<'body' | 'headers'>('body');
    const [loading, setLoading] = React.useState(false);
    const [response, setResponse] = React.useState<ResponseData | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [copied, setCopied] = React.useState(false);
    const [showHistory, setShowHistory] = React.useState(false);
    const [history, setHistory] = React.useState<Array<{ method: string; url: string; status: number; time: number }>>([]);

    const addHeader = () => setHeaders([...headers, { key: '', value: '' }]);

    const removeHeader = (index: number) => {
        setHeaders(headers.filter((_, i) => i !== index));
    };

    const updateHeader = (index: number, field: 'key' | 'value', value: string) => {
        setHeaders(headers.map((h, i) => i === index ? { ...h, [field]: value } : h));
    };

    const addPresetHeader = (preset: HeaderEntry) => {
        if (!headers.some(h => h.key === preset.key)) {
            setHeaders([...headers, { ...preset }]);
        }
    };

    const sendRequest = async () => {
        setLoading(true);
        setError(null);
        setResponse(null);
        const startTime = performance.now();

        try {
            const headerObj: Record<string, string> = {};
            headers.forEach(h => {
                if (h.key.trim()) headerObj[h.key] = h.value;
            });

            const options: RequestInit = {
                method,
                headers: headerObj,
            };

            if (['POST', 'PUT', 'PATCH'].includes(method) && body) {
                options.body = body;
            }

            const res = await fetch(url, options);
            const endTime = performance.now();

            const resHeaders: Record<string, string> = {};
            res.headers.forEach((val, key) => {
                resHeaders[key] = val;
            });

            const text = await res.text();
            let formattedBody = text;

            try {
                formattedBody = JSON.stringify(JSON.parse(text), null, 2);
            } catch (e) {
                // Not JSON
            }

            const respData: ResponseData = {
                status: res.status,
                statusText: res.statusText,
                headers: resHeaders,
                body: formattedBody,
                time: Math.round(endTime - startTime),
                size: new Blob([text]).size,
            };

            setResponse(respData);
            setHistory(prev => [{ method, url, status: res.status, time: respData.time }, ...prev].slice(0, 10));
        } catch (err: any) {
            setError(err.message || 'Request failed. Check CORS or network settings.');
        } finally {
            setLoading(false);
        }
    };

    const copyResponse = async () => {
        if (!response) return;
        await navigator.clipboard.writeText(response.body);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formatSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / 1048576).toFixed(1)} MB`;
    };

    const statusColor = (status: number) => {
        if (status >= 200 && status < 300) return 'text-emerald-400 bg-emerald-400/10';
        if (status >= 300 && status < 400) return 'text-blue-400 bg-blue-400/10';
        if (status >= 400 && status < 500) return 'text-amber-400 bg-amber-400/10';
        return 'text-red-400 bg-red-400/10';
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white">
                    <Globe className="h-5 w-5" />
                </div>
                <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-900">API Request Tester</h2>
                    <p className="text-sm text-slate-500">Send HTTP requests and inspect responses</p>
                </div>
                {history.length > 0 && (
                    <button
                        onClick={() => setShowHistory(!showHistory)}
                        className="flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-600 transition-colors"
                    >
                        History ({history.length})
                        {showHistory ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                    </button>
                )}
            </div>

            {/* History Bar */}
            {showHistory && history.length > 0 && (
                <div className="flex flex-wrap gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl">
                    {history.map((h, i) => (
                        <button
                            key={i}
                            onClick={() => { setMethod(h.method); setUrl(h.url); setShowHistory(false); }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs hover:border-indigo-300 transition-colors"
                        >
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold text-white ${METHOD_COLORS[h.method]}`}>{h.method}</span>
                            <span className="text-slate-600 max-w-[150px] truncate">{new URL(h.url).pathname}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${statusColor(h.status)}`}>{h.status}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* URL Bar */}
            <div className="flex gap-2">
                <div className="relative">
                    <select
                        value={method}
                        onChange={(e) => setMethod(e.target.value)}
                        className={`h-12 px-3 pr-8 rounded-xl border-none text-sm font-bold text-white appearance-none cursor-pointer ${METHOD_COLORS[method]}`}
                        style={{ minWidth: '100px' }}
                    >
                        {HTTP_METHODS.map(m => <option key={m} value={m} className="text-slate-900 bg-white">{m}</option>)}
                    </select>
                </div>
                <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendRequest()}
                    placeholder="https://api.example.com/v1/resource"
                    className="flex-1 h-12 px-4 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 bg-white"
                />
                <Button
                    onClick={sendRequest}
                    disabled={loading || !url}
                    className="h-12 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {loading ? 'Sending...' : 'Send'}
                </Button>
            </div>

            {/* Request Config Tabs */}
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                <div className="flex border-b border-slate-200 bg-slate-50">
                    {(['headers', 'body', 'presets'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${activeTab === tab
                                    ? 'border-indigo-500 text-indigo-700 bg-white'
                                    : 'border-transparent text-slate-500 hover:text-slate-700'
                                }`}
                            disabled={tab === 'body' && ['GET', 'HEAD'].includes(method)}
                        >
                            {tab === 'headers' ? `Headers (${headers.length})` : tab === 'body' ? 'Body' : 'Presets'}
                        </button>
                    ))}
                </div>

                <div className="p-4">
                    {activeTab === 'headers' && (
                        <div className="space-y-2">
                            {headers.map((header, i) => (
                                <div key={i} className="flex gap-2 items-center">
                                    <input
                                        placeholder="Header name"
                                        value={header.key}
                                        onChange={(e) => updateHeader(i, 'key', e.target.value)}
                                        className="flex-1 h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-200"
                                    />
                                    <input
                                        placeholder="Value"
                                        value={header.value}
                                        onChange={(e) => updateHeader(i, 'value', e.target.value)}
                                        className="flex-1 h-9 rounded-lg border border-slate-200 px-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-200"
                                    />
                                    <button
                                        onClick={() => removeHeader(i)}
                                        className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addHeader}
                                className="w-full py-2 rounded-lg border-2 border-dashed border-slate-200 text-xs text-slate-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors flex items-center justify-center gap-1"
                            >
                                <Plus className="h-3 w-3" /> Add Header
                            </button>
                        </div>
                    )}

                    {activeTab === 'body' && (
                        <textarea
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder='{\n  "key": "value"\n}'
                            rows={8}
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none bg-slate-50"
                        />
                    )}

                    {activeTab === 'presets' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {PRESET_HEADERS.map((preset, i) => (
                                <button
                                    key={i}
                                    onClick={() => addPresetHeader(preset)}
                                    className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left"
                                >
                                    <Plus className="h-4 w-4 text-indigo-500 flex-shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-xs font-mono font-medium text-slate-700 truncate">{preset.key}</p>
                                        <p className="text-xs font-mono text-slate-400 truncate">{preset.value}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* CORS Warning */}
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex gap-2 items-start">
                <AlertCircle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700">
                    <strong>CORS:</strong> Browser requests may be blocked by CORS. Ensure the API supports cross-origin, or use a CORS proxy.
                </p>
            </div>

            {/* Response Panel */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900">
                {response ? (
                    <>
                        {/* Status Bar */}
                        <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center gap-4 text-xs">
                            <span className={`px-2.5 py-1 rounded-md font-bold ${statusColor(response.status)}`}>
                                {response.status} {response.statusText}
                            </span>
                            <span className="flex items-center gap-1 text-slate-400">
                                <Clock className="h-3 w-3" /> {response.time}ms
                            </span>
                            <span className="text-slate-400">{formatSize(response.size)}</span>
                            <div className="flex-1" />
                            <button
                                onClick={copyResponse}
                                className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                            >
                                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                        </div>

                        {/* Response Tabs */}
                        <div className="flex border-b border-slate-800 bg-slate-900">
                            <button
                                onClick={() => setResponseTab('body')}
                                className={`px-4 py-2 text-xs font-medium border-b-2 -mb-px transition-colors ${responseTab === 'body'
                                        ? 'border-emerald-400 text-emerald-400'
                                        : 'border-transparent text-slate-500 hover:text-slate-300'
                                    }`}
                            >
                                Response Body
                            </button>
                            <button
                                onClick={() => setResponseTab('headers')}
                                className={`px-4 py-2 text-xs font-medium border-b-2 -mb-px transition-colors ${responseTab === 'headers'
                                        ? 'border-indigo-400 text-indigo-400'
                                        : 'border-transparent text-slate-500 hover:text-slate-300'
                                    }`}
                            >
                                Headers ({Object.keys(response.headers).length})
                            </button>
                        </div>

                        {/* Response Content */}
                        <div className="max-h-[500px] overflow-auto">
                            {responseTab === 'body' ? (
                                <pre className="p-4 text-xs font-mono text-emerald-400 whitespace-pre-wrap break-all">
                                    {response.body}
                                </pre>
                            ) : (
                                <div className="p-4 space-y-1">
                                    {Object.entries(response.headers).map(([key, val]) => (
                                        <div key={key} className="flex gap-4 text-xs font-mono py-1.5 border-b border-slate-800 last:border-0">
                                            <span className="text-slate-500 w-40 flex-shrink-0">{key}</span>
                                            <span className="text-indigo-300 break-all">{val}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                ) : error ? (
                    <div className="p-12 text-center text-red-400">
                        <AlertCircle className="h-10 w-10 mx-auto mb-3 opacity-50" />
                        <h3 className="text-sm font-medium mb-2">Request Failed</h3>
                        <p className="text-xs text-red-400/80 max-w-md mx-auto">{error}</p>
                    </div>
                ) : (
                    <div className="p-12 text-center text-slate-600">
                        <div className="h-14 w-14 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
                            <Play className="h-5 w-5 ml-0.5 text-slate-500" />
                        </div>
                        <p className="text-sm">Send a request to see the response</p>
                        <p className="text-xs text-slate-700 mt-1">Press Enter or click Send</p>
                    </div>
                )}
            </div>
        </div>
    );
}
