import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': 'rgb(var(--color-cream) / <alpha-value>)',
        'cream-dark': 'rgb(var(--color-cream-dark) / <alpha-value>)',
        'navy': 'rgb(var(--color-navy) / <alpha-value>)',
        'navy-light': 'rgb(var(--color-navy-light) / <alpha-value>)',
        'navy-dark': 'rgb(var(--color-navy-dark) / <alpha-value>)',
        'ink': 'rgb(var(--color-ink) / <alpha-value>)',
        'line': 'rgb(var(--color-line) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      // Une ombre (deux couches teintées) et deux arrondis pour tout le site.
      boxShadow: {
        card: '0 1px 2px rgb(34 48 63 / 0.06), 0 4px 10px rgb(34 48 63 / 0.05), 0 14px 28px rgb(34 48 63 / 0.06)',
      },
      borderRadius: {
        card: '18px',
        field: '10px',
      },
      fontSize: {
        'base-lg': '1.125rem', /* 18px minimum for body */
      }
    },
  },
  plugins: [],
};
export default config;

