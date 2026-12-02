import React, { useMemo, useState } from 'react';
import { Newspaper, Clock, ArrowUpRight } from 'lucide-react';

export interface NewsArticleItem {
    id: string;
    category: 'Breaking' | 'Football' | 'Cricket' | 'Analysis';
    title: string;
    summary: string;
    publishedAt: string;
    readTime: string;
}

interface LatestNewsProps {
    articles?: NewsArticleItem[];
    onSelectArticle?: (article: NewsArticleItem) => void;
}

const DEFAULT_ARTICLES: NewsArticleItem[] = [
    {
        id: 'art-1',
        category: 'Breaking',
        title: 'Title Contenders Clash in High-Stakes Weekend Showdown',
        summary: 'Team news, injury updates, and tactical expectations ahead of kickoff across top leagues.',
        publishedAt: '20m ago',
        readTime: '4 min read',
    },
    {
        id: 'art-2',
        category: 'Cricket',
        title: 'Spin vs Pace: How Subcontinental Conditions Shape Match Strategy',
        summary: 'Analyzing recent powerplay trends, wicket-taking spells, and squad combinations.',
        publishedAt: '1h ago',
        readTime: '5 min read',
    },
    {
        id: 'art-3',
        category: 'Football',
        title: 'Midfield Control & Quick Transitions Drive Winning Streaks',
        summary: 'A closer look at key passing metrics and late-game substitutions from recent fixtures.',
        publishedAt: '2h ago',
        readTime: '3 min read',
    },
    {
        id: 'art-4',
        category: 'Analysis',
        title: 'Player Form Tracker: Standout Performers Across Global Competitions',
        summary: 'Highlighting top goal contributors, wicket-takers, and consistency ratings this season.',
        publishedAt: '4h ago',
        readTime: '6 min read',
    },
];

const CATEGORIES = ['All', 'Breaking', 'Football', 'Cricket', 'Analysis'] as const;

export const LatestNews: React.FC<LatestNewsProps> = ({
    articles = DEFAULT_ARTICLES,
    onSelectArticle,
}) => {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const visibleArticles = useMemo(() => {
        if (selectedCategory === 'All') return articles;
        return articles.filter((a) => a.category === selectedCategory);
    }, [articles, selectedCategory]);

    return (
        <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]">
                    <Newspaper className="h-5 w-5 text-blue-500" />
                    Latest Sports News & Reports
                </h2>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`rounded-full border px-3 py-1 text-xs font-bold whitespace-nowrap transition ${selectedCategory === cat
                                ? 'border-blue-500 bg-blue-600 text-white'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {visibleArticles.map((article) => (
                    <article
                        key={article.id}
                        onClick={() => onSelectArticle?.(article)}
                        className={`group flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition ${onSelectArticle ? 'cursor-pointer hover:border-blue-500/70' : ''
                            }`}
                    >
                        <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                                <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-blue-500">
                                    {article.category}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                                    <Clock className="h-3 w-3" />
                                    {article.publishedAt}
                                </span>
                            </div>

                            <h3 className="text-sm font-extrabold leading-snug text-[var(--text-primary)] group-hover:text-blue-500 transition">
                                {article.title}
                            </h3>

                            <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                                {article.summary}
                            </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-xs font-semibold text-[var(--text-secondary)]">
                            <span>{article.readTime}</span>
                            <span className="inline-flex items-center gap-0.5 text-blue-500">
                                Read <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};