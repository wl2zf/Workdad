/** @type {import('tailwindcss').Config} */
// نظام التصميم — منظومة الوقود الذكية (القسم 9 من المواصفات)
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // خلفيات وأسطح داكنة (غرفة تحكم وطنية)
        base: '#0B1626',        // الخلفية الأساسية
        surface: '#122036',     // أسطح البطاقات
        'surface-border': '#1E3A5C',
        // اللون المميز: عنبري وقودي
        accent: '#E8A33D',
        // ألوان الحالة
        success: '#2F9E6E',
        warning: '#D9822B',
        danger: '#C4453C',
        info: '#3E7CB1',
        // نصوص
        'text-primary': '#E9EEF5',
        'text-secondary': '#8FA3BC',
      },
      fontFamily: {
        // العناوين والأرقام الكبيرة
        heading: ['Cairo', 'sans-serif'],
        // النصوص والجداول
        body: ['"IBM Plex Sans Arabic"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
