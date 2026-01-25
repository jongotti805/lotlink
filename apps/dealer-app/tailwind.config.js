/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: 'rgb(var(--color-primary) / <alpha-value>)',
                secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
                accent: 'rgb(var(--color-accent) / <alpha-value>)',
                border: 'rgb(var(--color-border) / <alpha-value>)',
                background: 'rgb(var(--color-background) / <alpha-value>)',
                surface: 'rgb(var(--color-surface) / <alpha-value>)',
                "text-primary": 'rgb(var(--color-text-primary) / <alpha-value>)',
                "text-secondary": 'rgb(var(--color-text-secondary) / <alpha-value>)',
                "text-muted": 'rgb(var(--color-text-muted) / <alpha-value>)',
            },
        },
    },
    plugins: [],
}
