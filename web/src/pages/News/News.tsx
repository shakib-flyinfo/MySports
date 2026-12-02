// web/src/pages/News/News.tsx
import { useState } from 'react';
import { Clock, Search, Filter, Newspaper } from 'lucide-react';
import { NewsDetailsModal, type NewsArticle } from '../../components/news/NewsDetailsModal';

const categories = ['All', 'Football', 'Cricket', 'Basketball', 'Tennis', 'Formula 1'];

const allNews: NewsArticle[] = [
    {
        id: 1,
        category: 'Football',
        title: 'Bellingham & Vinicius Orchestrate Bernabeu Comeback as Tactical Masterclass Stuns Gunners',
        excerpt: 'Full tactical breakdown, expected goals (xG) chart, and post-match manager press conference quotes from Madrid.',
        author: 'Marcus Vance',
        time: '15 mins ago',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80',
        featured: true,
    },
    {
        id: 2,
        category: 'Cricket',
        title: 'Bangladesh Pace Attack Climbs to All-Time High in White-Ball Power Rankings',
        excerpt: 'Three seamers now feature in the global top 10 following a dominant series sweep.',
        author: 'Rashed Khan',
        time: '1 hour ago',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
    },
    {
        id: 3,
        category: 'Formula 1',
        title: 'Las Vegas Night Race Preview: Tire Graining & Cold Track Temps Hold the Key',
        excerpt: 'Data analysis on sector times and predicted pit-stop windows for the weekend.',
        author: 'Elena Rossi',
        time: '2 hours ago',
        image: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&q=80',
    },
    {
        id: 4,
        category: 'Basketball',
        title: "Tatum's 40-Point Masterclass Lifts Celtics Past Lakers in Overtime Thriller",
        excerpt: 'The Celtics forward continues his MVP-caliber season with another dominant performance.',
        author: 'James Carter',
        time: '3 hours ago',
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
    },
    {
        id: 5,
        category: 'Tennis',
        title: 'Djokovic Advances to Semifinals After Grueling Five-Set Battle',
        excerpt: 'The Serbian star showed his championship pedigree in a match that lasted over four hours.',
        author: 'Sofia Martinez',
        time: '5 hours ago',
        image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&q=80',
    },
    {
        id: 6,
        category: 'Football',
        title: 'Premier League Title Race Heats Up as Top Three Drop Points',
        excerpt: 'A weekend of upsets sees the title race blown wide open with only five points separating the top three.',
        author: 'David Smith',
        time: '6 hours ago',
        image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&q=80',
    },
];

