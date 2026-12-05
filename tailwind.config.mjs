/** @type {import('tailwindcss').Config} */

/**
 * Los colores viven en variables CSS (global.css) para que cada cliente pueda
 * traer su propia paleta sin tocar componentes. Se guardan como tripletes RGB
 * para que las utilidades de opacidad (`border-ink/10`) sigan funcionando.
 */
export default {
  content: [
    './src/**/*.{astro,html,js,ts}',
    './pages/**/*.{astro,html,md}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--brand) / <alpha-value>)',
          hover: 'rgb(var(--brand-hover) / <alpha-value>)',
          tint: 'rgb(var(--brand-tint) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
        },
        cream: 'rgb(var(--cream) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        brand: ['Archivo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        hard: '6px 6px 0 0 rgb(var(--ink))',
        hardSm: '4px 4px 0 0 rgb(var(--ink))',
      },
    },
  },
  plugins: [],
};
