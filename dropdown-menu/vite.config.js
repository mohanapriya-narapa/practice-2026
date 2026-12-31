import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'

export default defineConfig({
  // App.js contains JSX, so the dependency scan needs JSX parsing too.
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  plugins: [
    {
      name: 'app-jsx',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('/src/App.js')) {
          return transformWithOxc(code, id, { lang: 'jsx' })
        }
      },
    },
    react(),
  ],
})
