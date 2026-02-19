'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { BarChart3, BookOpen, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ReadabilityChecker() {
    const [text, setText] = React.useState('');
    const [stats, setStats] = React.useState({
        words: 0,
        sentences: 0,
        syllables: 0,
        characters: 0,
        fleschKincaidEase: 0,
        fleschKincaidGrade: 0,
        gunningFog: 0,
        colemanLiau: 0,
        smogIndex: 0,
        automatedReadabilityIndex: 0,
        consensus: 'N/A'
    });

    const countSyllables = (word: string) => {
        word = word.toLowerCase();
        if (word.length <= 3) return 1;
        word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
        word = word.replace(/^y/, '');
        const syllables = word.match(/[aeiouy]{1,2}/g);
        return syllables ? syllables.length : 1;
    };

    const analyzeText = () => {
        if (!text.trim()) {
            setStats({
                words: 0,
                sentences: 0,
                syllables: 0,
                characters: 0,
                fleschKincaidEase: 0,
                fleschKincaidGrade: 0,
                gunningFog: 0,
                colemanLiau: 0,
                smogIndex: 0,
                automatedReadabilityIndex: 0,
                consensus: 'N/A'
            });
            return;
        }

        const words = text.trim().split(/\s+/);
        const wordCount = words.length;
        const sentences = text.split(/[.!?]+/).filter(Boolean);
        const sentenceCount = Math.max(1, sentences.length);
        const characterCount = text.replace(/\s/g, '').length;

        let syllableCount = 0;
        let complexWords = 0; // Words with 3+ syllables

        words.forEach(word => {
            const s = countSyllables(word);
            syllableCount += s;
            if (s >= 3) complexWords++;
        });

        // Flesch-Kincaid Reading Ease
        // 206.835 - 1.015 * (words/sentences) - 84.6 * (syllables/words)
        const fkEase = 206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllableCount / wordCount);

        // Flesch-Kincaid Grade Level
        // 0.39 * (words/sentences) + 11.8 * (syllables/words) - 15.59
        const fkGrade = 0.39 * (wordCount / sentenceCount) + 11.8 * (syllableCount / wordCount) - 15.59;

        // Gunning Fog
        // 0.4 * ((words/sentences) + 100 * (complexWords/words))
        const gunningFog = 0.4 * ((wordCount / sentenceCount) + 100 * (complexWords / wordCount));

        // Coleman-Liau Index
        // 0.0588 * (chars/100 words) - 0.296 * (sentences/100 words) - 15.8
        const L = (characterCount / wordCount) * 100;
        const S = (sentenceCount / wordCount) * 100;
        const colemanLiau = 0.0588 * L - 0.296 * S - 15.8;

        // SMOG Index
        // 1.043 * sqrt(complexWords * (30/sentences)) + 3.1291
        const smogIndex = 1.043 * Math.sqrt(complexWords * (30 / sentenceCount)) + 3.1291;

        // Automated Readability Index
        // 4.71 * (chars/words) + 0.5 * (words/sentences) - 21.43
        const ari = 4.71 * (characterCount / wordCount) + 0.5 * (wordCount / sentenceCount) - 21.43;

        // Consensus logic simplified
        const grades = [fkGrade, gunningFog, colemanLiau, smogIndex, ari].filter(g => g > 0);
        const avgGrade = grades.reduce((a, b) => a + b, 0) / grades.length;

        let consensus = 'Unknown';
        if (avgGrade < 6) consensus = 'Easy (5th-6th grade)';
        else if (avgGrade < 10) consensus = 'Standard (7th-9th grade)';
        else if (avgGrade < 14) consensus = 'Fairly Difficult (10th-12th grade)';
        else consensus = 'Difficult (College level)';

        setStats({
            words: wordCount,
            sentences: sentenceCount,
            syllables: syllableCount,
            characters: characterCount,
            fleschKincaidEase: Number(fkEase.toFixed(1)),
            fleschKincaidGrade: Number(fkGrade.toFixed(1)),
            gunningFog: Number(gunningFog.toFixed(1)),
            colemanLiau: Number(colemanLiau.toFixed(1)),
            smogIndex: Number(smogIndex.toFixed(1)),
            automatedReadabilityIndex: Number(ari.toFixed(1)),
            consensus
        });
    };

    React.useEffect(() => {
        const timeout = setTimeout(analyzeText, 500); // Debounce
        return () => clearTimeout(timeout);
    }, [text]);

    const getScoreColor = (score: number, type: 'ease' | 'grade') => {
        if (type === 'ease') {
            if (score >= 80) return 'text-emerald-600';
            if (score >= 60) return 'text-blue-600';
            if (score >= 40) return 'text-amber-600';
            return 'text-red-600';
        } else {
            if (score <= 6) return 'text-emerald-600';
            if (score <= 10) return 'text-blue-600';
            if (score <= 14) return 'text-amber-600';
            return 'text-red-600';
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <Label className="mb-4 block">Text to Analyze</Label>
                    <Textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste your text here to analyze its readability..."
                        className="h-[400px] font-serif text-lg leading-relaxed resize-none p-6"
                    />
                    <div className="mt-2 text-xs text-slate-500 flex justify-end">
                        {stats.words} words | {stats.sentences} sentences
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                {/* Main Score */}
                <Card className="p-6 bg-white border border-slate-200 text-center">
                    <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-2">Likely Audience</div>
                    <div className="text-xl font-bold text-slate-900 mb-1">{stats.consensus}</div>
                    <div className="text-xs text-slate-400">Based on aggregate scoring</div>
                </Card>

                <div className="grid grid-cols-1 gap-4">
                    <Card className="p-4 bg-white border border-slate-200 flex justify-between items-center">
                        <div className="text-sm font-medium text-slate-700">Flesch Reading Ease</div>
                        <div className={cn("text-2xl font-bold", getScoreColor(stats.fleschKincaidEase, 'ease'))}>
                            {stats.fleschKincaidEase}
                        </div>
                    </Card>
                    <Card className="p-4 bg-white border border-slate-200 flex justify-between items-center">
                        <div className="text-sm font-medium text-slate-700">Flesch-Kincaid Grade</div>
                        <div className={cn("text-2xl font-bold", getScoreColor(stats.fleschKincaidGrade, 'grade'))}>
                            {stats.fleschKincaidGrade}
                        </div>
                    </Card>
                    <Card className="p-4 bg-white border border-slate-200 flex justify-between items-center">
                        <div className="text-sm font-medium text-slate-700">Gunning Fog</div>
                        <div className={cn("text-2xl font-bold", getScoreColor(stats.gunningFog, 'grade'))}>
                            {stats.gunningFog}
                        </div>
                    </Card>
                    <Card className="p-4 bg-white border border-slate-200 flex justify-between items-center">
                        <div className="text-sm font-medium text-slate-700">Coleman-Liau</div>
                        <div className={cn("text-2xl font-bold", getScoreColor(stats.colemanLiau, 'grade'))}>
                            {stats.colemanLiau}
                        </div>
                    </Card>
                    <Card className="p-4 bg-white border border-slate-200 flex justify-between items-center">
                        <div className="text-sm font-medium text-slate-700">SMOG Index</div>
                        <div className={cn("text-2xl font-bold", getScoreColor(stats.smogIndex, 'grade'))}>
                            {stats.smogIndex}
                        </div>
                    </Card>
                    <Card className="p-4 bg-white border border-slate-200 flex justify-between items-center">
                        <div className="text-sm font-medium text-slate-700">Automated Readability</div>
                        <div className={cn("text-2xl font-bold", getScoreColor(stats.automatedReadabilityIndex, 'grade'))}>
                            {stats.automatedReadabilityIndex}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
