/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{jsx,tsx}", "./*.html"],
    theme: {
        extend: {
            colors: {
                dark: "#0D0B1F",       // Deep dark navy (almost black)
                darkHover: "#16132F",  // Slightly lighter blue-black for hover effects
                light: "#E1E3FC",      // Soft cool white with a slight blue tint
                primary: "#FF1744",    // Vivid cyber-red
                secondary: "#2979FF",  // Bright electric blue
                accent: "#FFD700",     // Golden yellow accent
                danger: "#D50000",     // Deeper alert red for warnings
            },
            fontFamily: {
                techy: ["JetBrains Mono", "Fira Code", "monospace"],
            },
            animation: {
                "up-down": "up-down 2s ease-in-out infinite alternate",
            },
        },
    },
    plugins: [
    ],
}
