/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,jsx,ts,tsx,md,mdx}',
        './components/**/*.{js,jsx,ts,tsx,md,mdx}',
        './theme.config.jsx'
    ],
    theme: {
        extend: {
            colors: {
                earth: {
                    50: '#fcfbf9',
                    100: '#f6f3ef',
                    200: '#ebe5dd',
                    300: '#dbcfc1',
                    400: '#c4b09c',
                    500: '#b0947c',
                    600: '#9d7f68',
                    700: '#836856',
                    800: '#6d5649',
                    900: '#59473e',
                },
                nature: {
                    50: '#f2fcf5',
                    100: '#e1f8e8',
                    200: '#c3eed2',
                    300: '#95deb0',
                    400: '#5fc589',
                    500: '#3ba66b',
                    600: '#2a8654',
                    700: '#236b45',
                    800: '#1f553a',
                    900: '#1a4631',
                }
            }
        },
    },
    plugins: [],
}
