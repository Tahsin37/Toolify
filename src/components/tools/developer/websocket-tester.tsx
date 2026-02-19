'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Activity, ArrowDown, ArrowUp, Ban, Play, Send, Wifi, WifiOff, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
    id: string;
    type: 'sent' | 'received' | 'system';
    data: string;
    timestamp: number;
}

export function WebSocketTester() {
    const [url, setUrl] = React.useState('wss://echo.websocket.org');
    const [message, setMessage] = React.useState('');
    const [messages, setMessages] = React.useState<Message[]>([]);
    const [status, setStatus] = React.useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
    const wsRef = React.useRef<WebSocket | null>(null);
    const scrollRef = React.useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    React.useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const addMessage = (type: Message['type'], data: string) => {
        setMessages(prev => [...prev, {
            id: Math.random().toString(36).substring(7),
            type,
            data,
            timestamp: Date.now()
        }]);
    };

    const connect = () => {
        if (!url) return;

        try {
            setStatus('connecting');
            addMessage('system', `Connecting to ${url}...`);

            const ws = new WebSocket(url);

            ws.onopen = () => {
                setStatus('connected');
                addMessage('system', 'Connected');
            };

            ws.onclose = () => {
                setStatus('disconnected');
                addMessage('system', 'Disconnected');
                wsRef.current = null;
            };

            ws.onerror = () => {
                addMessage('system', 'Error occurred');
                // Status update handled by onclose usually
            };

            ws.onmessage = (event) => {
                addMessage('received', event.data);
            };

            wsRef.current = ws;
        } catch (error) {
            setStatus('disconnected');
            addMessage('system', 'Invalid URL or Connection Failed');
        }
    };

    const disconnect = () => {
        if (wsRef.current) {
            wsRef.current.close();
        }
    };

    const send = () => {
        if (!wsRef.current || status !== 'connected' || !message) return;
        wsRef.current.send(message);
        addMessage('sent', message);
        setMessage('');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            send();
        }
    };

    const clearHistory = () => {
        setMessages([]);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
            {/* Left Panel: Connection & Send */}
            <Card className="lg:col-span-1 p-4 bg-white border border-slate-200 flex flex-col h-full">
                <div className="mb-6 space-y-4">
                    <Label>Server URL</Label>
                    <div className="flex gap-2">
                        <Input
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="wss://example.com"
                            disabled={status !== 'disconnected'}
                            className="font-mono text-sm"
                        />
                    </div>
                    {status === 'disconnected' ? (
                        <Button onClick={connect} disabled={!url} className="w-full bg-indigo-600 hover:bg-indigo-700">
                            <Play className="h-4 w-4 mr-2" /> Connect
                        </Button>
                    ) : (
                        <Button onClick={disconnect} variant="danger" className="w-full">
                            <Ban className="h-4 w-4 mr-2" /> Disconnect
                        </Button>
                    )}
                </div>

                <div className="flex-1 flex flex-col pt-4 border-t border-slate-100">
                    <Label className="mb-2">Message</Label>
                    <div className="flex-1 relative">
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type a message..."
                            disabled={status !== 'connected'}
                            className="w-full h-full p-3 rounded-lg border border-slate-300 resize-none focuse:ring-2 focus:ring-indigo-500 text-sm font-mono"
                        />
                    </div>
                    <Button
                        onClick={send}
                        disabled={status !== 'connected' || !message}
                        className="mt-4 w-full"
                    >
                        <Send className="h-4 w-4 mr-2" /> Send Message
                    </Button>
                </div>
            </Card>

            {/* Right Panel: Log */}
            <Card className="lg:col-span-2 bg-slate-900 border-slate-800 flex flex-col overflow-hidden h-full">
                <div className="p-3 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className={cn("flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider",
                            status === 'connected' ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                status === 'connecting' ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                                    "bg-slate-700 text-slate-400"
                        )}>
                            {status === 'connected' ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                            {status}
                        </div>
                        <span className="text-slate-500 text-xs">{messages.length} messages</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={clearHistory} className="text-slate-400 hover:text-white h-7 text-xs">
                        <Trash2 className="h-3 w-3 mr-1" /> Clear
                    </Button>
                </div>

                <div
                    ref={scrollRef}
                    className="flex-1 overflow-auto p-4 space-y-3 font-mono text-sm"
                >
                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-50">
                            <Activity className="h-12 w-12 mb-3" />
                            <p>Connection events and messages will appear here</p>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg.id} className={cn(
                                "flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300",
                                msg.type === 'sent' ? "justify-end" : "justify-start"
                            )}>
                                {msg.type === 'system' ? (
                                    <div className="w-full text-center py-2">
                                        <span className="bg-slate-800 text-slate-400 text-xs px-3 py-1 rounded-full border border-slate-700">
                                            {msg.timestamp && new Date(msg.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })} — {msg.data}
                                        </span>
                                    </div>
                                ) : (
                                    <div className={cn(
                                        "max-w-[80%] rounded-lg p-3 text-xs md:text-sm break-all shadow-sm border",
                                        msg.type === 'sent'
                                            ? "bg-indigo-600 text-white border-indigo-500"
                                            : "bg-slate-800 text-slate-200 border-slate-700"
                                    )}>
                                        <div className={cn("text-[10px] font-bold mb-1 opacity-70 flex items-center gap-1", msg.type === 'sent' ? "text-indigo-200" : "text-slate-400")}>
                                            {msg.type === 'sent' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                                            {msg.type.toUpperCase()} • {new Date(msg.timestamp).toLocaleTimeString()}
                                        </div>
                                        {msg.data}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </Card>
        </div>
    );
}
