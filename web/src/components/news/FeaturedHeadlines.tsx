import type { NewsArticleItem } from "./LatestNews";

export type ApiNews = NewsArticleItem;

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const FALLBACK_NEWS: NewsArticleItem[] = [
    {
        id: 'news-1',
        category: 'Breaking',
        title: 'Global Title Race Heats Up Across Top Leagues',
        summary: 'Live storylines, team updates, and tactical shifts shaping this week’s fixtures.',
        publishedAt: '10m ago',
        readTime: '4 min read',
    },
    {
        id: 'news-2',
        category: 'Cricket',
        title: 'Death Overs & Spin Tactics Decide High-Scoring Thrillers',
        summary: 'Key batting partnerships, strike rates, and bowling spells from recent matches.',
        publishedAt: '45m ago',
        readTime: '5 min read',
    },
    {
        id: 'news-3',
        category: 'Football',
        title: 'Squad Rotation & Pressing Intensity in Tight Schedules',
        summary: 'How managers balance fitness and attack efficiency across domestic and continental play.',
        publishedAt: '2h ago',
        readTime: '4 min read',
    },
    {
        id: 'news-4',
        category: 'Analysis',
        title: 'Season Form Guide: Top Performers & Momentum Shifts',
        summary: 'Comparing recent results, unbeaten runs, and standout individual metrics.',
        publishedAt: '5h ago',
        readTime: '6 min read',
    },
];

export const newsService = {
    async getLatestNews(category?: string): Promise<NewsArticleItem[]> {
        try {
            if (API_BASE_URL) {
                const query =
                    category && category !== 'All'
                        ? `?category=${encodeURIComponent(category)}`
                        : '';
                const res = await fetch(`${API_BASE_URL}/api/news${query}`, {
                    headers: { Accept: 'application/json' },
                });
                if (res.ok) {
                    const data: NewsArticleItem[] = await res.json();
                    if (Array.isArray(data)) return data;
                }
            }
        } catch {
            // Fallback when backend API is not connected yet
        }

        if (!category || category === 'All') {
            return FALLBACK_NEWS;
        }
        return FALLBACK_NEWS.filter(
            (item) => item.category.toLowerCase() === category.toLowerCase()
        );
    },

    async getArticleById(id: string): Promise<NewsArticleItem | undefined> {
        try {
            if (API_BASE_URL) {
                const res = await fetch(`${API_BASE_URL}/api/news/${encodeURIComponent(id)}`, {
                    headers: { Accept: 'application/json' },
                });
                if (res.ok) {
                    return await res.json();
                }
            }
        } catch {
            // Fallback lookup
        }
        return FALLBACK_NEWS.find((item) => item.id === id);
    },
};

export const fetchLatestNews = (category?: string) => newsService.getLatestNews(category);
export const fetchAllNews = (category?: string) => newsService.getLatestNews(category);