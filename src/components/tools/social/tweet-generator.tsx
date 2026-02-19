'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BarChart2, Heart, Image as ImageIcon, MessageCircle, Repeat2, Share, Smile } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming cn utility

export function TweetGenerator() {
    const [tweet, setTweet] = React.useState('');
    const [name, setName] = React.useState('John Doe');
    const [handle, setHandle] = React.useState('johndoe');
    const [verified, setVerified] = React.useState(true);
    const [image, setImage] = React.useState<string | null>(null);
    const [avatar, setAvatar] = React.useState<string | null>(null);
    const [stats, setStats] = React.useState({
        retweets: 125,
        quotes: 12,
        likes: 540,
        views: '12.5K',
        date: new Date().toLocaleDateString('en-US', { hour: 'numeric', minute: 'numeric', year: 'numeric', month: 'short', day: 'numeric' })
    });
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const avatarInputRef = React.useRef<HTMLInputElement>(null);
    const previewRef = React.useRef<HTMLDivElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'avatar') => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            if (ev.target?.result) {
                if (type === 'image') setImage(ev.target.result as string);
                else setAvatar(ev.target.result as string);
            }
        };
        reader.readAsDataURL(file);
    };

    // Download preview as image would require html2canvas or similar, which I don't have.
    // So I'll just provide the preview.

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Display Name</Label>
                                <input
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Handle (@username)</Label>
                                <input
                                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                    value={handle}
                                    onChange={(e) => setHandle(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Tweet Content</Label>
                            <Textarea
                                value={tweet}
                                onChange={(e) => setTweet(e.target.value)}
                                placeholder="What's happening?"
                                className="resize-none h-32"
                                maxLength={280}
                            />
                            <div className="flex justify-between text-xs text-slate-500">
                                <span>{tweet.length}/280</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <input
                                    type="file"
                                    ref={avatarInputRef}
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleImageUpload(e, 'avatar')}
                                />
                                <Button variant="outline" size="sm" className="w-full" onClick={() => avatarInputRef.current?.click()}>
                                    Upload Avatar
                                </Button>
                            </div>
                            <div>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleImageUpload(e, 'image')}
                                />
                                <Button variant="outline" size="sm" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                    Upload Image
                                </Button>
                            </div>
                        </div>

                        {/* Optional: Stats editing */}
                        <div className="pt-4 border-t border-slate-100">
                            <Label className="mb-2 block">Engagement Stats</Label>
                            <div className="grid grid-cols-3 gap-2">
                                <input
                                    type="number"
                                    className="flex h-8 w-full rounded border border-input px-2 text-xs"
                                    value={stats.retweets}
                                    onChange={(e) => setStats({ ...stats, retweets: parseInt(e.target.value) || 0 })}
                                    placeholder="Retweets"
                                />
                                <input
                                    type="number"
                                    className="flex h-8 w-full rounded border border-input px-2 text-xs"
                                    value={stats.likes}
                                    onChange={(e) => setStats({ ...stats, likes: parseInt(e.target.value) || 0 })}
                                    placeholder="Likes"
                                />
                                <input
                                    className="flex h-8 w-full rounded border border-input px-2 text-xs"
                                    value={stats.views}
                                    onChange={(e) => setStats({ ...stats, views: e.target.value })}
                                    placeholder="Views"
                                />
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="space-y-6 flex flex-col justify-start">
                <Label>Preview</Label>
                <div
                    ref={previewRef}
                    className="bg-white border border-slate-200 rounded-xl p-4 max-w-md mx-auto w-full shadow-sm"
                >
                    {/* Header */}
                    <div className="flex justify-between items-start mb-1">
                        <div className="flex gap-3">
                            <Avatar>
                                <AvatarImage src={avatar || "https://github.com/shadcn.png"} />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <div className="leading-tight">
                                <div className="font-bold text-slate-900 flex items-center gap-1">
                                    {name}
                                    {verified && (
                                        <svg viewBox="0 0 24 24" aria-label="Verified account" className="w-4 h-4 text-blue-500 fill-current">
                                            <g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .495.083.965.238 1.4-1.272.65-2.147 2.02-2.147 3.6 0 1.497.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" /></g>
                                        </svg>
                                    )}
                                </div>
                                <div className="text-slate-500 text-[15px]">@{handle}</div>
                            </div>
                        </div>
                        <div className="text-slate-400">···</div>
                    </div>

                    {/* Content */}
                    <div className="mt-3 text-[15px] text-slate-900 whitespace-pre-wrap leading-normal">
                        {tweet || "Your tweet content will appear here..."}
                    </div>

                    {/* Image */}
                    {image && (
                        <div className="mt-3 rounded-2xl overflow-hidden border border-slate-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={image} alt="Tweet media" className="w-full h-auto object-cover max-h-[500px]" />
                        </div>
                    )}

                    {/* Date/Time */}
                    <div className="mt-3 text-[15px] text-slate-500 border-b border-slate-100 pb-3">
                        {stats.date} · <span className="font-semibold text-slate-900">{stats.views}</span> Views
                    </div>

                    {/* Stats */}
                    <div className="py-3 border-b border-slate-100 flex items-center gap-6 text-[14px]">
                        <div><span className="font-bold text-slate-900">{stats.retweets}</span> <span className="text-slate-500">Retweets</span></div>
                        <div><span className="font-bold text-slate-900">{stats.quotes}</span> <span className="text-slate-500">Quotes</span></div>
                        <div><span className="font-bold text-slate-900">{stats.likes}</span> <span className="text-slate-500">Likes</span></div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 flex justify-around text-slate-500">
                        <MessageCircle className="h-5 w-5 hover:text-blue-500 cursor-pointer" />
                        <Repeat2 className="h-5 w-5 hover:text-green-500 cursor-pointer" />
                        <Heart className="h-5 w-5 hover:text-red-500 cursor-pointer" />
                        <BarChart2 className="h-5 w-5 hover:text-blue-500 cursor-pointer" />
                        <Share className="h-5 w-5 hover:text-blue-500 cursor-pointer" />
                    </div>
                </div>
            </div>
        </div>
    );
}
