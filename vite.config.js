import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// النموذج التفاعلي — منظومة الوقود الذكية
// واجهة أمامية فقط، لا خادم ولا مفاتيح API.
export default defineConfig({
  plugins: [react()],
})
