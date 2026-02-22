'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { Card } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

/* 
 * Tool Registry Component
 * Dynamically imports the correct tool component based on the slug.
 */

// SEO Tools
const SchemaGenerator = dynamic(() => import('@/components/tools/seo/schema-generator').then(mod => mod.SchemaGenerator), {
    loading: () => <ToolLoading />,
});

const MetaTitleChecker = dynamic(() => import('@/components/tools/seo/meta-title-checker').then(mod => mod.MetaTitleChecker), {
    loading: () => <ToolLoading />,
});

const MetaDescriptionChecker = dynamic(() => import('@/components/tools/seo/meta-description-checker').then(mod => mod.MetaDescriptionChecker), {
    loading: () => <ToolLoading />,
});

const RobotsValidator = dynamic(() => import('@/components/tools/seo/robots-validator').then(mod => mod.RobotsValidator), {
    loading: () => <ToolLoading />,
});

const StructuredDataValidator = dynamic(() => import('@/components/tools/seo/structured-data-validator').then(mod => mod.StructuredDataValidator), {
    loading: () => <ToolLoading />,
});

const CanonicalChecker = dynamic(() => import('@/components/tools/seo/canonical-checker').then(mod => mod.CanonicalChecker), {
    loading: () => <ToolLoading />,
});

const ImageAltChecker = dynamic(() => import('@/components/tools/seo/image-alt-checker').then(mod => mod.ImageAltChecker), {
    loading: () => <ToolLoading />,
});

const OpenGraphPreview = dynamic(() => import('@/components/tools/seo/og-preview').then(mod => mod.OpenGraphPreview), {
    loading: () => <ToolLoading />,
});

const HeadingAnalyzer = dynamic(() => import('@/components/tools/seo/heading-analyzer').then(mod => mod.HeadingAnalyzer), {
    loading: () => <ToolLoading />,
});

const KeywordDensity = dynamic(() => import('@/components/tools/seo/keyword-density').then(mod => mod.KeywordDensity), {
    loading: () => <ToolLoading />,
});

const SeoChecker = dynamic(() => import('@/components/tools/seo/seo-checker').then(mod => mod.SeoChecker), {
    loading: () => <ToolLoading />,
});

const SlugOptimizer = dynamic(() => import('@/components/tools/seo/slug-optimizer').then(mod => mod.SlugOptimizer), {
    loading: () => <ToolLoading />,
});

const SerpPreview = dynamic(() => import('@/components/tools/seo/serp-preview').then(mod => mod.SerpPreview), {
    loading: () => <ToolLoading />,
});

const NoindexChecker = dynamic(() => import('@/components/tools/seo/noindex-checker').then(mod => mod.NoindexChecker), {
    loading: () => <ToolLoading />,
});

const SitemapCounter = dynamic(() => import('@/components/tools/seo/sitemap-counter').then(mod => mod.SitemapCounter), {
    loading: () => <ToolLoading />,
});

const WebsiteAnalyzer = dynamic(() => import('@/components/tools/seo/website-analyzer').then(mod => mod.WebsiteAnalyzer), {
    loading: () => <ToolLoading />,
});

const ApiRequestTester = dynamic(() => import('@/components/tools/developer/api-tester').then(mod => mod.ApiRequestTester), {
    loading: () => <ToolLoading />,
});

const WebSocketTester = dynamic(() => import('@/components/tools/developer/websocket-tester').then(mod => mod.WebSocketTester), {
    loading: () => <ToolLoading />,
});

const JsonDiff = dynamic(() => import('@/components/tools/developer/json-diff').then(mod => mod.JsonDiff), {
    loading: () => <ToolLoading />,
});

const ColorContrastChecker = dynamic(() => import('@/components/tools/developer/color-contrast').then(mod => mod.ColorContrastChecker), {
    loading: () => <ToolLoading />,
});

const WebsiteSafetyChecker = dynamic(() => import('@/components/tools/seo/website-safety-checker').then(mod => mod.WebsiteSafetyChecker), {
    loading: () => <ToolLoading />,
});

// Developer Tools
const JsonFormatter = dynamic(() => import('@/components/tools/developer/json-formatter').then(mod => mod.JsonFormatter), {
    loading: () => <ToolLoading />,
});

