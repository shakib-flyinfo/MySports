// web/src/components/news/NewsDetailsModal.tsx
import { X, Clock, User, Share2, Bookmark, Tag } from 'lucide-react';

export interface NewsArticle {
    id: number;
    category: string;
    title: string;
    excerpt: string;
    author: string;
    time: string;
    image: string;
    featured?: boolean;
    content?: string; // Full article content
}

interface NewsDetailsModalProps {
    article: NewsArticle;
    onClose: () => void;
}

export const NewsDetailsModal = ({ article, onClose }: NewsDetailsModalProps) => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-brand-lightBgSecondary dark:bg-brand-darkBg border border-brand-lightBorder dark:border-brand-darkBorder w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
            >
                {/* Hero Image */}
                <div className="relative h-56 sm:h-72 shrink-0">
                    <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Category Badge */}
                    <div className="absolute bottom-4 left-4 sm:left-6">
                        <span className="inline-flex items-center gap-1.5 bg-brand-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                            <Tag className="w-3 h-3" />
                            {article.category}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-8 overflow-y-auto flex-1">
                    {/* Title */}
                    <h1 className="font-heading font-bold text-xl sm:text-2xl lg:text-3xl text-brand-lightText dark:text-brand-darkText leading-tight mb-4">
                        {article.title}
                    </h1>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 pb-4 mb-4 border-b border-brand-lightBorder dark:border-brand-darkBorder">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center">
                                <User className="w-4 h-4 text-brand-primary" />
                            </div>
                            <span className="text-sm font-medium text-brand-lightText dark:text-brand-darkText">{article.author}</span>
                        </div>
                        <span className="w-1 h-1 rounded-full bg-brand-lightTextMuted dark:bg-brand-darkTextMuted" />
                        <div className="flex items-center gap-1.5 text-sm text-brand-lightTextMuted dark:text-brand-darkTextMuted">
                            <Clock className="w-4 h-4" />
                            {article.time}
                        </div>
                    </div>

                    {/* Article Excerpt (Lead) */}
                    <p className="text-base font-medium text-brand-lightText dark:text-brand-darkText leading-relaxed mb-4">
                        {article.excerpt}
                    </p>

                    {/* Article Body (Placeholder text for now) */}
                    <div className="prose prose-invert max-w-none text-sm text-brand-lightTextMuted dark:text-brand-darkTextMuted leading-relaxed space-y-4">
                        <p>
                            {article.content ||
                                `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`}
                        </p>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <p>
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 pt-6 mt-6 border-t border-brand-lightBorder dark:border-brand-darkBorder">
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-primaryHover text-white text-sm font-medium transition-colors">
                            <Bookmark className="w-4 h-4" /> Save
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-lightCard dark:bg-brand-darkCard hover:bg-brand-lightCardHover dark:hover:bg-brand-darkCardHover text-brand-lightText dark:text-brand-darkText text-sm font-medium transition-colors border border-brand-lightBorder dark:border-brand-darkBorder">
                            <Share2 className="w-4 h-4" /> Share
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};