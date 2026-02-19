'use client';

import * as React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Copy, CheckCircle2, RefreshCw, Code2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { handleToolError } from '@/lib/core';

interface SchemaType {
    type: string;
    label: string;
    fields: { key: string; label: string; type: 'text' | 'url' | 'date' | 'textarea' | 'select'; options?: string[]; required?: boolean; placeholder?: string }[];
}

const SUPPORTED_SCHEMAS: SchemaType[] = [
    {
        type: 'Article',
        label: 'Article / Blog Post',
        fields: [
            { key: 'headline', label: 'Headline', type: 'text', required: true, placeholder: 'Article Title' },
            { key: 'image', label: 'Image URL', type: 'url', required: true, placeholder: 'https://example.com/image.jpg' },
            { key: 'authorType', label: 'Author Type', type: 'select', options: ['Person', 'Organization'], required: true },
            { key: 'authorName', label: 'Author Name', type: 'text', required: true, placeholder: 'Jane Doe' },
            { key: 'publisherName', label: 'Publisher Name', type: 'text', required: true, placeholder: 'Organization Name' },
            { key: 'publisherLogo', label: 'Publisher Logo URL', type: 'url', required: true, placeholder: 'https://example.com/logo.png' },
            { key: 'datePublished', label: 'Date Published', type: 'date', required: true },
            { key: 'dateModified', label: 'Date Modified', type: 'date', required: false },
            { key: 'description', label: 'Description', type: 'textarea', required: false, placeholder: 'Short summary of the article' },
        ]
    },
    {
        type: 'BreadcrumbList',
        label: 'Breadcrumb',
        fields: [
            { key: 'items', label: 'Items (One per line: Name, URL)', type: 'textarea', required: true, placeholder: 'Home, https://example.com\nCategory, https://example.com/category' },
        ]
    },
    {
        type: 'FAQPage',
        label: 'FAQ Page',
        fields: [
            { key: 'questions', label: 'Q&A (One per line: Q | A)', type: 'textarea', required: true, placeholder: 'What is SEO? | Search Engine Optimization\nIs it free? | Yes, mostly.' },
        ]
    },
    {
        type: 'LocalBusiness',
        label: 'Local Business',
        fields: [
            { key: 'name', label: 'Business Name', type: 'text', required: true, placeholder: 'My Business' },
            { key: 'image', label: 'Image URL', type: 'url', required: true, placeholder: 'https://example.com/store.jpg' },
            { key: 'telephone', label: 'Telephone', type: 'text', required: false, placeholder: '+1-555-0100' },
            { key: 'addressLocality', label: 'City', type: 'text', required: true, placeholder: 'New York' },
            { key: 'addressRegion', label: 'State/Region', type: 'text', required: true, placeholder: 'NY' },
            { key: 'streetAddress', label: 'Street Address', type: 'text', required: true, placeholder: '123 Main St' },
            { key: 'postalCode', label: 'Postal Code', type: 'text', required: true, placeholder: '10001' },
            { key: 'priceRange', label: 'Price Range', type: 'text', required: false, placeholder: '$$' },
        ]
    },
    {
        type: 'Organization',
        label: 'Organization',
        fields: [
            { key: 'name', label: 'Organization Name', type: 'text', required: true, placeholder: 'Acme Corp' },
            { key: 'url', label: 'Website URL', type: 'url', required: true, placeholder: 'https://example.com' },
            { key: 'logo', label: 'Logo URL', type: 'url', required: true, placeholder: 'https://example.com/logo.png' },
            { key: 'sameAs', label: 'Social Profiles (One per line)', type: 'textarea', required: false, placeholder: 'https://twitter.com/acme\nhttps://facebook.com/acme' },
        ]
    },
    {
        type: 'Product',
        label: 'Product',
        fields: [
            { key: 'name', label: 'Product Name', type: 'text', required: true, placeholder: 'Super Widget' },
            { key: 'image', label: 'Image URL', type: 'url', required: true, placeholder: 'https://example.com/product.jpg' },
            { key: 'description', label: 'Description', type: 'textarea', required: false, placeholder: 'Product description' },
            { key: 'brand', label: 'Brand Name', type: 'text', required: true, placeholder: 'Acme' },
            { key: 'sku', label: 'SKU', type: 'text', required: false, placeholder: 'SW-001' },
            { key: 'price', label: 'Price', type: 'text', required: true, placeholder: '99.99' },
            { key: 'priceCurrency', label: 'Currency', type: 'text', required: true, placeholder: 'USD' },
            { key: 'availability', label: 'Availability', type: 'select', options: ['InStock', 'OutOfStock', 'PreOrder'], required: true },
        ]
    }
];

