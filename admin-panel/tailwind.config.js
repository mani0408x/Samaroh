/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'samaroh-gold': '#D4AF37',
                'samaroh-red': '#B71C1C',
            }
        },
    },
    plugins: [],
}
