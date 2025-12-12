module.exports = {
darkMode: ["class"],
content: [
"./app/**/*.{ts,tsx}",
"./components/**/*.{ts,tsx}",
"./node_modules/@shadcn/ui/dist/*.js",
],
theme: {
extend: {
colors: {
brand: {
DEFAULT: "#4F8EF7", // Custom primary brand color
dark: "#3A6BCC",
},
},
borderRadius: {
xl: "1rem",
},
boxShadow: {
subtle: "0 4px 20px rgba(0,0,0,0.05)",
},
},
},
plugins: [],
};