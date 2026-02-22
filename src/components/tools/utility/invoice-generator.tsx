'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { FileText, Plus, Trash2, Download } from 'lucide-react';

interface LineItem {
    id: string;
    description: string;
    quantity: number;
    rate: number;
}

export function InvoiceGenerator() {
    const [from, setFrom] = React.useState({ name: '', email: '', address: '' });
    const [to, setTo] = React.useState({ name: '', email: '', address: '' });
    const [invoiceNumber, setInvoiceNumber] = React.useState('INV-001');
    const [invoiceDate, setInvoiceDate] = React.useState(new Date().toISOString().split('T')[0]);
    const [dueDate, setDueDate] = React.useState('');
    const [items, setItems] = React.useState<LineItem[]>([
        { id: '1', description: '', quantity: 1, rate: 0 },
    ]);
    const [taxRate, setTaxRate] = React.useState(0);
    const [currency, setCurrency] = React.useState('$');
    const [notes, setNotes] = React.useState('');

    const addItem = () => {
        setItems([...items, { id: Math.random().toString(36).slice(2), description: '', quantity: 1, rate: 0 }]);
    };

    const removeItem = (id: string) => {
        if (items.length > 1) setItems(items.filter((i) => i.id !== id));
    };

    const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
        setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
    };

    const subtotal = items.reduce((sum, i) => sum + i.quantity * i.rate, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;

    const downloadPdf = async () => {
        const { PDFDocument, rgb, StandardFonts } = await import('pdf-lib');
        const doc = await PDFDocument.create();
        const page = doc.addPage([595, 842]); // A4
        const font = await doc.embedFont(StandardFonts.Helvetica);
        const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
        const { width, height } = page.getSize();

        let y = height - 50;
        const left = 50;
        const right = width - 50;

        // Title
        page.drawText('INVOICE', { x: left, y, font: fontBold, size: 28, color: rgb(0.2, 0.2, 0.2) });
        page.drawText(invoiceNumber, { x: right - font.widthOfTextAtSize(invoiceNumber, 12), y: y + 5, font, size: 12, color: rgb(0.5, 0.5, 0.5) });
        y -= 40;

        // From / To
        page.drawText('From:', { x: left, y, font: fontBold, size: 10, color: rgb(0.4, 0.4, 0.4) });
        page.drawText('To:', { x: 300, y, font: fontBold, size: 10, color: rgb(0.4, 0.4, 0.4) });
        y -= 15;
        if (from.name) { page.drawText(from.name, { x: left, y, font: fontBold, size: 11 }); page.drawText(to.name, { x: 300, y, font: fontBold, size: 11 }); y -= 14; }
        if (from.email) { page.drawText(from.email, { x: left, y, font, size: 9, color: rgb(0.4, 0.4, 0.4) }); page.drawText(to.email, { x: 300, y, font, size: 9, color: rgb(0.4, 0.4, 0.4) }); y -= 14; }
        if (from.address) { page.drawText(from.address, { x: left, y, font, size: 9, color: rgb(0.4, 0.4, 0.4) }); page.drawText(to.address, { x: 300, y, font, size: 9, color: rgb(0.4, 0.4, 0.4) }); y -= 14; }

        y -= 20;
        // Dates
        page.drawText(`Date: ${invoiceDate}`, { x: left, y, font, size: 10 });
        if (dueDate) page.drawText(`Due: ${dueDate}`, { x: 300, y, font, size: 10 });
        y -= 30;

        // Table header
        page.drawRectangle({ x: left, y: y - 5, width: right - left, height: 22, color: rgb(0.95, 0.95, 0.97) });
        page.drawText('Description', { x: left + 8, y: y, font: fontBold, size: 9, color: rgb(0.3, 0.3, 0.3) });
        page.drawText('Qty', { x: 340, y: y, font: fontBold, size: 9, color: rgb(0.3, 0.3, 0.3) });
        page.drawText('Rate', { x: 400, y: y, font: fontBold, size: 9, color: rgb(0.3, 0.3, 0.3) });
        page.drawText('Amount', { x: 475, y: y, font: fontBold, size: 9, color: rgb(0.3, 0.3, 0.3) });
        y -= 25;

        // Items
        for (const item of items) {
            const amount = item.quantity * item.rate;
            page.drawText(item.description || '—', { x: left + 8, y, font, size: 10 });
            page.drawText(String(item.quantity), { x: 340, y, font, size: 10 });
            page.drawText(`${currency}${item.rate.toFixed(2)}`, { x: 400, y, font, size: 10 });
            page.drawText(`${currency}${amount.toFixed(2)}`, { x: 475, y, font, size: 10 });
            y -= 20;
        }

        y -= 10;
        page.drawLine({ start: { x: 350, y: y + 5 }, end: { x: right, y: y + 5 }, thickness: 0.5, color: rgb(0.8, 0.8, 0.8) });
        y -= 5;
        page.drawText('Subtotal:', { x: 400, y, font, size: 10 });
        page.drawText(`${currency}${subtotal.toFixed(2)}`, { x: 475, y, font, size: 10 });
        y -= 18;
        if (taxRate > 0) {
            page.drawText(`Tax (${taxRate}%):`, { x: 400, y, font, size: 10 });
            page.drawText(`${currency}${tax.toFixed(2)}`, { x: 475, y, font, size: 10 });
            y -= 18;
        }
        page.drawText('Total:', { x: 400, y, font: fontBold, size: 12 });
        page.drawText(`${currency}${total.toFixed(2)}`, { x: 475, y, font: fontBold, size: 12, color: rgb(0.25, 0.25, 0.85) });

        // Notes
        if (notes) {
            y -= 40;
            page.drawText('Notes:', { x: left, y, font: fontBold, size: 10, color: rgb(0.4, 0.4, 0.4) });
            y -= 15;
            page.drawText(notes.slice(0, 200), { x: left, y, font, size: 9, color: rgb(0.5, 0.5, 0.5) });
        }

        const pdfBytes = await doc.save();
        const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
        const link = document.createElement('a');
        link.download = `${invoiceNumber}.pdf`;
        link.href = URL.createObjectURL(blob);
        link.click();
        URL.revokeObjectURL(link.href);
    };

    const inputClass = 'w-full h-9 rounded-lg border border-slate-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400';

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                    <FileText className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Invoice Generator</h2>
                    <p className="text-sm text-slate-500">Create professional invoices and download as PDF</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* From */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                    <Label className="text-sm font-semibold text-slate-700">From (Your Details)</Label>
                    <input placeholder="Your name / company" value={from.name} onChange={(e) => setFrom({ ...from, name: e.target.value })} className={inputClass} />
                    <input placeholder="Email" value={from.email} onChange={(e) => setFrom({ ...from, email: e.target.value })} className={inputClass} />
                    <input placeholder="Address" value={from.address} onChange={(e) => setFrom({ ...from, address: e.target.value })} className={inputClass} />
                </div>

                {/* To */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                    <Label className="text-sm font-semibold text-slate-700">Bill To (Client)</Label>
                    <input placeholder="Client name / company" value={to.name} onChange={(e) => setTo({ ...to, name: e.target.value })} className={inputClass} />
                    <input placeholder="Email" value={to.email} onChange={(e) => setTo({ ...to, email: e.target.value })} className={inputClass} />
                    <input placeholder="Address" value={to.address} onChange={(e) => setTo({ ...to, address: e.target.value })} className={inputClass} />
                </div>
            </div>

            {/* Invoice Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                    <Label className="text-xs text-slate-500 mb-1 block">Invoice #</Label>
                    <input value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <Label className="text-xs text-slate-500 mb-1 block">Date</Label>
                    <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <Label className="text-xs text-slate-500 mb-1 block">Due Date</Label>
                    <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputClass} />
                </div>
                <div>
                    <Label className="text-xs text-slate-500 mb-1 block">Currency</Label>
                    <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={inputClass}>
                        <option value="$">$ USD</option>
                        <option value="€">€ EUR</option>
                        <option value="£">£ GBP</option>
                        <option value="৳">৳ BDT</option>
                        <option value="₹">₹ INR</option>
                        <option value="¥">¥ JPY</option>
                    </select>
                </div>
            </div>

            {/* Line Items */}
            <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-700">Line Items</Label>
                <div className="hidden sm:grid grid-cols-12 gap-2 text-xs font-medium text-slate-500 px-1">
                    <div className="col-span-5">Description</div>
                    <div className="col-span-2">Quantity</div>
                    <div className="col-span-2">Rate</div>
                    <div className="col-span-2">Amount</div>
                    <div className="col-span-1"></div>
                </div>
                {items.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                        <input
                            placeholder="Item description"
                            value={item.description}
                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                            className={`${inputClass} col-span-12 sm:col-span-5`}
                        />
                        <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))}
                            className={`${inputClass} col-span-4 sm:col-span-2`}
                        />
                        <input
                            type="number"
                            min={0}
                            step={0.01}
                            value={item.rate}
                            onChange={(e) => updateItem(item.id, 'rate', Number(e.target.value))}
                            className={`${inputClass} col-span-4 sm:col-span-2`}
                        />
                        <div className="col-span-3 sm:col-span-2 text-sm font-medium text-slate-700 px-2">
                            {currency}{(item.quantity * item.rate).toFixed(2)}
                        </div>
                        <button
                            onClick={() => removeItem(item.id)}
                            className="col-span-1 p-2 rounded-lg hover:bg-red-50 transition-colors text-slate-400 hover:text-red-500"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                ))}
                <Button variant="outline" size="sm" onClick={addItem}>
                    <Plus className="h-4 w-4 mr-1" /> Add Item
                </Button>
            </div>

            {/* Tax & Total */}
            <div className="flex flex-col items-end gap-2 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-4 text-sm">
                    <span className="text-slate-500">Subtotal:</span>
                    <span className="font-medium w-28 text-right">{currency}{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                    <span className="text-slate-500">Tax (%):</span>
                    <input type="number" min={0} max={100} value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="w-16 h-8 rounded border border-slate-200 px-2 text-sm text-center" />
                    <span className="font-medium w-28 text-right">{currency}{tax.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-4 text-lg pt-2 border-t border-slate-200 mt-1">
                    <span className="font-semibold text-slate-700">Total:</span>
                    <span className="font-bold text-indigo-600 w-28 text-right">{currency}{total.toFixed(2)}</span>
                </div>
            </div>

            {/* Notes */}
            <div>
                <Label className="text-xs text-slate-500 mb-1 block">Notes (optional)</Label>
                <textarea
                    rows={2}
                    placeholder="Payment terms, bank details, thank you message..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none"
                />
            </div>

            {/* Download */}
            <Button variant="primary" onClick={downloadPdf} className="w-full h-12 text-base">
                <Download className="h-5 w-5 mr-2" />
                Download Invoice PDF
            </Button>
        </div>
    );
}
