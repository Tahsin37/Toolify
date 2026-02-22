/**
 * Tools Index
 * 
 * Central export for all tool functions organized by category.
 */

// SEO Tools
export * from './seo';

// Text Tools
export * from './text';

// Developer Tools
export * from './developer';

// Social Media Tools
export * from './social';

// Web Analysis Tools
export * from './web';

// Tool metadata registry
export const TOOL_REGISTRY = {
    seo: {
        category: 'SEO',
        tools: [
            { id: 'meta-title-checker', name: 'Meta Title Pixel Checker', slug: 'meta-title-pixel-checker' },
            { id: 'meta-description-checker', name: 'Meta Description Pixel Checker', slug: 'meta-description-pixel-checker' },
            { id: 'robots-validator', name: 'Robots.txt Validator', slug: 'robots-txt-validator' },
            { id: 'structured-data-validator', name: 'Structured Data Validator', slug: 'structured-data-validator' },
            { id: 'sitemap-counter', name: 'XML Sitemap URL Counter', slug: 'xml-sitemap-url-counter' },
            { id: 'canonical-checker', name: 'Canonical URL Checker', slug: 'canonical-url-checker' },
            { id: 'heading-analyzer', name: 'H1-H6 Structure Analyzer', slug: 'heading-structure-analyzer' },
            { id: 'keyword-density', name: 'Keyword Density Checker', slug: 'keyword-density-checker' },
            { id: 'image-alt-checker', name: 'Image Alt Text Checker', slug: 'image-alt-text-checker' },
            { id: 'open-graph-preview', name: 'Open Graph Preview', slug: 'open-graph-preview' },
            { id: 'slug-optimizer', name: 'SEO Slug Optimizer', slug: 'seo-slug-optimizer' },
            { id: 'serp-preview', name: 'SERP Preview Tool', slug: 'serp-preview-tool' },
            { id: 'noindex-checker', name: 'Noindex/Nofollow Checker', slug: 'noindex-nofollow-checker' },
            { id: 'seo-checker', name: 'SEO Checker & Score', slug: 'seo-checker' },
            { id: 'schema-generator', name: 'Schema Markup Generator', slug: 'schema-markup-generator' },
        ],
    },
    text: {
        category: 'Text',
        tools: [
            { id: 'word-counter', name: 'Word Counter', slug: 'word-counter' },
            { id: 'character-counter', name: 'Character Counter', slug: 'character-counter' },
            { id: 'case-converter', name: 'Case Converter', slug: 'case-converter' },
            { id: 'duplicate-remover', name: 'Remove Duplicate Lines', slug: 'remove-duplicate-lines' },
            { id: 'diff-checker', name: 'Text Diff Checker', slug: 'text-diff-checker' },
            { id: 'whitespace-cleaner', name: 'Whitespace Cleaner', slug: 'whitespace-cleaner' },
            { id: 'markdown-editor', name: 'Markdown Editor', slug: 'markdown-editor' },
            { id: 'lorem-generator', name: 'Lorem Ipsum Generator', slug: 'lorem-generator' },
            { id: 'readability-checker', name: 'Readability Checker', slug: 'readability-checker' },
            { id: 'emoji-counter', name: 'Emoji Counter', slug: 'emoji-counter' },
        ],
    },
    developer: {
        category: 'Developer',
        tools: [
            { id: 'json-formatter', name: 'JSON Formatter & Validator', slug: 'json-formatter-validator' },
            { id: 'json-csv-converter', name: 'JSON to CSV Converter', slug: 'json-to-csv-converter' },
            { id: 'base64-codec', name: 'Base64 Encode/Decode', slug: 'base64-encode-decode' },
            { id: 'url-codec', name: 'URL Encode/Decode', slug: 'url-encode-decode' },
            { id: 'regex-tester', name: 'Regex Tester', slug: 'regex-tester' },
            { id: 'jwt-decoder', name: 'JWT Decoder', slug: 'jwt-decoder' },
            { id: 'website-analyzer', name: 'Website Analyzer', slug: 'website-analyzer' },
            { id: 'website-safety-checker', name: 'Website Safety Checker', slug: 'website-safety-checker' },
            { id: 'api-request-tester', name: 'API Request Tester', slug: 'api-request-tester' },
            { id: 'websocket-tester', name: 'WebSocket Tester', slug: 'websocket-tester' },
            { id: 'json-diff', name: 'JSON Diff & Compare', slug: 'json-diff' },
            { id: 'color-contrast', name: 'Color Contrast Checker', slug: 'color-contrast-checker' },
        ],
    },
    social: {
        category: 'Social Media',
        tools: [
            { id: 'youtube-title', name: 'YouTube Title Checker', slug: 'youtube-title-checker' },
            { id: 'youtube-description', name: 'YouTube Description Counter', slug: 'youtube-description-counter' },
            { id: 'instagram-bio', name: 'Instagram Bio Counter', slug: 'instagram-bio-counter' },
            { id: 'insta-caption-generator', name: 'Instagram Caption Generator', slug: 'instagram-caption-generator' },
            { id: 'tweet-generator', name: 'Tweet Generator', slug: 'tweet-generator' },
            { id: 'youtube-thumbnail', name: 'YouTube Thumbnail Downloader', slug: 'youtube-thumbnail-downloader' },
            { id: 'social-image-resizer', name: 'Social Media Image Resizer', slug: 'social-image-resizer' },
        ],
    },
    fun: {
        category: 'Fun',
        tools: [
            { id: 'ascii-art-generator', name: 'ASCII Art Generator', slug: 'ascii-art-generator' },
            { id: 'color-blindness-simulator', name: 'Color Blindness Simulator', slug: 'color-blindness-simulator' },
            { id: 'emoji-art-generator', name: 'Emoji Art Generator', slug: 'emoji-art-generator' },
        ],
    },
    web: {
        category: 'Web Analysis',
        tools: [
            { id: 'page-size-checker', name: 'Page Size Checker', slug: 'page-size-checker' },
            { id: 'http-header-viewer', name: 'HTTP Header Viewer', slug: 'http-header-viewer' },
            { id: 'user-agent-parser', name: 'User Agent Parser', slug: 'user-agent-parser' },
        ],
    },
    pdf: {
        category: 'PDF',
        tools: [
            { id: 'pdf-merger', name: 'Merge PDF', slug: 'pdf-merger' },
            { id: 'pdf-splitter', name: 'Split PDF', slug: 'pdf-splitter' },
            { id: 'pdf-rotator', name: 'Rotate PDF', slug: 'pdf-rotator' },
            { id: 'pdf-compress', name: 'Compress PDF', slug: 'pdf-compress' },
            { id: 'pdf-from-images', name: 'Image to PDF', slug: 'pdf-from-images' },
            { id: 'pdf-page-numbers', name: 'Add Page Numbers', slug: 'pdf-page-numbers' },
            { id: 'pdf-watermark', name: 'Add Watermark', slug: 'pdf-watermark' },
            { id: 'pdf-protect', name: 'Protect PDF', slug: 'pdf-protect' },
            { id: 'pdf-unlock', name: 'Unlock PDF', slug: 'pdf-unlock' },
            { id: 'pdf-organize', name: 'Organize Pages', slug: 'pdf-organize' },
            { id: 'doc-to-pdf', name: 'Word to PDF', slug: 'doc-to-pdf' },
            { id: 'pdf-to-doc', name: 'PDF to Word', slug: 'pdf-to-doc' },
            { id: 'pdf-to-image', name: 'PDF to Image', slug: 'pdf-to-image' },
            { id: 'text-to-pdf', name: 'Text to PDF', slug: 'text-to-pdf' },
            { id: 'html-to-pdf', name: 'HTML to PDF', slug: 'html-to-pdf' },
            { id: 'pdf-previewer', name: 'PDF Viewer', slug: 'pdf-previewer' },
            { id: 'pdf-metadata', name: 'PDF Metadata Editor', slug: 'pdf-metadata-editor' },
            { id: 'pdf-redactor', name: 'PDF Redactor', slug: 'pdf-redactor' },
            { id: 'pdf-compare', name: 'PDF Compare', slug: 'pdf-compare' },
            { id: 'pdf-split-text', name: 'Split PDF by Text', slug: 'pdf-split-by-text' },
        ],
    },
    converter: {
        category: 'Converter',
        tools: [
            // Document Converters
            { id: 'csv-to-xlsx', name: 'CSV to Excel Converter', slug: 'csv-to-xlsx' },
            { id: 'xlsx-to-csv', name: 'Excel to CSV Converter', slug: 'xlsx-to-csv' },
            // Audio/Video Converters
            { id: 'power-audio-converter', name: 'Audio Converter', slug: 'power-audio-converter' },
            { id: 'video-to-mp3', name: 'Video to MP3', slug: 'video-to-mp3' },
            { id: 'video-to-gif', name: 'Video to GIF Converter', slug: 'video-to-gif' },
            { id: 'gif-to-video', name: 'GIF to Video Converter', slug: 'gif-to-video' },
            // Image Converters
            { id: 'png-to-jpg', name: 'PNG to JPG Converter', slug: 'png-to-jpg' },
            { id: 'jpg-to-png', name: 'JPG to PNG Converter', slug: 'jpg-to-png' },
            { id: 'svg-to-png', name: 'SVG to PNG Converter', slug: 'svg-to-png' },
            { id: 'image-to-webp', name: 'Image to WebP Converter', slug: 'image-to-webp' },
            { id: 'webp-to-png', name: 'WebP to PNG Converter', slug: 'webp-to-png' },
            { id: 'image-resizer', name: 'Image Resizer', slug: 'image-resizer' },
            { id: 'image-to-base64', name: 'Image to Base64', slug: 'image-to-base64' },
            { id: 'image-compressor', name: 'Image Compressor', slug: 'image-compressor' },
            // Data Converters
            { id: 'csv-to-json', name: 'CSV to JSON Converter', slug: 'csv-to-json' },
            { id: 'json-to-csv', name: 'JSON to CSV Converter', slug: 'json-to-csv' },
            { id: 'markdown-to-html', name: 'Markdown to HTML', slug: 'markdown-to-html' },
            { id: 'html-to-markdown', name: 'HTML to Markdown', slug: 'html-to-markdown' },
            { id: 'xml-to-json', name: 'XML to JSON Converter', slug: 'xml-to-json' },
            { id: 'json-to-xml', name: 'JSON to XML Converter', slug: 'json-to-xml' },
            { id: 'json-to-yaml', name: 'JSON to YAML Converter', slug: 'json-to-yaml' },
            { id: 'svg-to-base64', name: 'SVG to Base64 Converter', slug: 'svg-to-base64' },
            { id: 'svg-optimizer', name: 'SVG Optimizer (Minifier)', slug: 'svg-optimizer' },
            { id: 'markdown-to-pdf', name: 'Markdown to PDF', slug: 'markdown-to-pdf' },
            { id: 'excel-formula-extractor', name: 'Excel Formula Extractor', slug: 'excel-formula-extractor' },
            { id: 'image-to-pdf', name: 'Image to PDF', slug: 'image-to-pdf' },
        ],
    },
    utility: {
        category: 'Utility',
        tools: [
            { id: 'zip-creator', name: 'ZIP Creator', slug: 'power-zip-creator' },
            { id: 'zip-extractor', name: 'ZIP Extractor', slug: 'zip-extractor' },
            { id: 'js-minifier', name: 'JavaScript Minifier', slug: 'js-minifier' },
            { id: 'css-minifier', name: 'CSS Minifier', slug: 'css-minifier' },
            { id: 'html-minifier', name: 'HTML Minifier', slug: 'html-minifier' },
            { id: 'code-beautifier', name: 'Code Beautifier', slug: 'code-beautifier' },
            { id: 'qr-generator', name: 'QR Code Generator', slug: 'qr-generator' },
            { id: 'qr-reader', name: 'QR Code Reader', slug: 'qr-reader' },
            { id: 'color-picker', name: 'Color Picker & Converter', slug: 'color-picker' },
            { id: 'image-color-picker', name: 'Image Color Picker', slug: 'image-color-picker' },
            { id: 'image-filters', name: 'Image Filters & Effects', slug: 'image-filters' },
            { id: 'color-palette', name: 'Color Palette Generator', slug: 'color-palette' },
            { id: 'password-generator', name: 'Password Generator', slug: 'password-generator' },
            { id: 'hash-generator', name: 'Hash Generator', slug: 'hash-generator' },
            { id: 'random-data-generator', name: 'Random Data Generator', slug: 'random-data-generator' },
            { id: 'local-file-explorer', name: 'Local File Explorer', slug: 'local-file-explorer' },
            { id: 'qr-batch-generator', name: 'Batch QR Generator', slug: 'qr-batch-generator' },
            { id: 'favicon-generator', name: 'Favicon Generator', slug: 'favicon-generator' },
            { id: 'keyboard-tester', name: 'Keyboard Tester', slug: 'keyboard-tester' },
            { id: 'typing-test', name: 'Typing Speed Test', slug: 'typing-test' },
            { id: 'barcode-generator', name: 'Barcode Generator', slug: 'barcode-generator' },
            { id: 'barcode-reader', name: 'Barcode Reader', slug: 'barcode-reader' },
            { id: 'passport-photo', name: 'Passport Size Photo Maker', slug: 'passport-photo' },
            { id: 'photo-editor', name: 'Photo Editor', slug: 'photo-editor' },
            { id: 'pomodoro-timer', name: 'Pomodoro Timer', slug: 'pomodoro-timer' },
            { id: 'invoice-generator', name: 'Invoice Generator', slug: 'invoice-generator' },
            { id: 'unit-converter', name: 'Unit Converter', slug: 'unit-converter' },
            { id: 'screen-recorder', name: 'Screen Recorder', slug: 'screen-recorder' },
        ],
    },
    preview: {
        category: 'File Preview',
        tools: [
            { id: '3d-model-viewer', name: '3D Model Viewer', slug: '3d-model-viewer' },
            { id: 'font-previewer', name: 'Font Previewer', slug: 'font-previewer' },
            { id: 'csv-previewer', name: 'CSV Previewer', slug: 'csv-previewer' },
            { id: 'xlsx-previewer', name: 'Excel Previewer', slug: 'xlsx-previewer' },
            { id: 'json-previewer', name: 'JSON Previewer', slug: 'json-previewer' },
            { id: 'markdown-previewer', name: 'Markdown Previewer', slug: 'markdown-previewer' },
            { id: 'image-previewer', name: 'Image Previewer', slug: 'image-previewer' },
        ],
    },
} as const;

/**
 * Get all tools as flat array
 */
export function getAllTools(): Array<{
    id: string;
    name: string;
    slug: string;
    category: string;
}> {
    const tools: Array<{ id: string; name: string; slug: string; category: string }> = [];

    for (const [, categoryData] of Object.entries(TOOL_REGISTRY)) {
        for (const tool of categoryData.tools) {
            tools.push({
                ...tool,
                category: categoryData.category,
            });
        }
    }

    return tools;
}

/**
 * Get tool by slug
 */
export function getToolBySlug(slug: string): {
    id: string;
    name: string;
    slug: string;
    category: string;
} | undefined {
    for (const [, categoryData] of Object.entries(TOOL_REGISTRY)) {
        const tool = categoryData.tools.find(t => t.slug === slug);
        if (tool) {
            return {
                ...tool,
                category: categoryData.category,
            };
        }
    }
    return undefined;
}

/**
 * Get tools by category
 */
export function getToolsByCategory(categoryKey: keyof typeof TOOL_REGISTRY): Array<{
    id: string;
    name: string;
    slug: string;
}> {
    return [...TOOL_REGISTRY[categoryKey].tools];
}
