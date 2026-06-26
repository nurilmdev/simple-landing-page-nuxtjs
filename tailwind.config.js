/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      // Daftarkan warna kustom dari Canva di sini
      colors: {
        brand: {
          primary: '#260e69', // Contoh: Indigo utama dari Canva
          secondary: '#1f41bb', // Contoh: Warna aksen/cyan
          dark: '#101728', // Warna untuk text utama / heading (Slate 900)
          light: '#F8FAFC', // Warna background halaman (Slate 50)
        },
        // Jika butuh variasi status
        success: '#10B981',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
};
