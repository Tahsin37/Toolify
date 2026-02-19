'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Copy, Heart, MessageCircle, Send, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

export function InstagramCaptionGenerator() {
    const [topic, setTopic] = React.useState('');
    const [tone, setTone] = React.useState('casual');
    const [caption, setCaption] = React.useState('');
    const [hashtags, setHashtags] = React.useState<string[]>([]);
    const [image, setImage] = React.useState<string | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const generateCaption = () => {
        // Simple template-based generation for client-side demo
        const templates: Record<string, string[]> = {
            casual: [
                `Just another day in paradise! ☀️ #vibes #chill`,
                `Living my best life. ✨ #${topic.replace(/\s+/g, '') || 'life'} #happy`,
                `Can't complain! 😎 #goodtimes`
            ],
            professional: [
                `Excited to share some updates on ${topic || 'our latest project'}. 🚀 #business #growth`,
                `Productivity mode: ON. 💼 #${topic.replace(/\s+/g, '') || 'work'} #success`,
                `Networking and learning. 🤝 #professional`
            ],
            funny: [
                `I followed my heart, and it led me to ${topic || 'the fridge'}. 🍕 #foodie #oops`,
                `Maybe she's born with it, maybe it's the ${topic || 'coffee'}. ☕ #funny #relatable`,
                `Current mood: ${topic || 'chaotic good'}. 🤪`
            ],
            inspiring: [
                `Dream big, work hard, stay humble. 💪 #${topic.replace(/\s+/g, '') || 'motivation'}`,
                `The best time for new beginnings is now. 🌱 #inspiration`,
                `Believe you can and you're halfway there. ✨`
            ]
        };

        const options = templates[tone] || templates['casual'];
        const randomCaption = options[Math.floor(Math.random() * options.length)];

        // Extract hashtags
        const extractedHashtags = randomCaption.match(/#[a-z0-9_]+/gi) || [];
        setHashtags(extractedHashtags);
        setCaption(randomCaption);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            if (ev.target?.result) {
                setImage(ev.target.result as string);
            }
        };
        reader.readAsDataURL(file);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(caption);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Topic / Keywords</Label>
                            <input
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="e.g. coffee, travel, business"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Tone</Label>
                            <div className="flex gap-2 flex-wrap">
                                {['Casual', 'Professional', 'Funny', 'Inspiring'].map((t) => (
                                    <Button
                                        key={t}
                                        variant={tone === t.toLowerCase() ? undefined : 'outline'}
                                        size="sm"
                                        onClick={() => setTone(t.toLowerCase())}
                                    >
                                        {t}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        <Button onClick={generateCaption} className="w-full bg-indigo-600 hover:bg-indigo-700">
                            <Sparkles className="h-4 w-4 mr-2" /> Generate Caption
                        </Button>

                        <div className="space-y-2 pt-4 border-t border-slate-100">
                            <Label>Caption Editor</Label>
                            <Textarea
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                                className="h-32 resize-none"
                                placeholder="Generated caption will appear here..."
                            />
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-500">{caption.length} chars | {hashtags.length} hashtags</span>
                                <Button size="sm" variant="ghost" onClick={copyToClipboard} disabled={!caption}>
                                    <Copy className="h-4 w-4 mr-2" /> Copy
                                </Button>
                            </div>
                        </div>

                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageUpload}
                            />
                            <Button variant="outline" size="sm" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                Upload Image for Preview
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="space-y-6 flex flex-col justify-start items-center">
                <Label className="w-full text-left max-w-sm">Preview</Label>
                <div className="bg-white border border-slate-200 rounded-sm max-w-sm w-full shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between p-3 border-b border-slate-50">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <div className="text-sm font-semibold text-slate-900">your_username</div>
                        </div>
                        <div className="text-slate-900 font-bold">···</div>
                    </div>

                    {/* Image */}
                    <div className="aspect-square bg-slate-100 relative items-center justify-center flex overflow-hidden">
                        {image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={image} alt="Post" className="w-full h-full object-cover" />
                        ) : (
                            <div className="text-slate-400 flex flex-col items-center">
                                <span className="text-2xl font-light mb-2">Image</span>
                                <span className="text-xs">Upload to preview</span>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="p-3">
                        <div className="flex justify-between mb-3">
                            <div className="flex gap-4">
                                <Heart className="h-6 w-6 text-slate-900" />
                                <MessageCircle className="h-6 w-6 text-slate-900" />
                                <Send className="h-6 w-6 text-slate-900" />
                            </div>
                            <div className="h-6 w-6 border-slate-900 border-b-2 border-r-2 transform rotate-45 mb-1 mr-1"></div>
                        </div>
                        <div className="font-semibold text-sm mb-2 text-slate-900">1,234 likes</div>
                        <div className="text-sm text-slate-900">
                            <span className="font-semibold mr-2">your_username</span>
                            {caption ? (
                                <span className="whitespace-pre-wrap">{caption}</span>
                            ) : (
                                <span className="text-slate-400 italic">Caption will appear here...</span>
                            )}
                        </div>
                        <div className="text-xs text-slate-500 mt-2 uppercase">2 HOURS AGO</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
