import { MetadataRoute } from 'next';
import { getAllTools } from '@/lib/tools';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://toolify.app';
    const tools = getAllTools();

    const toolUrls = tools.map((tool) => ({
        url: `${baseUrl}/tools/${tool.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const staticPages = [
        { path: '/about', priority: 0.5 },
        { path: '/contact', priority: 0.5 },
        { path: '/privacy', priority: 0.3 },
        { path: '/terms', priority: 0.3 },
        { path: '/security', priority: 0.4 },
        { path: '/donate', priority: 0.4 },
    ];

    const staticUrls = staticPages.map((page) => ({
        url: `${baseUrl}${page.path}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: page.priority,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${baseUrl}/tools`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...staticUrls,
        ...toolUrls,
    ];
}

