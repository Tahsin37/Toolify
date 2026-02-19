'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download, ExternalLink, Image as ImageIcon, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export function YouTubeThumbnailDownloader() {
    const [url, setUrl] = React.useState('');
    const [videoId, setVideoId] = React.useState<string | null>(null);

    const extractVideoId = (input: string) => {
        const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
        const match = input.match(regex);
        return match ? match[1] : null;
    };

    const handleSearch = () => {
        const id = extractVideoId(url);
        if (id) {
            setVideoId(id);
        } else {
            setVideoId(null);
            // Could add toast error here
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const downloadImage = async (imageUrl: string, fileName: string) => {
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed', error);
            window.open(imageUrl, '_blank');
        }
    };

    const thumbnails = videoId ? [
        { label: 'Max Resolution (1280x720)', key: 'maxresdefault', width: 1280, height: 720 },
        { label: 'Standard (640x480)', key: 'sddefault', width: 640, height: 480 },
        { label: 'High Quality (480x360)', key: 'hqdefault', width: 480, height: 360 },
        { label: 'Medium Quality (320x180)', key: 'mqdefault', width: 320, height: 180 },
    ] : [];

    return (
        <div className="space-y-8">
            <Card className="p-8 bg-white border border-slate-200">
                <div className="max-w-2xl mx-auto space-y-4">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-slate-900">YouTube Thumbnail Downloader</h2>
                        <p className="text-slate-500">Enter a YouTube video URL to view and download its thumbnails.</p>
                    </div>
                    <div className="flex gap-2">
                        <Input
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="https://www.youtube.com/watch?v=..."
                            className="flex-1"
                        />
                        <Button onClick={handleSearch} className="bg-red-600 hover:bg-red-700">
                            <Search className="h-4 w-4 mr-2" /> Get Thumbnails
                        </Button>
                    </div>
                </div>
            </Card>

            {videoId && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {thumbnails.map((thumb) => {
                        const imgUrl = `https://img.youtube.com/vi/${videoId}/${thumb.key}.jpg`;
                        return (
                            <Card key={thumb.key} className="p-4 bg-white border border-slate-200 flex flex-col">
                                <div className="mb-3 flex justify-between items-center">
                                    <Label className="font-semibold">{thumb.label}</Label>
                                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                        {thumb.width}x{thumb.height}
                                    </span>
                                </div>
                                <div className="relative aspect-video bg-slate-100 rounded-lg overflow-hidden mb-4 group cursor-pointer border border-slate-200" onClick={() => window.open(imgUrl, '_blank')}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={imgUrl}
                                        alt={thumb.label}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`; // Fallback
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <ExternalLink className="text-white drop-shadow-md h-8 w-8" />
                                    </div>
                                </div>
                                <Button
                                    className="w-full mt-auto"
                                    variant="outline"
                                    onClick={() => downloadImage(imgUrl, `youtube-thumbnail-${videoId}-${thumb.key}.jpg`)}
                                >
                                    <Download className="h-4 w-4 mr-2" /> Download
                                </Button>
                            </Card>
                        );
                    })}
                </div>
            )}

            {!videoId && url && !extractVideoId(url) && (
                <div className="text-center text-slate-500 py-12">
                    <p>Invalid YouTube URL. Please check the link and try again.</p>
                </div>
            )}
        </div>
    );
}
