/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                // The `<alpha-value>` placeholder will be replaced by Tailwind
                // when you use opacity modifiers like bg-primary/90.
                border: "rgb(var(--rgb-border) / <alpha-value>)",
                input: "rgb(var(--rgb-input) / <alpha-value>)",
                ring: "rgb(var(--rgb-ring) / <alpha-value>)",
                background: "rgb(var(--rgb-background) / <alpha-value>)",
                foreground: "rgb(var(--rgb-foreground) / <alpha-value>)",
                primary: {
                    DEFAULT: "rgb(var(--rgb-primary) / <alpha-value>)",
                    hover: "rgb(var(--rgb-primary-hover) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-primary-foreground) / <alpha-value>)",
                },
                'primary-ui': {
                    DEFAULT: "rgb(var(--rgb-primary-ui) / <alpha-value>)",
                    hover: "rgb(var(--rgb-primary-ui-hover) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-primary-ui-foreground) / <alpha-value>)",
                    'text-link': "rgb(var(--rgb-primary-ui-text-link) / <alpha-value>)",
                },
                secondary: {
                    DEFAULT: "rgb(var(--rgb-secondary) / <alpha-value>)",
                    hover: "rgb(var(--rgb-secondary-hover) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-secondary-foreground) / <alpha-value>)",
                },
                destructive: {
                    DEFAULT: "rgb(var(--rgb-destructive) / <alpha-value>)",
                    hover: "rgb(var(--rgb-destructive-hover) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-destructive-foreground) / <alpha-value>)",
                },
                muted: {
                    DEFAULT: "rgb(var(--rgb-muted) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-muted-foreground) / <alpha-value>)",
                },
                accent: {
                    DEFAULT: "rgb(var(--rgb-accent) / <alpha-value>)",
                    hover: "rgb(var(--rgb-accent-hover) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-accent-foreground) / <alpha-value>)",
                },
                popover: {
                    DEFAULT: "rgb(var(--rgb-popover) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-popover-foreground) / <alpha-value>)",
                },
                card: {
                    DEFAULT: "rgb(var(--rgb-card) / <alpha-value>)",
                    foreground: "rgb(var(--rgb-card-foreground) / <alpha-value>)",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            boxShadow: {
                'card': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
                'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                'input': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                // Use the pre-calculated shadow color from CSS variables for focus rings
                'focus-ring': '0 0 0 3px var(--shadow-color-ring-focus)',
            },
            keyframes: {
                "fade-in": { from: { opacity: '0' }, to: { opacity: '1' } },
                "fade-out": { from: { opacity: '1' }, to: { opacity: '0' } },
                "scale-in": { from: { opacity: '0', transform: "scale(0.95)" }, to: { opacity: '1', transform: "scale(1)" } },
                "slide-down": { "0%": { opacity: '0', transform: "translateY(-10px)" }, "100%": { opacity: '1', transform: "translateY(0)" } },
                "slide-up": { "0%": { opacity: '0', transform: "translateY(10px)" }, "100%": { opacity: '1', transform: "translateY(0)" } },
            },
            animation: {
                "fade-in": "fade-in 0.3s ease-out forwards",
                "fade-out": "fade-out 0.3s ease-out forwards",
                "scale-in": "scale-in 0.2s ease-out forwards",
                "slide-down": "slide-down 0.3s ease-out forwards",
                "slide-up": "slide-up 0.3s ease-out forwards",
            },
        },
        screens: {
            xs: "400px",
            sm: "640px",
            md: "768px",
            lg: "1024px",
            xl: "1280px",
            "2xl": "1300px",
            "3xl": "1800px",
        }
    },
    plugins: [],
}