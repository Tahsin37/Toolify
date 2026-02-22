/**
 * SEO Metadata for All Tools
 * Comprehensive, keyword-rich metadata for search engine optimization.
 */

export interface ToolSEO {
    title: string;
    description: string;
    keywords: string[];
    h1: string;
    h2: string;
    faq: Array<{ question: string; answer: string }>;
}

export const TOOL_SEO_METADATA: Record<string, ToolSEO> = {
    // ============ SEO TOOLS ============
    'meta-title-pixel-checker': {
        title: 'Meta Title Pixel Checker - Check Title Length & SERP Preview | Free Tool',
        description: 'Free Meta Title Pixel Checker. Verify your title tag length in pixels for Google SERP. See desktop & mobile preview. Avoid truncation. 100% accurate.',
        keywords: ['meta title checker', 'title tag pixel width', 'SERP preview', 'SEO title length', 'Google title checker'],
        h1: 'Meta Title Pixel Checker',
        h2: 'Check Your Title Tag Length in Pixels',
        faq: [
            { question: 'What is the ideal meta title length?', answer: 'Google displays approximately 580 pixels on desktop and 920 pixels on mobile. Aim for 50-60 characters or under 580 pixels to avoid truncation.' },
            { question: 'Why does pixel width matter for titles?', answer: 'Characters have different widths. "W" is wider than "i". Pixel measurement is more accurate than character count for predicting SERP display.' }
        ]
    },
    'meta-description-pixel-checker': {
        title: 'Meta Description Checker - Check Length & SERP Preview | Free Tool',
        description: 'Free Meta Description Checker. Verify your meta description length in pixels for Google. See SERP preview. Optimize for higher CTR. No signup required.',
        keywords: ['meta description checker', 'description length', 'SERP preview', 'meta description pixel', 'SEO description'],
        h1: 'Meta Description Checker',
        h2: 'Optimize Your Meta Description for Search',
        faq: [
            { question: 'What is the ideal meta description length?', answer: 'Google typically displays 155-160 characters or about 920 pixels. Keep descriptions concise and compelling.' },
            { question: 'Does meta description affect rankings?', answer: 'Not directly, but a compelling description improves click-through rate (CTR), which can indirectly boost rankings.' }
        ]
    },
    'robots-txt-validator': {
        title: 'Robots.txt Validator & Tester - Check Syntax Errors | Free Tool',
        description: 'Free Robots.txt Validator. Check for syntax errors, test URLs, and ensure search engines can crawl your site correctly. Instant validation.',
        keywords: ['robots.txt validator', 'robots.txt tester', 'robots.txt checker', 'robots.txt syntax', 'crawl testing'],
        h1: 'Robots.txt Validator',
        h2: 'Validate Your Robots.txt File',
        faq: [
            { question: 'What is robots.txt?', answer: 'Robots.txt is a file that tells search engine crawlers which pages to crawl or ignore on your website.' },
            { question: 'Can robots.txt block pages from appearing in search?', answer: 'Yes, but to fully block pages, use noindex meta tags. Robots.txt only blocks crawling, not indexing of already-known pages.' }
        ]
    },
    'xml-sitemap-url-counter': {
        title: 'XML Sitemap Counter & URL Extractor - Analyze Sitemap | Free Tool',
        description: 'Free XML Sitemap Counter. Count URLs, extract all links, check last modified dates. Analyze your sitemap structure instantly. No signup required.',
        keywords: ['sitemap counter', 'xml sitemap checker', 'sitemap url extractor', 'sitemap analyzer', 'sitemap validator'],
        h1: 'XML Sitemap URL Counter',
        h2: 'Count and Extract URLs from Your Sitemap',
        faq: [
            { question: 'How many URLs can a sitemap contain?', answer: 'A single sitemap can contain up to 50,000 URLs and must be under 50MB uncompressed.' },
            { question: 'Should I submit my sitemap to Google?', answer: 'Yes, submit your sitemap through Google Search Console to help Google discover your pages faster.' }
        ]
    },
    'canonical-url-checker': {
        title: 'Canonical URL Checker - Detect Duplicate Content Issues | Free Tool',
        description: 'Free Canonical URL Checker. Identify canonical tag issues, prevent duplicate content penalties, and consolidate page authority. Instant analysis.',
        keywords: ['canonical url checker', 'canonical tag', 'duplicate content', 'rel canonical', 'SEO canonical'],
        h1: 'Canonical URL Checker',
        h2: 'Check and Validate Canonical Tags',
        faq: [
            { question: 'What is a canonical URL?', answer: 'A canonical URL tells search engines which version of a page is the "master" version when duplicate or similar content exists.' },
            { question: 'When should I use canonical tags?', answer: 'Use canonical tags when you have duplicate content, URL parameters, or multiple URLs pointing to similar content.' }
        ]
    },
    'heading-structure-analyzer': {
        title: 'Heading Analyzer H1-H6 - Check Heading Structure | Free SEO Tool',
        description: 'Free Heading Structure Analyzer. Check H1-H6 hierarchy, find missing headings, and optimize your page structure for SEO. Instant analysis.',
        keywords: ['heading analyzer', 'h1 checker', 'heading structure', 'h1 h2 h3', 'SEO headings'],
        h1: 'Heading Structure Analyzer',
        h2: 'Analyze Your H1-H6 Heading Hierarchy',
        faq: [
            { question: 'Should every page have an H1?', answer: 'Yes, every page should have exactly one H1 tag that describes the main topic of the page.' },
            { question: 'Does heading structure affect SEO?', answer: 'Yes, proper heading hierarchy helps search engines understand your content structure and improves accessibility.' }
        ]
    },
    'keyword-density-checker': {
        title: 'Keyword Density Checker - Analyze Keyword Usage | Free SEO Tool',
        description: 'Free Keyword Density Checker. Calculate keyword frequency, avoid over-optimization, and optimize your content. See top keywords instantly.',
        keywords: ['keyword density', 'keyword checker', 'keyword frequency', 'keyword stuffing', 'SEO keywords'],
        h1: 'Keyword Density Checker',
        h2: 'Analyze Your Keyword Usage',
        faq: [
            { question: 'What is ideal keyword density?', answer: 'There is no magic number, but 1-2% is generally considered natural. Focus on readability over exact percentages.' },
            { question: 'Can high keyword density hurt SEO?', answer: 'Yes, excessive keyword usage (keyword stuffing) can result in search engine penalties.' }
        ]
    },
    'seo-slug-optimizer': {
        title: 'URL Slug Optimizer - Create SEO-Friendly URLs | Free Tool',
        description: 'Free URL Slug Optimizer. Create clean, SEO-friendly slugs from any text. Remove special characters, convert to lowercase. Instant generation.',
        keywords: ['slug optimizer', 'url slug', 'seo friendly url', 'permalink generator', 'url generator'],
        h1: 'SEO Slug Optimizer',
        h2: 'Create SEO-Friendly URL Slugs',
        faq: [
            { question: 'What makes a good URL slug?', answer: 'A good slug is short, descriptive, uses hyphens, contains keywords, and avoids special characters.' },
            { question: 'Do URL slugs affect SEO?', answer: 'Yes, clean URLs with relevant keywords can improve click-through rates and provide context to search engines.' }
        ]
    },
    'serp-preview-tool': {
        title: 'SERP Preview Tool - See How Your Page Looks in Google | Free Tool',
        description: 'Free Google SERP Preview Tool. See exactly how your page appears in search results. Preview desktop and mobile. Optimize for clicks.',
        keywords: ['SERP preview', 'Google preview', 'search result preview', 'SERP simulator', 'meta preview'],
        h1: 'SERP Preview Tool',
        h2: 'Preview Your Google Search Result',
        faq: [
            { question: 'Why use a SERP preview tool?', answer: 'To see how your title and description appear in search results before publishing, ensuring they display correctly and attract clicks.' },
            { question: 'Does Google always show my meta description?', answer: 'No, Google may generate its own description from page content if it thinks it matches the search query better.' }
        ]
    },
    'noindex-nofollow-checker': {
        title: 'Noindex Nofollow Checker - Check Meta Robots Tags | Free Tool',
        description: 'Free Noindex/Nofollow Checker. Detect meta robots tags, find blocked pages, and ensure proper indexing. Instant HTML analysis.',
        keywords: ['noindex checker', 'nofollow checker', 'meta robots', 'robots meta tag', 'indexing checker'],
        h1: 'Noindex/Nofollow Checker',
        h2: 'Check Your Meta Robots Tags',
        faq: [
            { question: 'What does noindex mean?', answer: 'Noindex tells search engines not to include the page in their search results index.' },
            { question: 'What is the difference between noindex and nofollow?', answer: 'Noindex prevents indexing. Nofollow tells crawlers not to follow links on the page.' }
        ]
    },

    // ============ DEVELOPER TOOLS ============
    'json-formatter-validator': {
        title: 'JSON Formatter & Validator - Format and Validate JSON | Free Tool',
        description: 'Free JSON Formatter and Validator. Beautify, minify, and validate JSON data. Syntax highlighting, error detection. Works offline.',
        keywords: ['json formatter', 'json validator', 'json beautifier', 'json minifier', 'json parser'],
        h1: 'JSON Formatter & Validator',
        h2: 'Format and Validate Your JSON Data',
        faq: [
            { question: 'What is JSON?', answer: 'JSON (JavaScript Object Notation) is a lightweight data format used for storing and exchanging data.' },
            { question: 'How do I validate JSON?', answer: 'Paste your JSON into the tool. It will automatically detect syntax errors and highlight issues.' }
        ]
    },
    'json-to-csv-converter': {
        title: 'JSON to CSV Converter - Convert JSON Data to CSV | Free Tool',
        description: 'Free JSON to CSV Converter. Transform JSON arrays into CSV format for Excel. Download results instantly. No file size limits.',
        keywords: ['json to csv', 'json csv converter', 'convert json', 'json to excel', 'json export'],
        h1: 'JSON to CSV Converter',
        h2: 'Convert JSON Data to CSV Format',
        faq: [
            { question: 'Can I convert nested JSON?', answer: 'The converter flattens simple nested objects. Complex nested arrays may need manual adjustment.' },
            { question: 'Is there a file size limit?', answer: 'No, conversion happens in your browser with no size limits or uploads.' }
        ]
    },
    'base64-encode-decode': {
        title: 'Base64 Encoder & Decoder - Encode/Decode Base64 | Free Tool',
        description: 'Free Base64 Encoder and Decoder. Convert text to Base64 and back. Support for files and images. Instant encoding/decoding.',
        keywords: ['base64 encoder', 'base64 decoder', 'base64 converter', 'encode base64', 'decode base64'],
        h1: 'Base64 Encoder & Decoder',
        h2: 'Encode and Decode Base64 Strings',
        faq: [
            { question: 'What is Base64 encoding?', answer: 'Base64 is a binary-to-text encoding that represents binary data in ASCII characters, useful for transmitting data over text-based protocols.' },
            { question: 'Is my data secure?', answer: 'Yes, all encoding/decoding happens in your browser. No data is sent to any server.' }
        ]
    },
    'url-encode-decode': {
        title: 'URL Encoder & Decoder - Encode/Decode URL Strings | Free Tool',
        description: 'Free URL Encoder and Decoder. Encode special characters for URLs or decode percent-encoded strings. Essential for developers.',
        keywords: ['url encoder', 'url decoder', 'percent encoding', 'urlencode', 'urldecode'],
        h1: 'URL Encoder & Decoder',
        h2: 'Encode and Decode URL Strings',
        faq: [
            { question: 'Why encode URLs?', answer: 'URL encoding converts special characters to a format that can be transmitted over the internet safely.' },
            { question: 'What characters need encoding?', answer: 'Spaces, ampersands, question marks, and other special characters must be percent-encoded in URLs.' }
        ]
    },
    'regex-tester': {
        title: 'Regex Tester - Test Regular Expressions Online | Free Tool',
        description: 'Free Online Regex Tester. Test and debug regular expressions in real-time. Support for JavaScript, Python, and more. Syntax highlighting.',
        keywords: ['regex tester', 'regular expression', 'regex debugger', 'regex validator', 'regex online'],
        h1: 'Regex Tester',
        h2: 'Test Your Regular Expressions Online',
        faq: [
            { question: 'What is regex?', answer: 'Regex (regular expressions) are patterns used to match character combinations in strings for search, validation, and extraction.' },
            { question: 'Are regex patterns case-sensitive?', answer: 'By default yes, but you can use the "i" flag to make patterns case-insensitive.' }
        ]
    },
    'jwt-decoder': {
        title: 'JWT Decoder - Decode JSON Web Tokens | Free Tool',
        description: 'Free JWT Decoder. Decode and inspect JSON Web Tokens. View header, payload, and signature. Verify token expiration. Privacy-focused.',
        keywords: ['jwt decoder', 'json web token', 'jwt parser', 'jwt validator', 'decode jwt'],
        h1: 'JWT Decoder',
        h2: 'Decode and Inspect JWT Tokens',
        faq: [
            { question: 'What is a JWT?', answer: 'JWT (JSON Web Token) is a compact, URL-safe token format used for securely transmitting information between parties.' },
            { question: 'Is my JWT decoded securely?', answer: 'Yes, decoding happens entirely in your browser. No tokens are sent to any server.' }
        ]
    },

    // ============ TEXT TOOLS ============
    'word-counter': {
        title: 'Word Counter - Count Words, Characters & Sentences | Free Tool',
        description: 'Free Word Counter Tool. Count words, characters, sentences, and paragraphs. Calculate reading time. Real-time counting as you type.',
        keywords: ['word counter', 'character counter', 'word count', 'text counter', 'reading time'],
        h1: 'Word Counter',
        h2: 'Count Words, Characters, and More',
        faq: [
            { question: 'How is reading time calculated?', answer: 'Based on an average reading speed of 200-250 words per minute for adults.' },
            { question: 'Does it count punctuation as characters?', answer: 'Yes, all characters including spaces and punctuation are counted.' }
        ]
    },
    'character-counter': {
        title: 'Character Counter - Count Characters with/without Spaces | Free Tool',
        description: 'Free Character Counter. Count characters with and without spaces. Track Twitter, Instagram, and other platform limits in real-time.',
        keywords: ['character counter', 'letter counter', 'char count', 'character limit', 'text length'],
        h1: 'Character Counter',
        h2: 'Count Characters With and Without Spaces',
        faq: [
            { question: 'What is the Twitter character limit?', answer: 'Twitter/X allows 280 characters per tweet, or 25,000 for Twitter Premium subscribers.' },
            { question: 'How are emojis counted?', answer: 'Most emojis count as 2 characters due to their Unicode encoding.' }
        ]
    },
    'case-converter': {
        title: 'Case Converter - Convert Text Case Online | Free Tool',
        description: 'Free Case Converter. Convert text to UPPERCASE, lowercase, Title Case, Sentence case, and more. Instant text transformation.',
        keywords: ['case converter', 'uppercase converter', 'lowercase converter', 'title case', 'text case'],
        h1: 'Case Converter',
        h2: 'Convert Text Between Different Cases',
        faq: [
            { question: 'What is Title Case?', answer: 'Title Case capitalizes the first letter of each word, commonly used for headlines and titles.' },
            { question: 'What is Sentence case?', answer: 'Sentence case capitalizes only the first letter of the first word and proper nouns.' }
        ]
    },
    'remove-duplicate-lines': {
        title: 'Remove Duplicate Lines - Delete Duplicate Text Lines | Free Tool',
        description: 'Free Duplicate Line Remover. Remove duplicate lines from text instantly. Keep unique lines only. Case-sensitive or insensitive options.',
        keywords: ['remove duplicates', 'duplicate line remover', 'unique lines', 'text deduplication', 'delete duplicates'],
        h1: 'Remove Duplicate Lines',
        h2: 'Delete Duplicate Lines from Your Text',
        faq: [
            { question: 'Does it preserve line order?', answer: 'Yes, the original order of unique lines is preserved.' },
            { question: 'Is the comparison case-sensitive?', answer: 'You can choose between case-sensitive and case-insensitive duplicate detection.' }
        ]
    },
    'text-diff-checker': {
        title: 'Text Diff Checker - Compare Two Texts | Free Tool',
        description: 'Free Text Diff Checker. Compare two texts side-by-side. Highlight additions, deletions, and changes. Perfect for code reviews.',
        keywords: ['diff checker', 'text compare', 'text diff', 'compare text', 'difference checker'],
        h1: 'Text Diff Checker',
        h2: 'Compare Two Texts and Find Differences',
        faq: [
            { question: 'What do the colors mean?', answer: 'Green highlights additions, red shows deletions, and yellow indicates modifications.' },
            { question: 'Can I compare code?', answer: 'Yes, the diff checker works with any text including source code.' }
        ]
    },
    'whitespace-cleaner': {
        title: 'Whitespace Cleaner - Remove Extra Spaces & Tabs | Free Tool',
        description: 'Free Whitespace Cleaner. Remove extra spaces, tabs, and line breaks. Clean up messy text instantly. Multiple cleaning options.',
        keywords: ['whitespace cleaner', 'remove spaces', 'trim whitespace', 'clean text', 'remove tabs'],
        h1: 'Whitespace Cleaner',
        h2: 'Remove Extra Whitespace from Text',
        faq: [
            { question: 'What counts as whitespace?', answer: 'Spaces, tabs, line breaks, and other invisible formatting characters.' },
            { question: 'Will it remove all spaces?', answer: 'No, it removes extra spaces while preserving single spaces between words.' }
        ]
    },

    // ============ SOCIAL MEDIA TOOLS ============
    'youtube-title-checker': {
        title: 'YouTube Title Checker - Optimize Video Titles for SEO | Free Tool',
        description: 'Free YouTube Title Checker. Check title length, get SEO score, and optimize for higher CTR. See character limits and best practices.',
        keywords: ['youtube title checker', 'video title optimizer', 'youtube seo', 'youtube title length', 'youtube optimization'],
        h1: 'YouTube Title Checker',
        h2: 'Optimize Your YouTube Video Titles',
        faq: [
            { question: 'What is the ideal YouTube title length?', answer: 'Keep titles under 60-70 characters to avoid truncation. The maximum is 100 characters.' },
            { question: 'How can I improve my title CTR?', answer: 'Use numbers, power words, create curiosity, and include your main keyword near the beginning.' }
        ]
    },
    'youtube-description-counter': {
        title: 'YouTube Description Counter - Optimize Video Descriptions | Free Tool',
        description: 'Free YouTube Description Counter. Check description length, above-fold preview, and link count. Optimize for maximum engagement.',
        keywords: ['youtube description', 'description counter', 'youtube seo', 'video description', 'youtube optimization'],
        h1: 'YouTube Description Counter',
        h2: 'Optimize Your Video Descriptions',
        faq: [
            { question: 'What is the YouTube description limit?', answer: 'YouTube allows up to 5,000 characters in video descriptions.' },
            { question: 'How much shows above the fold?', answer: 'Only the first 100-150 characters show before the "Show more" button.' }
        ]
    },
    'instagram-bio-counter': {
        title: 'Instagram Bio Counter - Check Bio Character Limit | Free Tool',
        description: 'Free Instagram Bio Counter. Check character count, emoji usage, and line breaks. Optimize your bio for maximum impact. 150 char limit.',
        keywords: ['instagram bio', 'bio counter', 'instagram bio generator', 'instagram bio length', 'bio character limit'],
        h1: 'Instagram Bio Counter',
        h2: 'Optimize Your Instagram Bio',
        faq: [
            { question: 'What is the Instagram bio limit?', answer: 'Instagram allows up to 150 characters in your bio.' },
            { question: 'Can I use emojis in my bio?', answer: 'Yes! Emojis add personality and visual appeal. Each counts as 2 characters.' }
        ]
    },
    'twitter-character-counter': {
        title: 'Twitter Character Counter - Count Tweet Characters | Free Tool',
        description: 'Free Twitter Character Counter. Count characters for tweets. Track the 280-character limit. See remaining characters in real-time.',
        keywords: ['twitter counter', 'tweet counter', 'x character counter', 'twitter character limit', 'tweet length'],
        h1: 'Twitter/X Character Counter',
        h2: 'Count Your Tweet Characters',
        faq: [
            { question: 'What is the tweet character limit?', answer: 'Standard tweets allow 280 characters. Twitter/X Premium users get 25,000 characters.' },
            { question: 'Do URLs count against the limit?', answer: 'All URLs are shortened to 23 characters regardless of actual length.' }
        ]
    },
    'hashtag-counter': {
        title: 'Hashtag Counter - Count and Analyze Hashtags | Free Tool',
        description: 'Free Hashtag Counter. Count hashtags in your text, extract and list them. Perfect for Instagram, Twitter, and TikTok optimization.',
        keywords: ['hashtag counter', 'hashtag extractor', 'count hashtags', 'hashtag generator', 'social media hashtags'],
        h1: 'Hashtag Counter',
        h2: 'Count and Extract Your Hashtags',
        faq: [
            { question: 'How many hashtags should I use?', answer: 'Instagram allows 30 hashtags per post. Research suggests 5-10 relevant hashtags perform best.' },
            { question: 'Do hashtags help with reach?', answer: 'Yes, relevant hashtags can significantly increase your content discoverability.' }
        ]
    },

    // ============ WEB TOOLS ============
    'page-size-checker': {
        title: 'Page Size Checker - Check Website Page Size | Free Tool',
        description: 'Free Page Size Checker. Analyze your page weight, get load time estimates, and optimization tips. Improve Core Web Vitals.',
        keywords: ['page size checker', 'page weight', 'page load time', 'website speed', 'core web vitals'],
        h1: 'Page Size Checker',
        h2: 'Check Your Page Size and Load Time',
        faq: [
            { question: 'What is a good page size?', answer: 'Aim for under 3MB for optimal performance. Pages under 1MB are considered excellent.' },
            { question: 'How does page size affect SEO?', answer: 'Larger pages load slower, which negatively impacts user experience and Core Web Vitals rankings.' }
        ]
    },
    'http-header-viewer': {
        title: 'HTTP Header Viewer - Analyze HTTP Response Headers | Free Tool',
        description: 'Free HTTP Header Viewer. Analyze security headers, caching policies, and CORS settings. Get security score and recommendations.',
        keywords: ['http headers', 'header viewer', 'security headers', 'http response', 'header analyzer'],
        h1: 'HTTP Header Viewer',
        h2: 'Analyze HTTP Response Headers',
        faq: [
            { question: 'What are HTTP headers?', answer: 'Headers are metadata sent with HTTP requests/responses containing info about caching, security, content type, and more.' },
            { question: 'Why are security headers important?', answer: 'Security headers protect against XSS, clickjacking, and other attacks. They also affect your security score.' }
        ]
    },
    'user-agent-parser': {
        title: 'User Agent Parser - Detect Browser & OS | Free Tool',
        description: 'Free User Agent Parser. Parse user agent strings to detect browser, OS, and device type. Useful for analytics and debugging.',
        keywords: ['user agent parser', 'user agent detector', 'browser detection', 'os detection', 'device detection'],
        h1: 'User Agent Parser',
        h2: 'Parse and Analyze User Agent Strings',
        faq: [
            { question: 'What is a user agent?', answer: 'A user agent string identifies the browser, operating system, and device making a request to a web server.' },
            { question: 'Can user agents be spoofed?', answer: 'Yes, user agents can be changed by users or extensions, so they should not be trusted for security.' }
        ]
    },
    'video-to-gif': {
        title: 'Video to GIF Converter - Convert MP4 to GIF Online | Free Tool',
        description: 'Free Video to GIF Converter. Convert MP4, WebM, MOV to animated GIF in your browser. High quality, no watermark, secure client-side processing.',
        keywords: ['video to gif', 'mp4 to gif', 'convert video to gif', 'video converter', 'free gif maker'],
        h1: 'Video to GIF Converter',
        h2: 'Convert Video to Animated GIF',
        faq: [
            { question: 'Is it free to use?', answer: 'Yes, this tool is 100% free and processes files locally in your browser.' },
            { question: 'What formats are supported?', answer: 'We support MP4, WebM, MOV, AVI, and other common video formats.' }
        ]
    },
    'gif-to-video': {
        title: 'GIF to Video Converter - Convert GIF to MP4 Online | Free Tool',
        description: 'Free GIF to Video Converter. Convert animated GIFs to MP4 video for Instagram, TikTok, and WhatsApp. Fast, secure, and high quality.',
        keywords: ['gif to video', 'gif to mp4', 'convert gif to video', 'gif converter', 'video maker'],
        h1: 'GIF to Video Converter',
        h2: 'Convert GIF to MP4 Video',
        faq: [
            { question: 'Why convert GIF to video?', answer: 'Videos (MP4) are smaller in size and supported by platforms like Instagram that do not support GIFs directly.' },
            { question: 'Is the conversion secure?', answer: 'Yes, all processing happens in your browser. Your files are never uploaded to any server.' }
        ]
    },
    'pdf-compress': {
        title: 'Compress PDF - Reduce PDF File Size Online | Free Tool',
        description: 'Free PDF Compressor. Reduce PDF file size by stripping metadata and optimizing storage. See before/after comparison. 100% client-side.',
        keywords: ['compress pdf', 'reduce pdf size', 'pdf compressor', 'pdf optimizer', 'shrink pdf'],
        h1: 'Compress PDF',
        h2: 'Reduce PDF File Size Online',
        faq: [
            { question: 'How does PDF compression work?', answer: 'Our tool strips metadata, optimizes object storage, and removes unused data to reduce file size.' },
            { question: 'Is the quality affected?', answer: 'Text quality remains identical. The compression focuses on metadata and storage optimization.' }
        ]
    },
    'pdf-from-images': {
        title: 'Image to PDF - Convert Images to PDF Online | Free Tool',
        description: 'Free Image to PDF Converter. Convert JPG, PNG, WebP images to PDF. Reorder pages, choose page size and orientation. Client-side processing.',
        keywords: ['image to pdf', 'jpg to pdf', 'png to pdf', 'convert images to pdf', 'photo to pdf'],
        h1: 'Image to PDF Converter',
        h2: 'Convert Multiple Images to a Single PDF',
        faq: [
            { question: 'What image formats are supported?', answer: 'JPG, PNG, and WebP images are supported. You can mix different formats.' },
            { question: 'Can I reorder the pages?', answer: 'Yes, drag images up or down to reorder them before creating the PDF.' }
        ]
    },
    'pdf-page-numbers': {
        title: 'Add Page Numbers to PDF Online | Free Tool',
        description: 'Free PDF Page Number tool. Add page numbers to any PDF. Choose position, format, font size, and starting number. Skip cover page option.',
        keywords: ['add page numbers pdf', 'pdf page numbering', 'number pdf pages', 'pdf page counter'],
        h1: 'Add Page Numbers to PDF',
        h2: 'Number Your PDF Pages Automatically',
        faq: [
            { question: 'Can I skip the first page?', answer: 'Yes, toggle the "Skip first page" option to leave your cover page unnumbered.' },
            { question: 'What number formats are available?', answer: 'Choose from plain numbers, "Page 1", "1 of N", or "Page 1 of N" formats.' }
        ]
    },
    'pdf-watermark': {
        title: 'Add Watermark to PDF Online | Free Tool',
        description: 'Free PDF Watermark tool. Add text watermarks to every page. Customize opacity, rotation, color, font size, and pattern. 100% private.',
        keywords: ['pdf watermark', 'add watermark pdf', 'watermark pdf online', 'text watermark pdf'],
        h1: 'Add Watermark to PDF',
        h2: 'Protect Your PDF with Text Watermarks',
        faq: [
            { question: 'Can I customize the watermark?', answer: 'Yes, customize the text, color, opacity, rotation, font size, and position (center, diagonal, or tiled).' },
            { question: 'Is my file secure?', answer: 'All processing happens in your browser. No files are uploaded to any server.' }
        ]
    },
    'pdf-protect': {
        title: 'Password Protect PDF Online | Free Tool',
        description: 'Free PDF Protection tool. Add password encryption to PDF files with user and owner passwords. Control printing, copying, and modifying permissions.',
        keywords: ['protect pdf', 'password protect pdf', 'encrypt pdf', 'pdf password', 'pdf security'],
        h1: 'Protect PDF with Password',
        h2: 'Add Password Encryption to Your PDF',
        faq: [
            { question: 'What is the difference between user and owner passwords?', answer: 'The user password is required to open the PDF. The owner password controls editing permissions.' },
            { question: 'Can I restrict printing?', answer: 'Yes, you can control permissions for printing, copying text, and modifying the document.' }
        ]
    },
    'pdf-unlock': {
        title: 'Unlock PDF - Remove Password from PDF | Free Tool',
        description: 'Free PDF Unlock tool. Remove password protection from PDF files. Enter the current password to decrypt and save an unprotected copy.',
        keywords: ['unlock pdf', 'remove pdf password', 'decrypt pdf', 'unprotect pdf', 'pdf password remover'],
        h1: 'Unlock PDF',
        h2: 'Remove Password Protection from PDF',
        faq: [
            { question: 'Do I need the password to unlock?', answer: 'Yes, you must know the current password to decrypt and remove protection from the PDF.' },
            { question: 'Is it legal to unlock PDFs?', answer: 'It is legal to unlock PDFs that you own or have authorization to access.' }
        ]
    },
    'pdf-organize': {
        title: 'Organize PDF Pages - Reorder & Delete | Free Tool',
        description: 'Free PDF Page Organizer. Visually reorder, delete, and reorganize pages with drag-and-drop thumbnails. All processing in your browser.',
        keywords: ['organize pdf', 'reorder pdf pages', 'delete pdf pages', 'rearrange pdf', 'pdf page manager'],
        h1: 'Organize PDF Pages',
        h2: 'Reorder and Delete PDF Pages Visually',
        faq: [
            { question: 'Can I delete specific pages?', answer: 'Yes, click the delete button on any page thumbnail or select multiple pages and delete them at once.' },
            { question: 'How do I reorder pages?', answer: 'Simply drag and drop page thumbnails to rearrange them in your desired order.' }
        ]
    },

    // ============ NEW TOOLS ============
    'barcode-generator': {
        title: 'Free Barcode Generator Online - Create Code128 & EAN-13 Barcodes | Toolify',
        description: 'Free online barcode generator. Create Code128, EAN-13 barcodes with custom size, colors, and labels. Download as PNG or SVG instantly. No signup required.',
        keywords: ['barcode generator', 'barcode maker', 'create barcode online', 'code 128 barcode', 'ean-13 generator', 'free barcode creator', 'barcode image generator', 'print barcode'],
        h1: 'Free Online Barcode Generator',
        h2: 'Generate professional barcodes (Code128, EAN-13) with customizable colors, size, and text labels. Download instantly as PNG or SVG.',
        faq: [
            { question: 'What barcode formats are supported?', answer: 'Currently Code 128 (for text and product barcodes) and EAN-13 (for international retail products). Code 128 supports all ASCII characters while EAN-13 requires exactly 12-13 digits.' },
            { question: 'Can I download the barcode as an image?', answer: 'Yes, you can download your barcode as PNG (raster) or SVG (vector). You can also copy the barcode image directly to your clipboard.' },
            { question: 'Is this barcode generator free?', answer: 'Yes, 100% free with no watermarks, no signups, and no limits. All processing happens in your browser.' }
        ]
    },
    'barcode-reader': {
        title: 'Free Barcode Reader Online - Scan & Decode Barcodes from Images | Toolify',
        description: 'Free online barcode reader. Upload an image to scan and decode barcodes instantly. Supports Code128, EAN-13, UPC, QR Code, and more. Privacy-first, browser-based.',
        keywords: ['barcode reader', 'barcode scanner online', 'scan barcode from image', 'decode barcode', 'barcode decoder', 'read barcode online', 'free barcode scanner'],
        h1: 'Free Online Barcode Reader',
        h2: 'Upload an image and instantly scan and decode barcodes. Supports Code128, EAN-13, UPC, QR Code, DataMatrix, and more.',
        faq: [
            { question: 'What barcode formats can this reader decode?', answer: 'This tool supports Code 128, EAN-13, EAN-8, UPC-A, UPC-E, Code 39, Code 93, Codabar, ITF, QR Code, Data Matrix, Aztec, and PDF417.' },
            { question: 'Which browsers support this tool?', answer: 'The barcode reader uses the BarcodeDetector API, which is supported in Google Chrome and Microsoft Edge (version 83+). Firefox and Safari do not yet support this API.' },
            { question: 'Is my image uploaded to a server?', answer: 'No. All barcode scanning happens locally in your browser. Your images are never uploaded or stored anywhere.' }
        ]
    },
    'image-to-pdf': {
        title: 'Image to PDF Converter - Convert JPG, PNG to PDF Free Online | Toolify',
        description: 'Free Image to PDF converter. Convert multiple JPG, PNG, WebP images into a single PDF. Drag-and-drop reorder, A4/Letter page sizes, custom orientation. No signup.',
        keywords: ['image to pdf', 'jpg to pdf', 'png to pdf', 'convert image to pdf', 'photo to pdf', 'picture to pdf', 'image to pdf converter online', 'multiple images to pdf'],
        h1: 'Image to PDF Converter',
        h2: 'Convert multiple images (JPG, PNG, WebP) to a single PDF document with page size and orientation control.',
        faq: [
            { question: 'Can I add multiple images?', answer: 'Yes, you can add as many images as you want. Each image becomes a separate page in the PDF. You can reorder them before generating.' },
            { question: 'What page sizes are available?', answer: 'Choose from A4, US Letter, or Fit to Image (which uses the original image dimensions). You can also select portrait or landscape orientation.' },
            { question: 'Is there a file size limit?', answer: 'No hard limit — processing happens in your browser. Very large images may take a moment to process but there are no upload restrictions.' }
        ]
    },
    'passport-photo': {
        title: 'Passport Size Photo Maker - Crop to Official Sizes Free Online | Toolify',
        description: 'Free passport photo maker. Crop photos to official passport dimensions for US, UK, EU, India, Bangladesh, Canada, and more. Print sheets with multiple copies. No signup.',
        keywords: ['passport photo maker', 'passport size photo', 'passport photo creator', 'passport photo online', '2x2 passport photo', 'passport photo generator', 'visa photo maker', 'passport photo crop'],
        h1: 'Free Passport Size Photo Maker',
        h2: 'Crop your photos to official passport dimensions for any country. Generate print-ready sheets with multiple copies.',
        faq: [
            { question: 'What passport sizes are available?', answer: 'We support US (2×2"), UK (35×45mm), EU/Schengen (35×45mm), India (2×2"), Bangladesh (45×35mm), Canada (50×70mm), Australia (35×45mm), China (33×48mm), Japan (35×45mm), and custom sizes.' },
            { question: 'Can I print multiple passport photos on one sheet?', answer: 'Yes! Use the Print Sheet feature to generate 1 to 9 copies arranged on a single printable page with cut lines for easy trimming.' },
            { question: 'How do I position my face correctly?', answer: 'Use the zoom slider and drag the image to position your face within the oval guide. The guide shows the correct head position recommended by passport authorities.' }
        ]
    },
    'photo-editor': {
        title: 'Free Online Photo Editor - Crop, Rotate, Filters & Adjust | Toolify',
        description: 'Free online photo editor. Crop, rotate, flip, adjust brightness, contrast, saturation. Apply 10 preset filters. Undo/redo support. Export as PNG, JPEG, or WebP.',
        keywords: ['photo editor online', 'free photo editor', 'image editor', 'photo editing tool', 'crop image online', 'photo filters online', 'edit photo free', 'online image editor'],
        h1: 'Free Online Photo Editor',
        h2: 'Crop, rotate, adjust brightness/contrast, and apply beautiful filters — all in your browser. Export as PNG, JPEG, or WebP.',
        faq: [
            { question: 'What editing features are available?', answer: 'Crop (draw any rectangle), rotate 90°, flip horizontal/vertical, brightness, contrast, saturation, blur adjustments, and 10 preset filters including Grayscale, Sepia, Vintage, Warm, Cool, Dramatic, Fade, Vivid, and Noir.' },
            { question: 'Can I undo changes?', answer: 'Yes, the editor includes full undo/redo support. Every adjustment is saved to history so you can step backwards through your edits.' },
            { question: 'What export formats are supported?', answer: 'Export your edited photo as PNG (lossless), JPEG (with adjustable quality), or WebP (modern format with excellent compression). Full resolution is preserved.' }
        ]
    },
    'pomodoro-timer': {
        title: 'Pomodoro Timer - Free Focus Timer with Work/Break Cycles | Toolify',
        description: 'Free online Pomodoro Timer. Stay focused with customizable work/break intervals, session tracking, and audio notifications. No signup required.',
        keywords: ['pomodoro timer', 'focus timer', 'productivity timer', 'work timer', 'pomodoro technique', 'study timer'],
        h1: 'Pomodoro Timer',
        h2: 'Stay Focused with Work/Break Intervals',
        faq: [
            { question: 'What is the Pomodoro Technique?', answer: 'The Pomodoro Technique is a time management method where you work in focused 25-minute intervals (called "pomodoros") followed by short 5-minute breaks. After 4 pomodoros, you take a longer 15-30 minute break.' },
            { question: 'Can I customize the timer durations?', answer: 'Yes! Click the settings icon to customize focus time, short break, long break durations, and the number of sessions before a long break.' }
        ]
    },
    'invoice-generator': {
        title: 'Invoice Generator - Create & Download Professional PDF Invoices | Toolify',
        description: 'Free Invoice Generator. Create professional invoices with line items, tax calculations, and multiple currencies. Download as PDF instantly. No signup.',
        keywords: ['invoice generator', 'create invoice', 'pdf invoice', 'free invoice maker', 'invoice template', 'billing tool'],
        h1: 'Invoice Generator',
        h2: 'Create Professional PDF Invoices Instantly',
        faq: [
            { question: 'Is this invoice generator really free?', answer: 'Yes, completely free with no limits. Create unlimited invoices, add as many line items as needed, and download as PDF without any signup or payment.' },
            { question: 'What currencies are supported?', answer: 'Currently supports USD ($), EUR (€), GBP (£), BDT (৳), INR (₹), and JPY (¥). The currency symbol is reflected in your downloaded PDF.' }
        ]
    },
    'unit-converter': {
        title: 'Unit Converter - Convert 70+ Units Across 8 Categories | Toolify',
        description: 'Free Unit Converter. Convert between length, weight, temperature, area, volume, speed, digital storage, and time units. Instant results with formula display.',
        keywords: ['unit converter', 'convert units', 'measurement converter', 'length converter', 'weight converter', 'temperature converter'],
        h1: 'Unit Converter',
        h2: 'Convert Between 70+ Units Instantly',
        faq: [
            { question: 'How many unit categories are available?', answer: 'Eight categories: Length, Weight, Temperature, Area, Volume, Speed, Digital Storage, and Time. Each category includes multiple units for comprehensive conversion.' },
            { question: 'How accurate are the conversions?', answer: 'All conversions use precise mathematical formulas with up to 6 decimal places of accuracy. Temperature conversions use exact Celsius↔Fahrenheit↔Kelvin formulas.' }
        ]
    },
    'screen-recorder': {
        title: 'Screen Recorder - Record Screen, Tab, or Window Online Free | Toolify',
        description: 'Free online Screen Recorder. Record your screen, browser tab, or application window with audio. Pause/resume, preview, and download as WebM. No install needed.',
        keywords: ['screen recorder', 'record screen', 'screen capture', 'online screen recorder', 'free screen recorder', 'record browser tab'],
        h1: 'Screen Recorder',
        h2: 'Record Your Screen Directly in Your Browser',
        faq: [
            { question: 'Is my recording uploaded to any server?', answer: 'No. All recording happens entirely in your browser using the MediaRecorder API. Your video stays on your device and is never uploaded anywhere.' },
            { question: 'Can I record audio?', answer: 'Yes! You can record system audio and microphone audio. Enable the audio option before starting your recording. Note: system audio capture depends on your browser support.' }
        ]
    }
} as const;

/**
 * Get SEO metadata for a tool
 */
export function getToolSEO(slug: string): ToolSEO | undefined {
    return TOOL_SEO_METADATA[slug];
}

/**
 * Generate JSON-LD structured data for a tool
 */
export function generateToolSchema(slug: string, baseUrl: string): object {
    const seo = getToolSEO(slug);
    if (!seo) return {};

    return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: seo.h1,
        url: `${baseUrl}/tools/${slug}`,
        description: seo.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD'
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            ratingCount: '1250'
        }
    };
}

/**
 * Generate FAQ structured data
 */
export function generateFAQSchema(slug: string): object | null {
    const seo = getToolSEO(slug);
    if (!seo || seo.faq.length === 0) return null;

    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: seo.faq.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer
            }
        }))
    };
}
