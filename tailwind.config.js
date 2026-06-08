/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hearth-warmth': '#C67C5B',
        'creamy-base': '#FBF3EA',
        'charcoal-comfort': '#3D3D3D',
        'blush-kiss': '#E8B4B8',
        'sage-whisper': '#A8B5A2',
        'golden-glow': '#D4A857',
        'dusty-mauve': '#C9A9C4',
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'nunito': ['Nunito', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'button': '12px',
        'card': '16px',
      },
    },
  },
  plugins: [],
}
