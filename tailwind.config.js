/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0F172A', // Slate 900
                surface: '#1E293B',    // Slate 800
                primary: '#3B82F6',    // Blue 500
                secondary: '#64748B',  // Slate 500
                accent: '#8B5CF6',     // Violet 500
                text: '#F8FAFC',       // Slate 50
                muted: '#94A3B8',      // Slate 400
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
