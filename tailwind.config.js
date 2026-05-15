/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core brand
        primary: '#061b0e',
        'primary-container': '#1b3022',
        'on-primary': '#ffffff',
        'on-primary-container': '#819986',
        'inverse-primary': '#b4cdb8',
        'primary-fixed': '#d0e9d4',
        'primary-fixed-dim': '#b4cdb8',
        'on-primary-fixed': '#0b2013',
        'on-primary-fixed-variant': '#364c3c',

        // Secondary
        secondary: '#605e56',
        'on-secondary': '#ffffff',
        'secondary-container': '#e3dfd5',
        'on-secondary-container': '#64635a',
        'secondary-fixed': '#e6e2d8',
        'secondary-fixed-dim': '#cac6bc',
        'on-secondary-fixed': '#1c1c15',
        'on-secondary-fixed-variant': '#48473f',

        // Tertiary (Muted Gold)
        tertiary: '#735c00',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#cba72f',
        'on-tertiary-container': '#4e3d00',
        'tertiary-fixed': '#ffe088',
        'tertiary-fixed-dim': '#e9c349',
        'on-tertiary-fixed': '#241a00',
        'on-tertiary-fixed-variant': '#574500',
        gold: '#D4AF37',

        // Surfaces
        background: '#f9f9f9',
        'on-background': '#1b1b1b',
        surface: '#f9f9f9',
        'surface-dim': '#dadada',
        'surface-bright': '#f9f9f9',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f3f3f3',
        'surface-container': '#eeeeee',
        'surface-container-high': '#e8e8e8',
        'surface-container-highest': '#e2e2e2',
        'on-surface': '#1b1b1b',
        'on-surface-variant': '#434843',
        'inverse-surface': '#303030',
        'inverse-on-surface': '#f1f1f1',
        'surface-tint': '#4d6453',
        'surface-variant': '#e2e2e2',

        // Other
        outline: '#737973',
        'outline-variant': '#c3c8c1',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',

        // Custom
        champagne: '#F7F3E8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        manrope: ['Manrope', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '72px', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-lg-mobile': ['40px', { lineHeight: '48px', fontWeight: '400' }],
        'headline-lg': ['32px', { lineHeight: '40px', fontWeight: '400' }],
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0.01em', fontWeight: '300' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.1em', fontWeight: '600' }],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        sm: '0.125rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
      spacing: {
        'section-gap': '120px',
        'margin-desktop': '64px',
        'margin-mobile': '20px',
        gutter: '24px',
      },
      maxWidth: {
        'container': '1280px',
      },
      boxShadow: {
        luxury: '0 10px 40px -10px rgba(6, 27, 14, 0.08)',
        'luxury-sm': '0 4px 20px -4px rgba(27, 48, 34, 0.05)',
        'luxury-md': '0 8px 32px -8px rgba(27, 48, 34, 0.08)',
      },
    },
  },
  plugins: [],
}
