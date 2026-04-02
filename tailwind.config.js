/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary – The Pulse
        primary: '#7b003a',
        primary_container: '#9e1b51',
        on_primary: '#ffffff',
        on_primary_container: '#ffd9e4',

        // Secondary – The Growth
        secondary: '#3b6934',
        secondary_container: '#b7f0a5',
        on_secondary: '#ffffff',
        on_secondary_container: '#002204',

        // Neutral canvas
        surface: '#f9faf4',
        surface_dim: '#d9dbd2',
        surface_bright: '#f9faf4',
        surface_container_lowest: '#ffffff',
        surface_container_low: '#f3f4ec',
        surface_container: '#edeee6',
        surface_container_high: '#e7e9e0',
        surface_container_highest: '#e1e3da',

        // Text
        on_surface: '#1a1c19',
        on_surface_variant: '#42483f',

        // Borders / ghost
        outline: '#72786e',
        outline_variant: '#debfc5',

        // Status
        error: '#ba1a1a',
        on_error: '#ffffff',
        error_container: '#ffdad6',

        // Tint
        surface_tint: '#7b003a',
      },
      fontFamily: {
        'manrope': ['Manrope-Regular'],
        'manrope-medium': ['Manrope-Medium'],
        'manrope-semibold': ['Manrope-SemiBold'],
        'manrope-bold': ['Manrope-Bold'],
        'manrope-extrabold': ['Manrope-ExtraBold'],
        'lexend': ['Lexend-Regular'],
        'lexend-medium': ['Lexend-Medium'],
        'lexend-semibold': ['Lexend-SemiBold'],
        'lexend-bold': ['Lexend-Bold'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '-0.25px' }],
        'display-md': ['45px', { lineHeight: '52px', letterSpacing: '0px' }],
        'display-sm': ['36px', { lineHeight: '44px', letterSpacing: '0px' }],
        'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '0px' }],
        'headline-md': ['28px', { lineHeight: '36px', letterSpacing: '0px' }],
        'headline-sm': ['24px', { lineHeight: '32px', letterSpacing: '0px' }],
        'title-lg': ['22px', { lineHeight: '28px', letterSpacing: '0px' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0.15px' }],
        'title-sm': ['14px', { lineHeight: '20px', letterSpacing: '0.1px' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0.5px' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0.25px' }],
        'body-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.4px' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.5px' }],
        'label-sm': ['11px', { lineHeight: '16px', letterSpacing: '0.5px' }],
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '28px',
        'full': '9999px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
      },
      boxShadow: {
        'ambient': '0px 4px 40px -4px rgba(26, 28, 25, 0.06)',
        'ambient-sm': '0px 2px 24px -4px rgba(26, 28, 25, 0.06)',
        'ambient-lg': '0px 8px 40px -4px rgba(26, 28, 25, 0.06)',
      },
    },
  },
  plugins: [],
};