const Base64Codec = dynamic(() => import('@/components/tools/developer/base64-codec').then(mod => mod.Base64Codec), {
    loading: () => <ToolLoading />,
});

const UrlCodec = dynamic(() => import('@/components/tools/developer/url-codec').then(mod => mod.UrlCodec), {
    loading: () => <ToolLoading />,
});

const RegexTester = dynamic(() => import('@/components/tools/developer/regex-tester').then(mod => mod.RegexTester), {
    loading: () => <ToolLoading />,
});

const JwtDecoder = dynamic(() => import('@/components/tools/developer/jwt-decoder').then(mod => mod.JwtDecoder), {
    loading: () => <ToolLoading />,
});

const JsonCsvConverter = dynamic(() => import('@/components/tools/developer/json-csv-converter').then(mod => mod.JsonCsvConverter), {
    loading: () => <ToolLoading />,
});

// Text Tools
const WordCounter = dynamic(() => import('@/components/tools/text/word-counter').then(mod => mod.WordCounter), {
    loading: () => <ToolLoading />,
});

const CaseConverter = dynamic(() => import('@/components/tools/text/case-converter').then(mod => mod.CaseConverter), {
    loading: () => <ToolLoading />,
});

const CharacterCounter = dynamic(() => import('@/components/tools/text/character-counter').then(mod => mod.CharacterCounter), {
    loading: () => <ToolLoading />,
});

const DiffChecker = dynamic(() => import('@/components/tools/text/diff-checker').then(mod => mod.DiffChecker), {
    loading: () => <ToolLoading />,
});

const DuplicateRemover = dynamic(() => import('@/components/tools/text/duplicate-remover').then(mod => mod.DuplicateRemover), {
    loading: () => <ToolLoading />,
});

const WhitespaceCleaner = dynamic(() => import('@/components/tools/text/whitespace-cleaner').then(mod => mod.WhitespaceCleaner), {
    loading: () => <ToolLoading />,
});

// Social Tools
const HashtagCounter = dynamic(() => import('@/components/tools/social/hashtag-counter').then(mod => mod.HashtagCounter), {
    loading: () => <ToolLoading />,
});

const TwitterCounter = dynamic(() => import('@/components/tools/social/twitter-counter').then(mod => mod.TwitterCounter), {
    loading: () => <ToolLoading />,
});

const InstagramBioChecker = dynamic(() => import('@/components/tools/social/instagram-bio').then(mod => mod.InstagramBioChecker), {
    loading: () => <ToolLoading />,
});

const YouTubeTitleChecker = dynamic(() => import('@/components/tools/social/youtube-title').then(mod => mod.YouTubeTitleChecker), {
    loading: () => <ToolLoading />,
});

const YouTubeDescriptionChecker = dynamic(() => import('@/components/tools/social/youtube-description').then(mod => mod.YouTubeDescriptionChecker), {
    loading: () => <ToolLoading />,
});

const TweetGenerator = dynamic(() => import('@/components/tools/social/tweet-generator').then(mod => mod.TweetGenerator), {
    loading: () => <ToolLoading />,
});

const YouTubeThumbnailDownloader = dynamic(() => import('@/components/tools/social/youtube-thumbnail').then(mod => mod.YouTubeThumbnailDownloader), {
    loading: () => <ToolLoading />,
});

const InstagramCaptionGenerator = dynamic(() => import('@/components/tools/social/instagram-caption').then(mod => mod.InstagramCaptionGenerator), {
    loading: () => <ToolLoading />,
});

const SocialImageResizer = dynamic(() => import('@/components/tools/social/social-image-resizer').then(mod => mod.SocialImageResizer), {
    loading: () => <ToolLoading />,
});

const RandomDataGenerator = dynamic(() => import('@/components/tools/utility/random-data-generator').then(mod => mod.RandomDataGenerator), {
    loading: () => <ToolLoading />,
});

const ReadabilityChecker = dynamic(() => import('@/components/tools/text/readability-checker').then(mod => mod.ReadabilityChecker), {
    loading: () => <ToolLoading />,
});

const EmojiCounter = dynamic(() => import('@/components/tools/text/emoji-counter').then(mod => mod.EmojiCounter), {
    loading: () => <ToolLoading />,
});

const LocalFileExplorer = dynamic(() => import('@/components/tools/utility/local-file-explorer').then(mod => mod.LocalFileExplorer), {
    loading: () => <ToolLoading />,
});

