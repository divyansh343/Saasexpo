/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: [
          '"Graphik LC Web"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          '"Fira Sans"',
          '"Droid Sans"',
          '"Helvetica Neue"',
          'sans-serif',
        ],
      },
      colors: {
        apple: {
          blue: '#0071e3',
          blueHover: '#0077ed',
          sky: '#0284c7',
          indigo: '#4f46e5',
          purple: '#7c3aed',
          pink: '#ec4899',
          graphite: '#0f172a',
          silver: '#64748b',
          muted: '#94a3b8',
          border: 'rgba(255, 255, 255, 0.85)',
          borderSubtle: 'rgba(226, 232, 240, 0.8)',
          glassBg: 'rgba(255, 255, 255, 0.72)',
          canvas: '#f8fafc',
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        'liquid': '0 12px 36px -4px rgba(15, 23, 42, 0.06), 0 4px 12px -2px rgba(15, 23, 42, 0.03), inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.95)',
        'liquid-hover': '0 20px 45px -8px rgba(0, 113, 227, 0.15), 0 6px 16px -2px rgba(15, 23, 42, 0.04), inset 0 1px 2px 0 rgba(255, 255, 255, 1)',
        'liquid-nav': '0 4px 24px -2px rgba(0, 0, 0, 0.04), inset 0 -1px 1px 0 rgba(255, 255, 255, 0.7)',
        'liquid-blue': '0 4px 18px rgba(0, 113, 227, 0.3)',
        'marble': '0 20px 50px -10px rgba(15, 23, 42, 0.05), 0 4px 16px -2px rgba(15, 23, 42, 0.02), inset 0 1.5px 2px 0 rgba(255, 255, 255, 1)',
        'kohinoor': '0 0 0 1px rgba(226, 232, 240, 0.7), 0 20px 45px -12px rgba(0, 113, 227, 0.08), inset 0 1.5px 2px 0 rgba(255, 255, 255, 1)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "liquid-float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "liquid-float": "liquid-float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require('@tailwindcss/typography')],
}
