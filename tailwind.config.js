import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.jsx",
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ["Figtree", ...defaultTheme.fontFamily.sans],
            },
            // Penambahan Warna Brand KonekDin di sini
            colors: {
                brand: {
                    50: "#f0f7ff",
                    100: "#e0effe",
                    500: "#3b82f6", // Warna utama dari Figma
                    600: "#2563eb",
                    700: "#1d4ed8",
                },
            },
        },
    },

    plugins: [forms],
};
