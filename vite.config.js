import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    base: process.env.BASE || '/',
    define: {
      'process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT': JSON.stringify(
        env.NEXT_PUBLIC_WAITLIST_ENDPOINT || ''
      )
    }
  }
})
