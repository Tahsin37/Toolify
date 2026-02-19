'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Globe, ImageIcon, LayoutTemplate } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OgData {
    title: string;
    description: string;
    image: string;
    url: string;
    siteName: string;
}

export function OpenGraphPreview() {
    const [inputMode, setInputMode] = React.useState<'manual' | 'html'>('manual');
    const [data, setData] = React.useState<OgData>({
        title: 'Example Page Title',
        description: 'This is an example description of the page content. It usually spans two or three lines in the preview card.',
        image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80',
        url: 'https://example.com/page-slug',
        siteName: 'Example Site'
    });
    const [htmlInput, setHtmlInput] = React.useState('');

    const parseHtml = () => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlInput, 'text/html');

        const getMeta = (property: string) => {
            return doc.querySelector(`meta[property="${property}"]`)?.getAttribute('content') ||
                doc.querySelector(`meta[name="${property}"]`)?.getAttribute('content') || '';
        };

        setData({
            title: getMeta('og:title') || doc.title || '',
            description: getMeta('og:description') || getMeta('description') || '',
            image: getMeta('og:image') || '',
            url: getMeta('og:url') || '',
            siteName: getMeta('og:site_name') || ''
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <Tabs defaultValue="manual" onValueChange={(v) => setInputMode(v as any)}>
                        <TabsList className="w-full mb-6">
                            <TabsTrigger value="manual" className="flex-1">Manual Input</TabsTrigger>
                            <TabsTrigger value="html" className="flex-1">Paste HTML</TabsTrigger>
                        </TabsList>

                        <TabsContent value="manual" className="space-y-4">
                            <div className="space-y-2">
                                <Label>Title</Label>
                                <Input
                                    value={data.title}
                                    onChange={(e) => setData({ ...data, title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Description</Label>
                                <Textarea
                                    value={data.description}
                                    onChange={(e) => setData({ ...data, description: e.target.value })}
                                    className="h-24"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Image URL</Label>
                                <Input
                                    value={data.image}
                                    onChange={(e) => setData({ ...data, image: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>URL</Label>
                                <Input
                                    value={data.url}
                                    onChange={(e) => setData({ ...data, url: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Site Name</Label>
                                <Input
                                    value={data.siteName}
                                    onChange={(e) => setData({ ...data, siteName: e.target.value })}
                                />
                            </div>
                        </TabsContent>

                        <TabsContent value="html" className="space-y-4">
                            <Textarea
                                placeholder="Paste your HTML head tags here..."
                                className="h-64 font-mono text-sm"
                                value={htmlInput}
                                onChange={(e) => setHtmlInput(e.target.value)}
                            />
                            <Button onClick={parseHtml} className="w-full">Extract Meta Tags</Button>
                        </TabsContent>
                    </Tabs>
                </Card>
            </div>

            {/* Preview Section */}
            <div className="space-y-6">
                <h3 className="text-lg font-medium text-slate-900 flex items-center gap-2">
                    <LayoutTemplate className="h-5 w-5" /> Live Previews
                </h3>

                {/* Facebook Preview */}
                <div className="rounded-lg border border-slate-200 bg-white overflow-hidden max-w-md mx-auto">
                    <div className="bg-[#f0f2f5] p-3 text-xs text-slate-500 font-medium border-b border-slate-200">
                        Facebook Feed
                    </div>
                    {data.image && (
                        <div className="aspect-[1.91/1] w-full bg-slate-100 relative overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={data.image} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div className="p-3 bg-[#f0f2f5]">
                        <div className="text-[12px] text-slate-500 uppercase truncate">
                            {new URL(data.url || 'https://example.com').hostname.toUpperCase()}
                        </div>
                        <div className="font-bold text-[16px] leading-[20px] text-[#050505] mt-1 mb-1 line-clamp-2">
                            {data.title}
                        </div>
                        <div className="text-[14px] leading-[20px] text-[#65676b] line-clamp-1">
                            {data.description}
                        </div>
                    </div>
                </div>

                {/* Twitter Preview (Large Card) */}
                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden max-w-md mx-auto">
                    <div className="bg-[#f7f9f9] p-3 text-xs text-slate-500 font-medium border-b border-slate-200">
                        Twitter Card (Large)
                    </div>
                    {data.image && (
                        <div className="aspect-[2/1] w-full bg-slate-100 relative overflow-hidden border-b border-slate-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={data.image} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div className="p-3">
                        <div className="font-bold text-[15px] text-[#0f1419] mb-0.5 line-clamp-1">
                            {data.title}
                        </div>
                        <div className="text-[14px] text-[#536471] line-clamp-2 mb-1">
                            {data.description}
                        </div>
                        <div className="text-[14px] text-[#536471] flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            {new URL(data.url || 'https://example.com').hostname}
                        </div>
                    </div>
                </div>

                {/* LinkedIn Preview */}
                <div className="rounded-lg border border-slate-200 bg-white overflow-hidden max-w-md mx-auto shadow-sm">
                    <div className="bg-[#f3f2ef] p-3 text-xs text-slate-500 font-medium border-b border-slate-200">
                        LinkedIn Feed
                    </div>
                    {data.image && (
                        <div className="aspect-[1.91/1] w-full bg-slate-100 relative overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={data.image} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <div className="p-3 bg-[#eef3f8]">
                        <div className="font-semibold text-[14px] text-[#191919] line-clamp-2 mb-1">
                            {data.title}
                        </div>
                        <div className="text-[12px] text-[#00000099] truncate">
                            {new URL(data.url || 'https://example.com').hostname}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
