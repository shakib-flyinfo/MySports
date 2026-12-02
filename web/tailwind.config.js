/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    // index.css er .dark class (html.dark) ke follow kore
    darkMode: ['class', '.dark'],
    theme: {
        extend: {
            colors: {
                // Brand / accent: data-accent bodlale automatic bodlay
                brand: {
                    50: 'var(--brand-50)',
                    100: 'var(--brand-100)',
                    500: 'var(--brand-500)',
                    600: 'var(--brand-600)',
                    700: 'var(--brand-700)',
                },
                'on-brand': 'var(--on-brand)',
                // Surfaces
                page: 'var(--bg-primary)',
                surface: 'var(--bg-surface)',
                elevated: 'var(--bg-elevated)',
                muted: 'var(--bg-muted)',
                stage: 'var(--bg-stage)',
                'stage-elevated': 'var(--bg-stage-elevated)',
                // Text
                ink: 'var(--text-primary)',
                'ink-2': 'var(--text-secondary)',
                'ink-3': 'var(--text-muted)',
                'on-dark': 'var(--text-on-dark)',
                'on-dark-muted': 'var(--text-on-dark-muted)',
                // Borders
                line: 'var(--border-subtle)',
                'line-strong': 'var(--border-strong)',
                'line-dark': 'var(--border-dark)',
                // Status
                live: 'var(--accent-live)',
                success: 'var(--success)',
                warning: 'var(--warning)',
                info: 'var(--info)',
                link: 'var(--link)',
            },
            fontFamily: {
                display: ['Oswald', 'Arial Narrow', 'Impact', 'sans-serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                theme: 'var(--shadow)',
                'theme-sm': 'var(--shadow-sm)',
            },
        },
    },
    plugins: [],
};