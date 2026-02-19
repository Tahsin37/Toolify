'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, RefreshCw, Settings2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

export function RandomDataGenerator() {
    const [uuids, setUuids] = React.useState<string>('');
    const [uuidCount, setUuidCount] = React.useState(5);
    const [uuidVersion, setUuidVersion] = React.useState('v4');

    const [lorem, setLorem] = React.useState('');
    const [loremType, setLoremType] = React.useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
    const [loremCount, setLoremCount] = React.useState(3);

    const [passwords, setPasswords] = React.useState('');
    const [passLength, setPassLength] = React.useState(12);
    const [passCount, setPassCount] = React.useState(5);
    const [passOptions, setPassOptions] = React.useState({
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: true
    });

    // UUID Generator
    const generateUUID = React.useCallback(() => {
        let result = '';
        for (let i = 0; i < uuidCount; i++) {
            if (uuidVersion === 'v4') {
                result += crypto.randomUUID() + '\n';
            } else {
                result += '00000000-0000-0000-0000-000000000000\n'; // Placeholder for other versions
            }
        }
        setUuids(result.trim());
    }, [uuidCount, uuidVersion]);

    // Lorem Ipsum Generator
    const generateLorem = React.useCallback(() => {
        const words = ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "ut", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "ut", "aliquip", "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "dolor", "in", "reprehenderit", "in", "voluptate", "velit", "esse", "cillum", "dolore", "eu", "fugiat", "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non", "proident", "sunt", "in", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id", "est", "laborum"];

        const generateSentence = () => {
            const length = Math.floor(Math.random() * 10) + 5;
            let sentence = '';
            for (let i = 0; i < length; i++) {
                const word = words[Math.floor(Math.random() * words.length)];
                sentence += (i === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word) + (i === length - 1 ? '.' : ' ');
            }
            return sentence;
        };

        const generateParagraph = () => {
            const length = Math.floor(Math.random() * 5) + 3;
            let paragraph = '';
            for (let i = 0; i < length; i++) {
                paragraph += generateSentence() + ' ';
            }
            return paragraph.trim();
        };

        let result = '';
        if (loremType === 'words') {
            for (let i = 0; i < loremCount; i++) {
                result += words[Math.floor(Math.random() * words.length)] + ' ';
            }
        } else if (loremType === 'sentences') {
            for (let i = 0; i < loremCount; i++) {
                result += generateSentence() + '\n';
            }
        } else {
            for (let i = 0; i < loremCount; i++) {
                result += generateParagraph() + '\n\n';
            }
        }
        setLorem(result.trim());
    }, [loremType, loremCount]);

    // Password Generator
    const generatePasswords = React.useCallback(() => {
        const chars = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };

        let validChars = '';
        if (passOptions.uppercase) validChars += chars.uppercase;
        if (passOptions.lowercase) validChars += chars.lowercase;
        if (passOptions.numbers) validChars += chars.numbers;
        if (passOptions.symbols) validChars += chars.symbols;

        if (!validChars) return;

        let result = '';
        for (let i = 0; i < passCount; i++) {
            let password = '';
            for (let j = 0; j < passLength; j++) {
                password += validChars.charAt(Math.floor(Math.random() * validChars.length));
            }
            result += password + '\n';
        }
        setPasswords(result.trim());
    }, [passCount, passLength, passOptions]);

    React.useEffect(() => {
        generateUUID();
        generateLorem();
        generatePasswords();
    }, [generateUUID, generateLorem, generatePasswords]);

    const copyToClipboard = (text: string) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
    };

    return (
        <Card className="bg-white border border-slate-200">
            <Tabs defaultValue="uuid" className="w-full">
                <div className="p-4 border-b border-slate-200 bg-slate-50">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="uuid">UUIDs</TabsTrigger>
                        <TabsTrigger value="lorem">Lorem Ipsum</TabsTrigger>
                        <TabsTrigger value="passwords">Passwords</TabsTrigger>
                    </TabsList>
                </div>

                {/* UUID Tab */}
                <TabsContent value="uuid" className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Quantity</Label>
                            <Input
                                type="number"
                                min={1}
                                max={100}
                                value={uuidCount}
                                onChange={(e) => setUuidCount(parseInt(e.target.value) || 1)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Version</Label>
                            <Select value={uuidVersion} onValueChange={setUuidVersion}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="v4">Version 4 (Random)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <Button onClick={generateUUID} className="w-full border-indigo-600 text-indigo-600 hover:bg-indigo-50" variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" /> Regenerate UUIDs
                    </Button>
                    <div className="relative">
                        <textarea
                            value={uuids}
                            readOnly
                            className="w-full h-48 p-4 font-mono text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none resize-none"
                        />
                        <Button
                            className="absolute top-2 right-2"
                            size="icon"
                            variant="ghost"
                            onClick={() => copyToClipboard(uuids)}
                        >
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </TabsContent>

                {/* Lorem Ipsum Tab */}
                <TabsContent value="lorem" className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Quantity</Label>
                            <Input
                                type="number"
                                min={1}
                                max={100}
                                value={loremCount}
                                onChange={(e) => setLoremCount(parseInt(e.target.value) || 1)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Type</Label>
                            <Select value={loremType} onValueChange={(v: any) => setLoremType(v)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="paragraphs">Paragraphs</SelectItem>
                                    <SelectItem value="sentences">Sentences</SelectItem>
                                    <SelectItem value="words">Words</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <Button onClick={generateLorem} className="w-full border-indigo-600 text-indigo-600 hover:bg-indigo-50" variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" /> Regenerate Text
                    </Button>
                    <div className="relative">
                        <textarea
                            value={lorem}
                            readOnly
                            className="w-full h-48 p-4 font-serif text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none resize-none"
                        />
                        <Button
                            className="absolute top-2 right-2"
                            size="icon"
                            variant="ghost"
                            onClick={() => copyToClipboard(lorem)}
                        >
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </TabsContent>

                {/* Passwords Tab */}
                <TabsContent value="passwords" className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Quantity</Label>
                            <Input
                                type="number"
                                min={1}
                                max={50}
                                value={passCount}
                                onChange={(e) => setPassCount(parseInt(e.target.value) || 1)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Length</Label>
                            <Input
                                type="number"
                                min={4}
                                max={64}
                                value={passLength}
                                onChange={(e) => setPassLength(parseInt(e.target.value) || 8)}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="uc"
                                checked={passOptions.uppercase}
                                onCheckedChange={(c) => setPassOptions(prev => ({ ...prev, uppercase: !!c }))}
                            />
                            <Label htmlFor="uc">Uppercase (A-Z)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="lc"
                                checked={passOptions.lowercase}
                                onCheckedChange={(c) => setPassOptions(prev => ({ ...prev, lowercase: !!c }))}
                            />
                            <Label htmlFor="lc">Lowercase (a-z)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="nm"
                                checked={passOptions.numbers}
                                onCheckedChange={(c) => setPassOptions(prev => ({ ...prev, numbers: !!c }))}
                            />
                            <Label htmlFor="nm">Numbers (0-9)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="sy"
                                checked={passOptions.symbols}
                                onCheckedChange={(c) => setPassOptions(prev => ({ ...prev, symbols: !!c }))}
                            />
                            <Label htmlFor="sy">Symbols (!@#)</Label>
                        </div>
                    </div>

                    <Button onClick={generatePasswords} className="w-full border-indigo-600 text-indigo-600 hover:bg-indigo-50" variant="outline">
                        <RefreshCw className="h-4 w-4 mr-2" /> Regenerate Passwords
                    </Button>

                    <div className="relative">
                        <textarea
                            value={passwords}
                            readOnly
                            className="w-full h-48 p-4 font-mono text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none resize-none"
                        />
                        <Button
                            className="absolute top-2 right-2"
                            size="icon"
                            variant="ghost"
                            onClick={() => copyToClipboard(passwords)}
                        >
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </TabsContent>
            </Tabs>
        </Card>
    );
}
