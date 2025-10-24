/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Salesforce Lightning Design System (SLDS) Colors
        primary: {
          DEFAULT: '#0176D3', // Salesforce Brand Blue
          light: '#1B96FF', // Cloud Blue
          dark: '#014486', // Dark Brand Blue (hover state)
        },
        accent: {
          DEFAULT: '#0176D3', // Brand Blue for CTAs
          light: '#1B96FF', // Cloud Blue
          dark: '#014486',
        },
        secondary: {
          DEFAULT: '#1B96FF', // Cloud Blue for interactive elements
          light: '#57A3FD',
          dark: '#0176D3',
        },
        success: {
          DEFAULT: '#2E844A',
          light: '#91DB8B',
          dark: '#194E31',
        },
        warning: {
          DEFAULT: '#FFB75D',
          light: '#FED49A',
          dark: '#DD7A01',
        },
        critical: {
          DEFAULT: '#EA001E',
          light: '#FE9339',
          dark: '#BA0517',
        },
        border: {
          DEFAULT: '#DDDBDA',
          strong: '#C9C9C9',
          brand: '#0176D3',
        },
        background: {
          DEFAULT: '#FFFFFF',
          subtle: '#F3F3F3',
          muted: '#ECEBEA',
          contrast: '#032D60', // Dark Blue for headers
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#FAFAF9',
          elevated: '#FFFFFF',
        },
        // Salesforce neutral grays
        neutral: {
          50: '#FAFAF9',
          100: '#F3F3F3',
          200: '#ECEBEA',
          300: '#DDDBDA',
          400: '#C9C9C9',
          500: '#706E6B',
          600: '#514F4D',
          700: '#3E3E3C',
          800: '#032E61', // Astro (Navigation)
          900: '#032D60', // Dark Blue
        },
        // Salesforce text colors
        text: {
          DEFAULT: '#3E3E3C',
          strong: '#032D60',
          weak: '#706E6B',
          inverse: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Poppins', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        heading: ['Poppins', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // Authorized Typography System - EXACTLY 5 SIZES ONLY
        // See TYPOGRAPHY_DESIGN_SYSTEM.md for complete guidelines
        'sm': ['0.875rem', { lineHeight: '1.5' }],      // 14px - Labels, captions, badges, metadata
        'base': ['1rem', { lineHeight: '1.5' }],        // 16px - Body text, paragraphs, descriptions
        'lg': ['1.25rem', { lineHeight: '1.5' }],       // 20px - Subheadings, card titles, section subtitles
        '2xl': ['2rem', { lineHeight: '1.25' }],        // 32px - Section headings, page titles
        '4xl': ['3rem', { lineHeight: '1.25' }],        // 48px - Hero headlines ONLY
      },
      fontWeight: {
        normal: '400',    // Body text
        semibold: '600',  // Emphasis, card titles
        bold: '700',      // Headings, CTAs
      },
      spacing: {
        // 8-point grid system
        '1': '0.25rem',   // 4px
        '2': '0.5rem',    // 8px
        '3': '0.75rem',   // 12px
        '4': '1rem',      // 16px
        '5': '1.25rem',   // 20px
        '6': '1.5rem',    // 24px
        '8': '2rem',      // 32px
        '10': '2.5rem',   // 40px
        '12': '3rem',     // 48px
        '16': '4rem',     // 64px
        '20': '5rem',     // 80px
        '24': '6rem',     // 96px
      },
      maxWidth: {
        'container': '1024px',      // Standard content (reduced by 20%)
        'container-wide': '1152px', // Wide layouts (reduced by 20%)
        'content': '640px',         // Text-heavy (reduced by 20%)
        'content-wide': '720px',    // Medium content (reduced by 20%)
      },
      boxShadow: {
        // SLDS Shadow System
        'card': '0 2px 4px 0 rgba(0, 0, 0, 0.07)',
        'card-hover': '0 4px 8px 0 rgba(0, 0, 0, 0.1)',
        'lg': '0 8px 16px 0 rgba(0, 0, 0, 0.12)',
        'nav': '0 2px 4px 0 rgba(0, 0, 0, 0.07)',
      },
      borderRadius: {
        // Standardized border radius for consistent design
        'DEFAULT': '0.75rem', // 12px
        'sm': '0.5rem',       // 8px
        'md': '0.75rem',      // 12px
        'lg': '0.75rem',      // 12px
        'xl': '1rem',         // 16px (standard cards)
        '2xl': '1.25rem',     // 20px (large cards)
        '3xl': '1.5rem',      // 24px (hero sections)
        'full': '9999px',     // Circles
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
    // SLDS Breakpoints
    screens: {
      'sm': '480px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    },
  },
  plugins: [],
}