export function SchemaGenerator() {
    const [selectedSchema, setSelectedSchema] = React.useState<SchemaType>(SUPPORTED_SCHEMAS[0]);
    const [formData, setFormData] = React.useState<Record<string, string>>({});
    const [jsonLd, setJsonLd] = React.useState<string>('');
    const [copied, setCopied] = React.useState(false);

    // Initialize/Reset form when schema changes
    React.useEffect(() => {
        setFormData({});
        setJsonLd('');
    }, [selectedSchema]);

    // Live update JSON-LD
    React.useEffect(() => {
        generateSchema();
    }, [formData, selectedSchema]);

    const handleInputChange = (key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const generateSchema = () => {
        try {
            let schema: any = {
                "@context": "https://schema.org",
                "@type": selectedSchema.type
            };

            const data = formData;

            // Base logic per type
            switch (selectedSchema.type) {
                case 'Article':
                    if (data.headline) schema.headline = data.headline;
                    if (data.image) schema.image = [data.image];
                    if (data.datePublished) schema.datePublished = new Date(data.datePublished).toISOString();
                    if (data.dateModified) schema.dateModified = new Date(data.dateModified).toISOString();
                    if (data.authorName) {
                        schema.author = {
                            "@type": data.authorType || 'Person',
                            "name": data.authorName
                        };
                    }
                    if (data.publisherName) {
                        schema.publisher = {
                            "@type": "Organization",
                            "name": data.publisherName,
                            "logo": {
                                "@type": "ImageObject",
                                "url": data.publisherLogo
                            }
                        };
                    }
                    if (data.description) schema.description = data.description;
                    break;

                case 'BreadcrumbList':
                    if (data.items) {
                        const lines = data.items.split('\n').filter(line => line.trim());
                        schema.itemListElement = lines.map((line, index) => {
                            const [name, item] = line.split(',').map(s => s.trim());
                            if (!name || !item) return null;
                            return {
                                "@type": "ListItem",
                                "position": index + 1,
                                "name": name,
                                "item": item
                            };
                        }).filter(Boolean);
                    }
                    break;

                case 'FAQPage':
                    if (data.questions) {
                        const lines = data.questions.split('\n').filter(line => line.trim());
                        schema.mainEntity = lines.map(line => {
                            const [question, answer] = line.split('|').map(s => s.trim());
                            if (!question || !answer) return null;
                            return {
                                "@type": "Question",
                                "name": question,
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": answer
                                }
                            };
                        }).filter(Boolean);
                    }
                    break;

                case 'LocalBusiness':
                    if (data.name) schema.name = data.name;
                    if (data.image) schema.image = data.image;
                    if (data.telephone) schema.telephone = data.telephone;
                    if (data.priceRange) schema.priceRange = data.priceRange;
                    if (data.streetAddress) {
                        schema.address = {
                            "@type": "PostalAddress",
                            "streetAddress": data.streetAddress,
                            "addressLocality": data.addressLocality,
                            "addressRegion": data.addressRegion,
                            "postalCode": data.postalCode
                        };
                    }
                    break;

                case 'Organization':
                    if (data.name) schema.name = data.name;
                    if (data.url) schema.url = data.url;
                    if (data.logo) schema.logo = data.logo;
                    if (data.sameAs) {
                        schema.sameAs = data.sameAs.split('\n').map(s => s.trim()).filter(Boolean);
                    }
                    break;

                case 'Product':
                    if (data.name) schema.name = data.name;
                    if (data.image) schema.image = [data.image];
                    if (data.description) schema.description = data.description;
                    if (data.brand) {
                        schema.brand = {
                            "@type": "Brand",
                            "name": data.brand
                        };
                    }
                    if (data.sku) schema.sku = data.sku;
                    if (data.price) {
                        schema.offers = {
                            "@type": "Offer",
                            "url": "", // Optional
                            "priceCurrency": data.priceCurrency,
                            "price": data.price,
                            "itemCondition": "https://schema.org/NewCondition",
                            "availability": `https://schema.org/${data.availability}`
                        };
                    }
                    break;
            }

            setJsonLd(JSON.stringify(schema, null, 2));
        } catch (error) {
            handleToolError(error);
            setJsonLd('Error generating Schema JSON.');
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(jsonLd);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="space-y-6">
                <Card className="p-6 bg-white border border-slate-200">
                    <div className="mb-6">
                        <Label htmlFor="schema-type" className="mb-2 block">Choose Schema Type</Label>
                        <select
                            id="schema-type"
                            className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            value={selectedSchema.type}
                            onChange={(e) => {
                                const schema = SUPPORTED_SCHEMAS.find(s => s.type === e.target.value);
                                if (schema) setSelectedSchema(schema);
                            }}
                        >
                            {SUPPORTED_SCHEMAS.map(s => (
                                <option key={s.type} value={s.type}>{s.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-4">
                        {selectedSchema.fields.map((field) => (
                            <div key={field.key}>
                                <Label htmlFor={field.key} className="mb-1.5 block">
                                    {field.label} {field.required && <span className="text-red-500">*</span>}
                                </Label>
                                {field.type === 'textarea' ? (
                                    <Textarea
                                        id={field.key}
                                        placeholder={field.placeholder}
                                        value={formData[field.key] || ''}
                                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                                        className="h-24 resize-y"
                                    />
                                ) : field.type === 'select' ? (
                                    <select
                                        id={field.key}
                                        className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        value={formData[field.key] || field.options?.[0] || ''}
                                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                                    >
                                        {field.options?.map(opt => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <Input
                                        id={field.key}
                                        type={field.type}
                                        placeholder={field.placeholder}
                                        value={formData[field.key] || ''}
                                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Output */}
            <div className="space-y-6">
                <Card className="p-6 bg-slate-900 border-slate-800 text-slate-100 h-full min-h-[500px] flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Code2 className="h-5 w-5 text-indigo-400" />
                            <h3 className="font-semibold text-white">JSON-LD Output</h3>
                        </div>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={copyToClipboard}
                            className="bg-slate-800 hover:bg-slate-700 text-white border-slate-700"
                        >
                            {copied ? <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-400" /> : <Copy className="h-4 w-4 mr-2" />}
                            {copied ? 'Copied' : 'Copy Code'}
                        </Button>
                    </div>

                    <div className="flex-1 relative">
                        {jsonLd && jsonLd !== '{}' ? (
                            <pre className="absolute inset-0 overflow-auto p-4 bg-slate-950 rounded-lg text-sm font-mono text-emerald-400">
                                {jsonLd}
                            </pre>
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-sm">
                                <p>Fill out the form to generate Schema code</p>
                            </div>
                        )}
                    </div>
                    {jsonLd && (
                        <div className="mt-4 p-3 bg-blue-900/20 border border-blue-900/50 rounded-lg flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-blue-300">
                                Paste this code inside the <code>&lt;head&gt;</code> section of your HTML, or use Google Tag Manager to inject it.
                            </p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