const AsciiArtGenerator = dynamic(() => import('@/components/tools/fun/ascii-art').then(mod => mod.AsciiArtGenerator), {
    loading: () => <ToolLoading />,
});

const ColorSimulator = dynamic(() => import('@/components/tools/fun/color-blindness').then(mod => mod.ColorSimulator), {
    loading: () => <ToolLoading />,
});

const EmojiArtGenerator = dynamic(() => import('@/components/tools/fun/emoji-art').then(mod => mod.EmojiArtGenerator), {
    loading: () => <ToolLoading />,
});

const BatchQrGenerator = dynamic(() => import('@/components/tools/utility/qr-batch-generator').then(mod => mod.BatchQrGenerator), {
    loading: () => <ToolLoading />,
});

const MarkdownToPdf = dynamic(() => import('@/components/tools/converter/markdown-to-pdf').then(mod => mod.MarkdownToPdf), {
    loading: () => <ToolLoading />,
});

const ExcelFormulaExtractor = dynamic(() => import('@/components/tools/converter/excel-formula-extractor').then(mod => mod.ExcelFormulaExtractor), {
    loading: () => <ToolLoading />,
});

// Web Tools
const UserAgentParser = dynamic(() => import('@/components/tools/web/user-agent-parser').then(mod => mod.UserAgentParser), {
    loading: () => <ToolLoading />,
});

const HttpHeaderViewer = dynamic(() => import('@/components/tools/web/http-header-viewer').then(mod => mod.HttpHeaderViewer), {
    loading: () => <ToolLoading />,
});

const PageSizeChecker = dynamic(() => import('@/components/tools/web/page-size-checker').then(mod => mod.PageSizeChecker), {
    loading: () => <ToolLoading />,
});

// Converter Tools
const PngToJpg = dynamic(() => import('@/components/tools/converter/png-to-jpg').then(mod => mod.PngToJpg), {
    loading: () => <ToolLoading />,
});

const JpgToPng = dynamic(() => import('@/components/tools/converter/jpg-to-png').then(mod => mod.JpgToPng), {
    loading: () => <ToolLoading />,
});

const ImageToWebp = dynamic(() => import('@/components/tools/converter/image-to-webp').then(mod => mod.ImageToWebp), {
    loading: () => <ToolLoading />,
});

const WebpToPng = dynamic(() => import('@/components/tools/converter/webp-to-png').then(mod => mod.WebpToPng), {
    loading: () => <ToolLoading />,
});

const ImageResizer = dynamic(() => import('@/components/tools/converter/image-resizer').then(mod => mod.ImageResizer), {
    loading: () => <ToolLoading />,
});

const ImageToBase64 = dynamic(() => import('@/components/tools/converter/image-to-base64').then(mod => mod.ImageToBase64), {
    loading: () => <ToolLoading />,
});

const CsvToJson = dynamic(() => import('@/components/tools/converter/csv-to-json').then(mod => mod.CsvToJson), {
    loading: () => <ToolLoading />,
});

const JsonToCsv = dynamic(() => import('@/components/tools/converter/json-to-csv').then(mod => mod.JsonToCsv), {
    loading: () => <ToolLoading />,
});

const MarkdownToHtml = dynamic(() => import('@/components/tools/converter/markdown-to-html').then(mod => mod.MarkdownToHtml), {
    loading: () => <ToolLoading />,
});

const HtmlToMarkdown = dynamic(() => import('@/components/tools/converter/html-to-markdown').then(mod => mod.HtmlToMarkdown), {
    loading: () => <ToolLoading />,
});

const XmlToJson = dynamic(() => import('@/components/tools/converter/xml-to-json').then(mod => mod.XmlToJson), {
    loading: () => <ToolLoading />,
});

const JsonToXml = dynamic(() => import('@/components/tools/converter/json-to-xml').then(mod => mod.JsonToXml), {
    loading: () => <ToolLoading />,
});

// Utility Tools
const ZipCreator = dynamic(() => import('@/components/tools/utility/zip-creator').then(mod => mod.ZipCreator), {
    loading: () => <ToolLoading />,
});

const ZipExtractor = dynamic(() => import('@/components/tools/utility/zip-extractor').then(mod => mod.ZipExtractor), {
    loading: () => <ToolLoading />,
});

