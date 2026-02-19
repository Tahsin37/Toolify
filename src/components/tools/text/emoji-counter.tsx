'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Smile } from 'lucide-react';

export function EmojiCounter() {
    const [text, setText] = React.useState('');
    const [stats, setStats] = React.useState({
        total: 0,
        unique: 0,
        frequency: [] as { emoji: string; count: number }[]
    });

    const analyzeEmojis = () => {
        // Regex to match emojis
        const emojiRegex = /\p{Emoji_Presentation}|\p{Extended_Pictographic}/gu;
        const matches = text.match(emojiRegex) || [];

        const counts: Record<string, number> = {};
        matches.forEach(emoji => {
            counts[emoji] = (counts[emoji] || 0) + 1;
        });

        const frequency = Object.entries(counts)
            .map(([emoji, count]) => ({ emoji, count }))
            .sort((a, b) => b.count - a.count);

        setStats({
            total: matches.length,
            unique: Object.keys(counts).length,
            frequency
        });
    };

    React.useEffect(() => {
        analyzeEmojis();
    }, [text]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <Label className="mb-4 block">Text to Analyze</Label>
                    <Textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste text with emojis here... 🚀 🤔 ✨"
                        className="h-[400px] text-lg leading-relaxed resize-none p-6"
                    />
                </Card>
            </div>

            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 bg-white border border-slate-200 text-center">
                        <div className="text-3xl font-bold text-slate-900 mb-1">{stats.total}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total Emojis</div>
                    </Card>
                    <Card className="p-4 bg-white border border-slate-200 text-center">
                        <div className="text-3xl font-bold text-slate-900 mb-1">{stats.unique}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Unique</div>
                    </Card>
                </div>

                <Card className="p-6 bg-white border border-slate-200">
                    <Label className="mb-4 block">Emoji Frequency</Label>
                    {stats.frequency.length > 0 ? (
                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                            {stats.frequency.map(({ emoji, count }) => (
                                <div key={emoji} className="flex items-center justify-between p-2 rounded hover:bg-slate-50">
                                    <span className="text-2xl">{emoji}</span>
                                    <span className="font-mono font-medium text-slate-600">x{count}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center text-slate-400 py-8 italic">
                            No emojis found yet.
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
