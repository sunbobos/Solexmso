/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts}"],
  theme: {
    extend: {
      colors: { primary: "#164af0", copper: "#ad5c3c", ink: "#14202c" },
    },
  },
  plugins: [],
};