const TextToPdf = dynamic(() => import('@/components/tools/utility/text-to-pdf').then(mod => mod.TextToPdf), {
    loading: () => <ToolLoading />,
});

const HtmlToPdf = dynamic(() => import('@/components/tools/utility/html-to-pdf').then(mod => mod.HtmlToPdf), {
    loading: () => <ToolLoading />,
});

const AudioConverter = dynamic(() => import('@/components/tools/utility/audio-converter').then(mod => mod.AudioConverter), {
    loading: () => <ToolLoading />,
});

const JsMinifier = dynamic(() => import('@/components/tools/utility/js-minifier').then(mod => mod.JsMinifier), {
    loading: () => <ToolLoading />,
});

const CssMinifier = dynamic(() => import('@/components/tools/utility/css-minifier').then(mod => mod.CssMinifier), {
    loading: () => <ToolLoading />,
});

const HtmlMinifier = dynamic(() => import('@/components/tools/utility/html-minifier').then(mod => mod.HtmlMinifier), {
    loading: () => <ToolLoading />,
});

const CodeBeautifier = dynamic(() => import('@/components/tools/utility/code-beautifier').then(mod => mod.CodeBeautifier), {
    loading: () => <ToolLoading />,
});

const QrGenerator = dynamic(() => import('@/components/tools/utility/qr-generator').then(mod => mod.QrGenerator), {
    loading: () => <ToolLoading />,
});

const ColorPicker = dynamic(() => import('@/components/tools/utility/color-picker').then(mod => mod.ColorPicker), {
    loading: () => <ToolLoading />,
});

const PasswordGenerator = dynamic(() => import('@/components/tools/utility/password-generator').then(mod => mod.PasswordGenerator), {
    loading: () => <ToolLoading />,
});

const VideoToMp3 = dynamic(() => import('@/components/tools/utility/video-to-mp3').then(mod => mod.VideoToMp3), {
    loading: () => <ToolLoading />,
});

const ImageCompressor = dynamic(() => import('@/components/tools/utility/image-compressor').then(mod => mod.ImageCompressor), {
    loading: () => <ToolLoading />,
});

// Converter Tools
const PowerAudioConverter = dynamic(() => import('@/components/tools/converter/power-audio-converter').then(mod => mod.PowerAudioConverter), {
    loading: () => <ToolLoading />,
});

const PowerZipCreator = dynamic(() => import('@/components/tools/converter/power-zip-creator').then(mod => mod.PowerZipCreator), {
    loading: () => <ToolLoading />,
});

