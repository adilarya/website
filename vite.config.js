import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Files live on the Windows filesystem (/mnt/c) but the dev server runs under
  // WSL, where inotify events don't fire for that mount. Poll so edits actually
  // trigger HMR instead of being silently missed.
  server: {
    watch: { usePolling: true, interval: 200 },
  },
})
