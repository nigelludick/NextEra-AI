import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // NextEra Brand Colors - Mobile App Style
        brand: {
          navy: '#001F3F',      // Primary/Background - dominates all screens
          white: '#FFFFFF',     // Text/Icons
          orange: '#FF7F00',    // Primary actions/highlights
          red: '#FF3B3B',       // Errors/alerts/notifications
          green: '#28A745',     // Success/confirmations/active states
        },
        // Alias for easier use
        primary: {
          50: '#e6f0ff',
          100: '#b3d1ff',
          200: '#80b3ff',
          300: '#4d94ff',
          400: '#1a75ff',
          500: '#001F3F',       // Navy Primary
          600: '#001a36',
          700: '#00152d',
          800: '#001024',
          900: '#000b1b',
        },
        accent: {
          orange: '#FF7F00',
          red: '#FF3B3B',
          green: '#28A745',
        }
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 31, 63, 0.1)',
        'card-hover': '0 4px 16px rgba(0, 31, 63, 0.15)',
        'button': '0 2px 4px rgba(0, 31, 63, 0.2)',
      },
      animation: {
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'wave': 'wave 2s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'float-delayed': 'float-delayed 5s ease-in-out infinite 1s',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg) scaleX(1)' },
          '25%': { transform: 'rotate(2deg) scaleX(0.98)' },
          '50%': { transform: 'rotate(0deg) scaleX(1.02)' },
          '75%': { transform: 'rotate(-2deg) scaleX(0.98)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      }
    },
  },
  plugins: [],
};
export default config;
