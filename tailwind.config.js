/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#F3F4F6',
        card: '#FFFFFF',
        textPrimary: '#111827',
        textSecondary: '#6B7280',
        accent: '#10B981',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
}