export const News = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

    const filteredNews = allNews.filter((news) => {
        const matchesCategory = activeCategory === 'All' || news.category === activeCategory;
        const matchesSearch =
            news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredNews = filteredNews.find((n) => n.featured) || filteredNews[0];
    const regularNews = filteredNews.filter((n) => n.id !== featuredNews?.id);

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16">
            {/* ── Header ── */}
            <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--bg-surface)_90%,transparent)] backdrop-blur-md border-b border-[color:var(--border-subtle)]">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-live)] mb-2">
                            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-live)] opacity-60 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--accent-live)]" /></span>
                            Sports Desk · Reports & Analysis
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[color:var(--text-primary)] leading-none">
                            Latest News & Reports
                        </h1>

                        <p className="mt-2 text-sm text-[color:var(--text-muted)] max-w-lg">
                            Breaking match reports, tactical breakdowns and live journalism across global sports.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] self-start md:self-auto">
                        <Newspaper className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] tabular-nums">
                            {filteredNews.length} Stories Available
                        </span>
                    </div>
                </div>
            </header>

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-8">
                {/* ── Search + Category Filter ── */}
                <div className="bg-[color:var(--bg-surface)] rounded-xl border border-[color:var(--border-subtle)] p-3.5 sm:p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 shadow-sm">
                    {/* Search */}
                    <div className="relative w-full lg:max-w-sm">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[color:var(--text-muted)]" />
                        <input
                            type="text"
                            placeholder="Search headlines, teams, reports..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] text-sm font-medium text-[color:var(--text-primary)] placeholder-[color:var(--text-muted)] focus:outline-none focus:border-[#E11D2E] focus:bg-[color:var(--bg-surface)] focus:ring-2 focus:ring-[#E11D2E]/10 transition"
                        />
                    </div>

                    {/* Categories */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[color:var(--text-muted)] shrink-0 mr-1">
                            Sport
                        </span>
                        {categories.map((cat) => {
                            const active = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${active
                                        ? 'bg-[color:var(--accent-live)] text-white shadow-md shadow-[color:var(--accent-ring)]'
                                        : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] hover:bg-[color:var(--bg-muted)] hover:text-[color:var(--text-primary)]'
                                        }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── Featured Top Story ── */}
                {featuredNews && (
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2.5">
                                <span className="h-2 w-2 rounded-full bg-[color:var(--accent-live)]" />
                                <h2 className="text-xl font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                    Top Story Spotlight
                                </h2>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--accent-live)]">
                                Featured Report
                            </span>
                        </div>

                        <div
                            onClick={() => setSelectedArticle(featuredNews)}
                            className="group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl bg-[color:var(--bg-stage)] text-white border border-[color:var(--border-dark)] cursor-pointer shadow-xl transition-all hover:shadow-2xl"
                        >
                            {/* Soft red glow */}
                            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#E11D2E]/15 blur-3xl rounded-full pointer-events-none" />

                            {/* Image */}
                            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] overflow-hidden">
                                <img
                                    src={featuredNews.image}
                                    alt={featuredNews.title}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-black/40" />
                                <span className="absolute top-5 left-5 z-10 bg-[color:var(--accent-live)] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md">
                                    {featuredNews.category}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="lg:col-span-5 relative p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
                                <div>
                                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[color:var(--accent-live)]">
                                        <span>Breaking Editorial</span>
                                        <span className="text-neutral-600">•</span>
                                        <span className="text-neutral-400 tabular-nums">{featuredNews.time}</span>
                                    </div>

                                    <h3 className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-black uppercase leading-[1.08] tracking-tight text-white group-hover:text-[color:var(--accent-live)] transition-colors">
                                        {featuredNews.title}
                                    </h3>

                                    <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                                        {featuredNews.excerpt}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                                        <span className="text-white">{featuredNews.author}</span>
                                        <span className="text-neutral-600">•</span>
                                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                                            <Clock className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                                            {featuredNews.time}
                                        </span>
                                    </div>

                                    <span className="inline-flex items-center gap-1.5 bg-[color:var(--accent-live)] group-hover:bg-[color:var(--accent-live-hover)] text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-colors shrink-0 shadow-lg shadow-red-900/30">
                                        Read Story →
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* ── More Stories Grid ── */}
                <section>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[color:var(--border-subtle)]">
                        <div className="flex items-center gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-[color:var(--text-primary)]" />
                            <h2 className="text-xl font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                More Stories & Dispatches
                            </h2>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] tabular-nums">
                            {regularNews.length} Articles
                        </span>
                    </div>

                    {regularNews.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {regularNews.map((news) => (
                                <div
                                    key={news.id}
                                    onClick={() => setSelectedArticle(news)}
                                    className="group bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-[var(--shadow)] hover:border-[color:var(--border-strong)] transition-all duration-200 cursor-pointer flex flex-col"
                                >
                                    {/* Image */}
                                    <div className="h-48 overflow-hidden relative bg-[color:var(--bg-stage)]">
                                        <img
                                            src={news.image}
                                            alt={news.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                        <span className="absolute top-3.5 left-3.5 bg-[color:var(--accent-live)] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
                                            {news.category}
                                        </span>
                                    </div>

                                    {/* Body */}
                                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                                        <div>
                                            <h4 className="text-[15px] font-bold text-[color:var(--text-primary)] group-hover:text-[color:var(--accent-live)] transition-colors leading-snug line-clamp-2">
                                                {news.title}
                                            </h4>
                                            <p className="mt-2 text-xs text-[color:var(--text-muted)] line-clamp-2 leading-relaxed">
                                                {news.excerpt}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between pt-3 border-t border-[color:var(--border-subtle)] text-[10px] font-bold uppercase tracking-wider">
                                            <span className="text-[color:var(--text-secondary)] truncate">{news.author}</span>
                                            <div className="flex items-center gap-3 shrink-0">
                                                <span className="inline-flex items-center gap-1 text-[color:var(--text-muted)] tabular-nums">
                                                    <Clock className="w-3 h-3" />
                                                    {news.time}
                                                </span>
                                                <span className="text-[color:var(--accent-live)]">Read →</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)]">
                            <Filter className="w-11 h-11 text-[color:var(--border-strong)] mx-auto mb-3" />
                            <h3 className="text-xl font-black uppercase text-[color:var(--text-primary)]">
                                No News Found
                            </h3>
                            <p className="text-sm text-[color:var(--text-muted)] mt-1">
                                Try adjusting your search query or selected sport category.
                            </p>
                        </div>
                    )}
                </section>
            </div>

            {/* News Details Modal */}
            {selectedArticle && (
                <NewsDetailsModal
                    article={selectedArticle}
                    onClose={() => setSelectedArticle(null)}
                />
            )}
        </div>
    );
};