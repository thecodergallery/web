import typography from '@tailwindcss/typography';
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    container: { center: true, padding: { DEFAULT: '1.25rem', sm: '2rem', lg: '3rem' }, screens: { '2xl': '1600px' } },
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        raised: 'hsl(var(--raised))',
        overlay: 'hsl(var(--overlay))',
        fg: { DEFAULT: 'hsl(var(--foreground))', 2: 'hsl(var(--fg-2))', 3: 'hsl(var(--fg-3))' },
        brand: { DEFAULT: 'hsl(var(--brand) / <alpha-value>)', 2: 'hsl(var(--brand-2) / <alpha-value>)', tint: 'hsl(var(--brand-tint))' },
        border: 'hsl(var(--border))',
        line: { subtle: 'hsl(var(--line-subtle))', strong: 'hsl(var(--line-strong))' },
        code: { DEFAULT: 'hsl(var(--code-bg))', foreground: 'hsl(var(--code-foreground))' },
        success: 'hsl(var(--success))',
      },
      borderRadius: { lg: '14px', xl: '20px', '2xl': '24px' },
    },
  },
  plugins: [typography],
};
