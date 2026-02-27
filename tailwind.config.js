import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/**/*.blade.php',
        './resources/**/*.js',
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#0a0f1e',
                    50: '#f0f2f8',
                    100: '#d4d9e8',
                    200: '#a9b3d1',
                    300: '#7e8dba',
                    400: '#5367a3',
                    500: '#2d4480',
                    600: '#1e2f5c',
                    700: '#141f40',
                    800: '#111827',
                    900: '#0a0f1e',
                    950: '#060a14',
                },
                gold: {
                    DEFAULT: '#c9a84c',
                    50: '#fdf9ee',
                    100: '#f8eed0',
                    200: '#f0c97a',
                    300: '#e8b45e',
                    400: '#d4a03f',
                    500: '#c9a84c',
                    600: '#a88535',
                    700: '#86672a',
                    800: '#6e5326',
                    900: '#5c4523',
                },
                teal: {
                    DEFAULT: '#0d9488',
                    50: '#f0fdfa',
                    100: '#ccfbf1',
                    200: '#99f6e4',
                    300: '#5eead4',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                    600: '#0d9488',
                    700: '#0f766e',
                    800: '#115e59',
                    900: '#134e4a',
                },
                slate: {
                    DEFAULT: '#1e293b',
                },
            },
            fontFamily: {
                heading: ['Playfair Display', ...defaultTheme.fontFamily.serif],
                sans: ['IBM Plex Sans', ...defaultTheme.fontFamily.sans],
                mono: ['IBM Plex Mono', ...defaultTheme.fontFamily.mono],
            },
        },
    },
    plugins: [],
};