const DocToPdf = dynamic(() => import('@/components/tools/converter/word-to-pdf-converter').then(mod => mod.WordToPdfConverter), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfToDoc = dynamic(() => import('@/components/tools/converter/pdf-to-word-converter').then(mod => mod.PdfToWordConverter), {
    loading: () => <ToolLoading />,
    ssr: false
});

const CsvToXlsx = dynamic(() => import('@/components/tools/converter/csv-to-xlsx').then(mod => mod.CsvToXlsx), {
    loading: () => <ToolLoading />,
});

const XlsxToCsv = dynamic(() => import('@/components/tools/converter/xlsx-to-csv').then(mod => mod.XlsxToCsv), {
    loading: () => <ToolLoading />,
});

// Preview Tools
const ThreeDViewer = dynamic(() => import('@/components/tools/preview/three-d-viewer').then(mod => mod.ThreeDViewer), {
    loading: () => <ToolLoading />,
    ssr: false, // Three.js needs client-side only
});

const FontPreviewer = dynamic(() => import('@/components/tools/preview/font-previewer').then(mod => mod.FontPreviewer), {
    loading: () => <ToolLoading />,
});

const CsvPreviewer = dynamic(() => import('@/components/tools/preview/csv-previewer').then(mod => mod.CsvPreviewer), {
    loading: () => <ToolLoading />,
});

const XlsxPreviewer = dynamic(() => import('@/components/tools/preview/xlsx-previewer').then(mod => mod.XlsxPreviewer), {
    loading: () => <ToolLoading />,
});

const PdfPreviewer = dynamic(() => import('@/components/tools/preview/pdf-previewer').then(mod => mod.PdfPreviewer), {
    loading: () => <ToolLoading />,
    ssr: false, // PDF.js needs client-side only
});

// New Power Tools
const QrReader = dynamic(() => import('@/components/tools/utility/qr-reader').then(mod => mod.QrReader), {
    loading: () => <ToolLoading />,
});

const HashGenerator = dynamic(() => import('@/components/tools/utility/hash-generator').then(mod => mod.HashGenerator), {
    loading: () => <ToolLoading />,
});

const MarkdownEditor = dynamic(() => import('@/components/tools/text/markdown-editor').then(mod => mod.MarkdownEditor), {
    loading: () => <ToolLoading />,
});

const LoremGenerator = dynamic(() => import('@/components/tools/text/lorem-generator').then(mod => mod.LoremGenerator), {
    loading: () => <ToolLoading />,
});

const ColorPaletteGenerator = dynamic(() => import('@/components/tools/utility/color-palette').then(mod => mod.ColorPaletteGenerator), {
    loading: () => <ToolLoading />,
});

const FaviconGenerator = dynamic(() => import('@/components/tools/utility/favicon-generator').then(mod => mod.FaviconGenerator), {
    loading: () => <ToolLoading />,
});

const PdfMerge = dynamic(() => import('@/components/tools/pdf/pdf-merge').then(mod => mod.PdfMerge), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfSplit = dynamic(() => import('@/components/tools/pdf/pdf-split').then(mod => mod.PdfSplit), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfRotate = dynamic(() => import('@/components/tools/pdf/pdf-rotate').then(mod => mod.PdfRotate), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfCompress = dynamic(() => import('@/components/tools/pdf/pdf-compress').then(mod => mod.PdfCompress), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfFromImages = dynamic(() => import('@/components/tools/pdf/pdf-from-images').then(mod => mod.PdfFromImages), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfPageNumbers = dynamic(() => import('@/components/tools/pdf/pdf-page-numbers').then(mod => mod.PdfPageNumbers), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfWatermark = dynamic(() => import('@/components/tools/pdf/pdf-watermark').then(mod => mod.PdfWatermark), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfProtect = dynamic(() => import('@/components/tools/pdf/pdf-protect').then(mod => mod.PdfProtect), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfUnlock = dynamic(() => import('@/components/tools/pdf/pdf-unlock').then(mod => mod.PdfUnlock), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfOrganize = dynamic(() => import('@/components/tools/pdf/pdf-organize').then(mod => mod.PdfOrganize), {
    loading: () => <ToolLoading />,
    ssr: false
});

const KeyboardTester = dynamic(() => import('@/components/tools/utility/keyboard-tester').then(mod => mod.KeyboardTester), {
    loading: () => <ToolLoading />,
});

const TypingTest = dynamic(() => import('@/components/tools/utility/typing-test').then(mod => mod.TypingTest), {
    loading: () => <ToolLoading />,
});

const JsonPreviewer = dynamic(() => import('@/components/tools/preview/json-previewer').then(mod => mod.JsonPreviewer), {
    loading: () => <ToolLoading />,
});

const MarkdownPreviewer = dynamic(() => import('@/components/tools/preview/markdown-previewer').then(mod => mod.MarkdownPreviewer), {
    loading: () => <ToolLoading />,
});

const ImagePreviewer = dynamic(() => import('@/components/tools/preview/image-previewer').then(mod => mod.ImagePreviewer), {
    loading: () => <ToolLoading />,
});

const JsonYamlConverter = dynamic(() => import('@/components/tools/converter/json-yaml-converter').then(mod => mod.JsonYamlConverter), {
    loading: () => <ToolLoading />,
});

const SvgToPngConverter = dynamic(() => import('@/components/tools/converter/svg-to-png-converter').then(mod => mod.SvgToPngConverter), {
    loading: () => <ToolLoading />,
});

const PdfToImageConverter = dynamic(() => import('@/components/tools/converter/pdf-to-image-converter').then(mod => mod.PdfToImageConverter), {
    loading: () => <ToolLoading />,
});

const VideoToGif = dynamic(() => import('@/components/tools/converter/video-to-gif').then(mod => mod.VideoToGif), {
    loading: () => <ToolLoading />,
    ssr: false, // ffmpeg uses browser APIs
});

const GifToVideo = dynamic(() => import('@/components/tools/converter/gif-to-video').then(mod => mod.GifToVideo), {
    loading: () => <ToolLoading />,
    ssr: false, // ffmpeg uses browser APIs
});

const PdfMetadataEditor = dynamic(() => import('@/components/tools/pdf/pdf-metadata').then(mod => mod.PdfMetadataEditor), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfRedactor = dynamic(() => import('@/components/tools/pdf/pdf-redactor').then(mod => mod.PdfRedactor), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfCompare = dynamic(() => import('@/components/tools/pdf/pdf-compare').then(mod => mod.PdfCompare), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PdfSplitText = dynamic(() => import('@/components/tools/pdf/pdf-split-text').then(mod => mod.PdfSplitText), {
    loading: () => <ToolLoading />,
    ssr: false
});

const SvgToBase64 = dynamic(() => import('@/components/tools/converter/svg-to-base64').then(mod => mod.SvgToBase64), {
    loading: () => <ToolLoading />,
});

const SvgOptimizer = dynamic(() => import('@/components/tools/converter/svg-optimizer').then(mod => mod.SvgOptimizer), {
    loading: () => <ToolLoading />,
});

const ImageColorPicker = dynamic(() => import('@/components/tools/design/image-color-picker').then(mod => mod.ImageColorPicker), {
    loading: () => <ToolLoading />,
});

const ImageFilters = dynamic(() => import('@/components/tools/design/image-filters').then(mod => mod.ImageFilters), {
    loading: () => <ToolLoading />,
});

// New Tools
const BarcodeGenerator = dynamic(() => import('@/components/tools/utility/barcode-generator').then(mod => mod.BarcodeGenerator), {
    loading: () => <ToolLoading />,
});

const BarcodeReader = dynamic(() => import('@/components/tools/utility/barcode-reader').then(mod => mod.BarcodeReader), {
    loading: () => <ToolLoading />,
});

const ImageToPdf = dynamic(() => import('@/components/tools/converter/image-to-pdf').then(mod => mod.ImageToPdf), {
    loading: () => <ToolLoading />,
    ssr: false
});

const PassportPhoto = dynamic(() => import('@/components/tools/utility/passport-photo').then(mod => mod.PassportPhoto), {
    loading: () => <ToolLoading />,
});

const PhotoEditor = dynamic(() => import('@/components/tools/utility/photo-editor').then(mod => mod.PhotoEditor), {
    loading: () => <ToolLoading />,
});

const PomodoroTimer = dynamic(() => import('@/components/tools/utility/pomodoro-timer').then(mod => mod.PomodoroTimer), {
    loading: () => <ToolLoading />,
});

const InvoiceGenerator = dynamic(() => import('@/components/tools/utility/invoice-generator').then(mod => mod.InvoiceGenerator), {
    loading: () => <ToolLoading />,
    ssr: false,
});

const UnitConverter = dynamic(() => import('@/components/tools/utility/unit-converter').then(mod => mod.UnitConverter), {
    loading: () => <ToolLoading />,
});



const ScreenRecorder = dynamic(() => import('@/components/tools/utility/screen-recorder').then(mod => mod.ScreenRecorder), {
    loading: () => <ToolLoading />,
    ssr: false,
});

// Component to render individual tools
export function ToolRenderer({ slug }: { slug: string }) {
    switch (slug) {
        // SEO Tools
        case 'schema-markup-generator':
            return <SchemaGenerator />;
        case 'meta-title-pixel-checker':
            return <MetaTitleChecker />;
        case 'meta-description-pixel-checker':
            return <MetaDescriptionChecker />;
        case 'robots-txt-validator':
            return <RobotsValidator />;
        case 'structured-data-validator':
            return <StructuredDataValidator />;
        case 'canonical-url-checker':
            return <CanonicalChecker />;
        case 'image-alt-text-checker':
            return <ImageAltChecker />;
        case 'open-graph-preview':
            return <OpenGraphPreview />;
        case 'heading-structure-analyzer':
            return <HeadingAnalyzer />;
        case 'keyword-density-checker':
            return <KeywordDensity />;
        case 'seo-slug-optimizer':
            return <SlugOptimizer />;
        case 'serp-preview-tool':
            return <SerpPreview />;
        case 'api-request-tester':
            return <ApiRequestTester />;
        case 'websocket-tester':
            return <WebSocketTester />;
        case 'json-diff':
            return <JsonDiff />;
        case 'color-contrast-checker':
            return <ColorContrastChecker />;
        case 'noindex-nofollow-checker':
            return <NoindexChecker />;
        case 'xml-sitemap-url-counter':
            return <SitemapCounter />;
        case 'website-analyzer':
            return <WebsiteAnalyzer />;
        case 'website-safety-checker':
            return <WebsiteSafetyChecker />;
        case 'seo-checker':
            return <SeoChecker />;

        // Developer Tools
        case 'json-formatter-validator':
            return <JsonFormatter />;
        case 'base64-encode-decode':
            return <Base64Codec />;
        case 'url-encode-decode':
            return <UrlCodec />;
        case 'regex-tester':
            return <RegexTester />;
        case 'jwt-decoder':
            return <JwtDecoder />;
        case 'json-to-csv-converter':
            return <JsonCsvConverter />;

        // Text Tools
        case 'word-counter':
            return <WordCounter />;
        case 'case-converter':
            return <CaseConverter />;
        case 'character-counter':
            return <CharacterCounter />;
        case 'text-diff-checker':
            return <DiffChecker />;
        case 'remove-duplicate-lines':
            return <DuplicateRemover />;
        case 'whitespace-cleaner':
            return <WhitespaceCleaner />;

        // Social Tools
        case 'hashtag-counter':
            return <HashtagCounter />;
        case 'twitter-character-counter':
            return <TwitterCounter />;
        case 'instagram-bio-counter':
            return <InstagramBioChecker />;
        case 'youtube-title-checker':
            return <YouTubeTitleChecker />;
        case 'youtube-description-counter':
            return <YouTubeDescriptionChecker />;
        case 'tweet-generator':
            return <TweetGenerator />;
        case 'youtube-thumbnail-downloader':
            return <YouTubeThumbnailDownloader />;
        case 'instagram-caption-generator':
            return <InstagramCaptionGenerator />;
        case 'social-image-resizer':
            return <SocialImageResizer />;
        case 'random-data-generator':
            return <RandomDataGenerator />;
        case 'readability-checker':
            return <ReadabilityChecker />;
        case 'emoji-counter':
            return <EmojiCounter />;
        case 'local-file-explorer':
            return <LocalFileExplorer />;
        case 'ascii-art-generator':
            return <AsciiArtGenerator />;
        case 'color-blindness-simulator':
            return <ColorSimulator />;
        case 'emoji-art-generator':
            return <EmojiArtGenerator />;
        case 'qr-batch-generator':
            return <BatchQrGenerator />;
        case 'markdown-to-pdf':
            return <MarkdownToPdf />;
        case 'excel-formula-extractor':
            return <ExcelFormulaExtractor />;

        // Web Tools
        case 'user-agent-parser':
            return <UserAgentParser />;
        case 'http-header-viewer':
            return <HttpHeaderViewer />;
        case 'page-size-checker':
            return <PageSizeChecker />;

        // Converter Tools
        case 'png-to-jpg':
            return <PngToJpg />;
        case 'jpg-to-png':
            return <JpgToPng />;
        case 'image-to-webp':
            return <ImageToWebp />;
        case 'webp-to-png':
            return <WebpToPng />;
        case 'image-resizer':
            return <ImageResizer />;
        case 'image-to-base64':
            return <ImageToBase64 />;
        case 'csv-to-json':
            return <CsvToJson />;
        case 'json-to-csv':
            return <JsonToCsv />;
        case 'markdown-to-html':
            return <MarkdownToHtml />;
        case 'html-to-markdown':
            return <HtmlToMarkdown />;
        case 'xml-to-json':
            return <XmlToJson />;
        case 'json-to-xml':
            return <JsonToXml />;
        case 'json-to-yaml':
            return <JsonYamlConverter />;

        // Utility Tools
        case 'zip-creator':
            return <ZipCreator />;
        case 'zip-extractor':
            return <ZipExtractor />;
        case 'text-to-pdf':
            return <TextToPdf />;
        case 'html-to-pdf':
            return <HtmlToPdf />;
        case 'audio-converter':
            return <AudioConverter />;
        case 'js-minifier':
            return <JsMinifier />;
        case 'css-minifier':
            return <CssMinifier />;
        case 'html-minifier':
            return <HtmlMinifier />;
        case 'code-beautifier':
            return <CodeBeautifier />;
        case 'qr-generator':
            return <QrGenerator />;
        case 'color-picker':
            return <ColorPicker />;
        case 'password-generator':
            return <PasswordGenerator />;
        case 'video-to-mp3':
            return <VideoToMp3 />;
        case 'image-compressor':
            return <ImageCompressor />;

        // Converter Tools
        case 'power-audio-converter':
            return <PowerAudioConverter />;
        case 'power-zip-creator':
            return <PowerZipCreator />;
        case 'doc-to-pdf':
            return <DocToPdf />;
        case 'pdf-to-doc':
            return <PdfToDoc />;
        case 'csv-to-xlsx':
            return <CsvToXlsx />;
        case 'xlsx-to-csv':
            return <XlsxToCsv />;
        case 'svg-to-png':
            return <SvgToPngConverter />;
        case 'pdf-to-image':
            return <PdfToImageConverter />;
        case 'video-to-gif':
            return <VideoToGif />;
        case 'gif-to-video':
            return <GifToVideo />;
        case 'image-color-picker':
            return <ImageColorPicker />;
        case 'image-filters':
            return <ImageFilters />;
        case 'pdf-metadata-editor':
            return <PdfMetadataEditor />;
        case 'pdf-redactor':
            return <PdfRedactor />;
        case 'pdf-compare':
            return <PdfCompare />;
        case 'pdf-split-by-text':
            return <PdfSplitText />;
        case 'svg-to-base64':
            return <SvgToBase64 />;
        case 'svg-optimizer':
            return <SvgOptimizer />;

        // Preview Tools
        case '3d-model-viewer':
            return <ThreeDViewer />;
        case 'font-previewer':
            return <FontPreviewer />;
        case 'csv-previewer':
            return <CsvPreviewer />;
        case 'xlsx-previewer':
            return <XlsxPreviewer />;
        case 'pdf-previewer':
            return <PdfPreviewer />;
        case 'json-previewer':
            return <JsonPreviewer />;
        case 'markdown-previewer':
            return <MarkdownPreviewer />;
        case 'image-previewer':
            return <ImagePreviewer />;

        // New Power Tools
        case 'qr-reader':
            return <QrReader />;
        case 'hash-generator':
            return <HashGenerator />;
        case 'markdown-editor':
            return <MarkdownEditor />;
        case 'lorem-generator':
            return <LoremGenerator />;
        case 'color-palette':
            return <ColorPaletteGenerator />;
        case 'favicon-generator':
            return <FaviconGenerator />;
        case 'pdf-merger':
            return <PdfMerge />;
        case 'pdf-splitter':
            return <PdfSplit />;
        case 'pdf-rotator':
            return <PdfRotate />;
        case 'pdf-compress':
            return <PdfCompress />;
        case 'pdf-from-images':
            return <PdfFromImages />;
        case 'pdf-page-numbers':
            return <PdfPageNumbers />;
        case 'pdf-watermark':
            return <PdfWatermark />;
        case 'pdf-protect':
            return <PdfProtect />;
        case 'pdf-unlock':
            return <PdfUnlock />;
        case 'pdf-organize':
            return <PdfOrganize />;
        case 'regex-tester':
            return <RegexTester />;
        case 'keyboard-tester':
            return <KeyboardTester />;
        case 'typing-test':
            return <TypingTest />;

        // New Tools
        case 'barcode-generator':
            return <BarcodeGenerator />;
        case 'barcode-reader':
            return <BarcodeReader />;
        case 'image-to-pdf':
            return <ImageToPdf />;
        case 'passport-photo':
            return <PassportPhoto />;
        case 'photo-editor':
            return <PhotoEditor />;
        case 'pomodoro-timer':
            return <PomodoroTimer />;
        case 'invoice-generator':
            return <InvoiceGenerator />;
        case 'unit-converter':
            return <UnitConverter />;

        case 'screen-recorder':
            return <ScreenRecorder />;

        default:
            return (
                <Card className="p-12 text-center bg-slate-50 border-dashed border-slate-300">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Coming Soon</h3>
                    <p className="text-slate-500">
                        The interactive component for <strong>{slug}</strong> is under development.
                    </p>
                </Card>
            );
    }
}

function ToolLoading() {
    return (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border border-slate-200 shadow-sm">
            <Loader2 className="h-10 w-10 text-indigo-600 animate-spin mb-4" />
            <p className="text-slate-500">Loading tool...</p>
        </div>
    );
}
