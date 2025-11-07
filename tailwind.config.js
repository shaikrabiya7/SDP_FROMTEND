/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom Election Portal Color Palette
        primary: {
          DEFAULT: '#1E3A8A', // Royal Blue
          dark: '#1E40AF',
          light: '#3B82F6',
        },
        secondary: {
          DEFAULT: '#3B82F6', // Indigo
          dark: '#2563EB',
          light: '#60A5FA',
        },
        accent: {
          DEFAULT: '#10B981', // Emerald Green
          dark: '#059669',
          light: '#34D399',
        },
        background: {
          DEFAULT: '#F9FAFB', // Light Gray
          dark: '#111827',
        },
        text: {
          DEFAULT: '#111827', // Charcoal Gray
          light: '#6B7280',
        },
        alert: {
          DEFAULT: '#F59E0B', // Amber
        },
        error: {
          DEFAULT: '#EF4444', // Red
        },
      },
      fontFamily: {
        sans: ['Inter', 'Open Sans', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Open Sans', 'Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

