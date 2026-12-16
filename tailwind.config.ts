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
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-lato)', 'sans-serif'],
        dancing: ['var(--font-dancing)', 'cursive'],
      },
      // Ombres superposées : plusieurs petites ombres teintées plutôt qu'une grosse ombre grise.
      boxShadow: {
        sm: '0 1px 2px rgb(34 48 63 / 0.06)',
        DEFAULT: '0 1px 2px rgb(34 48 63 / 0.06), 0 2px 6px rgb(34 48 63 / 0.05)',
        md: '0 1px 2px rgb(34 48 63 / 0.06), 0 4px 10px rgb(34 48 63 / 0.05)',
        lg: '0 1px 2px rgb(34 48 63 / 0.06), 0 4px 10px rgb(34 48 63 / 0.05), 0 14px 28px rgb(34 48 63 / 0.06)',
        xl: '0 1px 2px rgb(34 48 63 / 0.06), 0 6px 14px rgb(34 48 63 / 0.06), 0 20px 40px rgb(34 48 63 / 0.07)',
        '2xl': '0 2px 4px rgb(34 48 63 / 0.06), 0 10px 24px rgb(34 48 63 / 0.07), 0 30px 60px rgb(34 48 63 / 0.08)',
      },
      fontSize: {
        'base-lg': '1.125rem', /* 18px minimum for body */
      }
    },
  },
  plugins: [],
};
export default config;

