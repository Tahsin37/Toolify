'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2, Play, AlertCircle, Clock, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { handleToolError } from '@/lib/core';

interface Header {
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

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'];

export function ApiRequestTester() {
    const [method, setMethod] = React.useState('GET');
    const [url, setUrl] = React.useState('https://jsonplaceholder.typicode.com/posts/1');
    const [headers, setHeaders] = React.useState<Header[]>([{ key: 'Content-Type', value: 'application/json' }]);
    const [body, setBody] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [response, setResponse] = React.useState<ResponseData | null>(null);
    const [error, setError] = React.useState<string | null>(null);

    const addHeader = () => {
        setHeaders([...headers, { key: '', value: '' }]);
    };

    const removeHeader = (index: number) => {
        const newHeaders = [...headers];
        newHeaders.splice(index, 1);
        setHeaders(newHeaders);
    };

    const updateHeader = (index: number, field: 'key' | 'value', value: string) => {
        const newHeaders = [...headers];
        newHeaders[index][field] = value;
        setHeaders(newHeaders);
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

            // Try formatting JSON
            try {
                formattedBody = JSON.stringify(JSON.parse(text), null, 2);
            } catch (e) {
                // Not JSON, leave as text
            }

            setResponse({
                status: res.status,
                statusText: res.statusText,
                headers: resHeaders,
                body: formattedBody,
                time: Math.round(endTime - startTime),
                size: new Blob([text]).size
            });

        } catch (err: any) {
            setError(err.message || 'Failed to send request. Check console/network or CORS issues.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
            {/* Left Panel: Request Config */}
            <Card className="lg:col-span-1 p-4 bg-white border border-slate-200 flex flex-col h-full overflow-hidden">
                <div className="space-y-4 mb-4">
                    <div className="flex gap-2">
                        <select
                            className="w-24 h-10 px-2 rounded-md border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                        >
                            {HTTP_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <Input
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://api.example.com/v1/..."
                            className="flex-1 font-mono text-xs"
                        />
                    </div>
                    <Button
                        onClick={sendRequest}
                        disabled={loading || !url}
                        className="w-full bg-indigo-600 hover:bg-indigo-700"
                    >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                        {loading ? 'Sending...' : 'Send Request'}
                    </Button>
                </div>

                <Tabs defaultValue="headers" className="flex-1 flex flex-col overflow-hidden">
                    <TabsList className="w-full">
                        <TabsTrigger value="headers" className="flex-1">Headers ({headers.length})</TabsTrigger>
                        <TabsTrigger value="body" className="flex-1" disabled={['GET', 'HEAD'].includes(method)}>Body</TabsTrigger>
                    </TabsList>

                    <TabsContent value="headers" className="flex-1 overflow-auto mt-2 space-y-2 p-1">
                        {headers.map((header, i) => (
                            <div key={i} className="flex gap-2 items-center">
                                <Input
                                    placeholder="Key"
                                    value={header.key}
                                    onChange={(e) => updateHeader(i, 'key', e.target.value)}
                                    className="h-8 text-xs font-mono"
                                />
                                <Input
                                    placeholder="Value"
                                    value={header.value}
                                    onChange={(e) => updateHeader(i, 'value', e.target.value)}
                                    className="h-8 text-xs font-mono"
                                />
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeHeader(i)}
                                    className="h-8 w-8 text-slate-400 hover:text-red-500"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        <Button variant="outline" size="sm" onClick={addHeader} className="w-full text-xs border-dashed">
                            <Plus className="h-3 w-3 mr-1" /> Add Header
                        </Button>
                    </TabsContent>

                    <TabsContent value="body" className="flex-1 overflow-auto mt-2 h-full">
                        <Textarea
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            placeholder="Request Body (JSON, Text, XML...)"
                            className="h-full font-mono text-xs resize-none"
                        />
                    </TabsContent>
                </Tabs>

                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex gap-2 items-start">
                    <AlertCircle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-[10px] text-amber-700">
                        <strong>CORS Limitation:</strong> Direct browser requests may be blocked by CORS policies. Use a proxy or ensure the API supports cross-origin requests.
                    </p>
                </div>
            </Card>

            {/* Right Panel: Response */}
            <Card className="lg:col-span-2 p-0 bg-slate-900 border-slate-800 flex flex-col h-full overflow-hidden text-slate-300">
                {response ? (
                    <>
                        <div className="p-3 border-b border-slate-800 bg-slate-950 flex justify-between items-center text-xs">
                            <div className="flex gap-4 items-center">
                                <span className={cn("px-2 py-0.5 rounded font-bold text-slate-950",
                                    response.status >= 200 && response.status < 300 ? "bg-emerald-400" :
                                        response.status >= 300 && response.status < 400 ? "bg-blue-400" :
                                            "bg-red-400"
                                )}>
                                    {response.status} {response.statusText}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" /> {response.time}ms
                                </span>
                                <span>
                                    {response.size} bytes
                                </span>
                            </div>
                        </div>

                        <Tabs defaultValue="body" className="flex-1 flex flex-col overflow-hidden">
                            <div className="bg-slate-900 border-b border-slate-800 px-2">
                                <TabsList className="bg-transparent h-9">
                                    <TabsTrigger value="body" className="data-[state=active]:bg-slate-800 h-7 text-xs">Response Body</TabsTrigger>
                                    <TabsTrigger value="headers" className="data-[state=active]:bg-slate-800 h-7 text-xs">Response Headers</TabsTrigger>
                                </TabsList>
                            </div>

                            <TabsContent value="body" className="flex-1 overflow-auto p-0 m-0 relative group">
                                <pre className="p-4 text-xs font-mono text-emerald-400 whitespace-pre-wrap break-all h-full">
                                    {response.body}
                                </pre>
                            </TabsContent>

                            <TabsContent value="headers" className="flex-1 overflow-auto p-4 m-0 space-y-1">
                                {Object.entries(response.headers).map(([key, val]) => (
                                    <div key={key} className="grid grid-cols-[150px_1fr] gap-4 text-xs font-mono border-b border-slate-800 pb-1 mb-1 last:border-0">
                                        <span className="text-slate-400">{key}:</span>
                                        <span className="text-indigo-300 break-all">{val}</span>
                                    </div>
                                ))}
                            </TabsContent>
                        </Tabs>
                    </>
                ) : error ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-red-400">
                        <AlertCircle className="h-12 w-12 mb-4 opacity-50" />
                        <h3 className="text-lg font-medium mb-2">Request Failed</h3>
                        <p className="text-sm max-w-md">{error}</p>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-600">
                        <div className="h-16 w-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                            <Play className="h-6 w-6 ml-1 text-slate-600" />
                        </div>
                        <p className="text-sm">Send a request to see the response here</p>
                    </div>
                )}
            </Card>
        </div>
    );
}
