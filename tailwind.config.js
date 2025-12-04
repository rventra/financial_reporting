/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#2563eb',
        'primary-dark': '#1e40af',
        'success-green': '#10b981',
        'warning-orange': '#f59e0b',
        'danger-red': '#ef4444',
        'neutral-gray': '#6b7280',
        'light-gray': '#f3f4f6',
        'border-gray': '#e5e7eb',
        'status-critical': '#dc2626',
        'status-high': '#f59e0b',
        'status-medium': '#3b82f6',
        'status-low': '#10b981',
      },
    },
  },
  plugins: [],
}
