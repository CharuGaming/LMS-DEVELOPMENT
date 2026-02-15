/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enable dark mode via class
    theme: {
        extend: {
            colors: {
                'bg-dark': '#050505',
                'bg-light': '#f2f2f7',
                'glass-border': 'rgba(255, 255, 255, 0.1)',
                'glass-bg': 'rgba(20, 20, 20, 0.6)',
                'glass-card': 'rgba(30, 30, 30, 0.4)',
                'accent': '#ffffff',
                'accent-light': '#000000',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backdropBlur: {
                'xs': '2px',
            }
        },
    },
    plugins: [],
}
