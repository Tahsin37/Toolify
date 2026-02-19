'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Download, Upload, FileDescription, RefreshCw } from 'lucide-react';
import { marked } from 'marked';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export function MarkdownToPdf() {
    const [markdown, setMarkdown] = React.useState('# Hello World\n\nWrite your markdown here...');
    const [html, setHtml] = React.useState('');
    const [isGenerating, setIsGenerating] = React.useState(false);
    const previewRef = React.useRef<HTMLDivElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        const parseMarkdown = async () => {
            const parsed = await marked.parse(markdown);
            setHtml(parsed);
        };
        parseMarkdown();
    }, [markdown]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            if (event.target?.result) {
                setMarkdown(event.target.result as string);
            }
        };
        reader.readAsText(file);
    };

    const downloadPdf = async () => {
        if (!previewRef.current) return;
        setIsGenerating(true);

        try {
            const element = previewRef.current;
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [canvas.width, canvas.height] // Custom format to fit content exactly or use A4 and split?
                // Let's use A4 and scale to fit width for better printability
            });

            // A4 size in px (approx 72dpi)
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            // Standard A4 PDF generation
            const standardPdf = new jsPDF('p', 'mm', 'a4');
            const imgWidth = 210; // A4 width in mm
            const pageHeight = 297; // A4 height in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;

            standardPdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                standardPdf.addPage();
                standardPdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            standardPdf.save('document.pdf');
        } catch (error) {
            console.error('PDF Generation Error:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-200px)] min-h-[600px]">
            <div className="flex flex-col gap-4 h-full">
                <Card className="p-4 bg-white border border-slate-200 flex flex-col h-full">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Markdown Input</Label>
                        <div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept=".md,.txt"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                                <Upload className="h-4 w-4 mr-2" /> Load File
                            </Button>
                        </div>
                    </div>
                    <Textarea
                        value={markdown}
                        onChange={(e) => setMarkdown(e.target.value)}
                        className="flex-1 font-mono resize-none p-4"
                        placeholder="# Heading..."
                    />
                </Card>
            </div>

            <div className="flex flex-col gap-4 h-full">
                <Card className="p-4 bg-white border border-slate-200 flex flex-col h-full overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                        <Label>Preview & Export</Label>
                        <Button onClick={downloadPdf} disabled={isGenerating}>
                            {isGenerating ? <RefreshCw className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
                            {isGenerating ? 'Generating...' : 'Download PDF'}
                        </Button>
                    </div>

                    <div className="flex-1 overflow-auto border border-slate-100 rounded-md bg-white p-8 shadow-sm">
                        <div
                            ref={previewRef}
                            className="prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: html }}
                        />
                    </div>
                </Card>
            </div>
        </div>
    );
}
