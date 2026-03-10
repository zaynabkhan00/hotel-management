/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: {
                DEFAULT: '1rem',
                sm: '1.5rem',
                lg: '2rem',
                xl: '3rem',
            },
        },
        extend: {
            colors: {
                primary: {
                    gold: '#C9A24D',
                    navy: '#0B1C2D',
                }
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                float: {
                    '0%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-6px)' },
                    '100%': { transform: 'translateY(0)' },
                },
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-out both',
                'slide-up': 'slideUp 0.6s cubic-bezier(.2,.8,.2,1) both',
                'float-slow': 'float 3s ease-in-out infinite',
            },
        },
    },
    plugins: [],
}
